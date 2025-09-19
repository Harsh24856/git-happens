const WebSocket = require('ws');
const geminiLiveService = require('./geminiLiveService');
const { v4: uuidv4 } = require('uuid');

class WebSocketService {
    constructor() {
        this.wss = null;
        this.clients = new Map();
    }

    initialize(server) {
        this.wss = new WebSocket.Server({ 
            server,
            path: '/ws/gemini-live'
        });

        this.wss.on('connection', (ws, req) => {
            const clientId = uuidv4();
            console.log(`New WebSocket connection: ${clientId}`);

            // Store client info
            this.clients.set(clientId, {
                ws,
                sessionId: null,
                isAuthenticated: false,
                connectedAt: new Date()
            });

            ws.on('message', async (data) => {
                try {
                    await this.handleMessage(clientId, data);
                } catch (error) {
                    console.error('WebSocket message error:', error);
                    this.sendError(clientId, 'Failed to process message');
                }
            });

            ws.on('close', () => {
                console.log(`WebSocket connection closed: ${clientId}`);
                this.handleDisconnect(clientId);
            });

            ws.on('error', (error) => {
                console.error(`WebSocket error for client ${clientId}:`, error);
                this.handleDisconnect(clientId);
            });

            // Send welcome message
            this.sendMessage(clientId, {
                type: 'connected',
                clientId,
                message: 'Connected to Gemini Live service'
            });
        });

        // Cleanup inactive sessions every 5 minutes
        setInterval(() => {
            geminiLiveService.cleanupSessions();
            this.cleanupClients();
        }, 5 * 60 * 1000);

        console.log('WebSocket service initialized');
    }

    async handleMessage(clientId, data) {
        const client = this.clients.get(clientId);
        if (!client) return;

        let message;
        try {
            message = JSON.parse(data.toString());
        } catch (error) {
            this.sendError(clientId, 'Invalid message format');
            return;
        }

        switch (message.type) {
            case 'authenticate':
                await this.handleAuthentication(clientId, message);
                break;

            case 'start_session':
                await this.handleStartSession(clientId, message);
                break;

            case 'audio_input':
                await this.handleAudioInput(clientId, message);
                break;

            case 'text_input':
                await this.handleTextInput(clientId, message);
                break;

            case 'end_session':
                await this.handleEndSession(clientId, message);
                break;

            case 'ping':
                this.sendMessage(clientId, { type: 'pong' });
                break;

            default:
                this.sendError(clientId, 'Unknown message type');
        }
    }

    async handleAuthentication(clientId, message) {
        const client = this.clients.get(clientId);
        if (!client) return;

        // Simple token validation (you should implement proper JWT validation)
        const { token } = message;
        if (!token) {
            this.sendError(clientId, 'Authentication token required');
            return;
        }

        // TODO: Validate JWT token here
        client.isAuthenticated = true;
        client.userId = message.userId; // Extract from JWT

        this.sendMessage(clientId, {
            type: 'authenticated',
            message: 'Authentication successful'
        });
    }

    async handleStartSession(clientId, message) {
        const client = this.clients.get(clientId);
        if (!client || !client.isAuthenticated) {
            this.sendError(clientId, 'Authentication required');
            return;
        }

        try {
            const sessionId = uuidv4();
            const context = {
                userId: client.userId,
                clientId,
                category: message.category || 'general',
                ...message.context
            };

            await geminiLiveService.createLiveSession(sessionId, context);
            client.sessionId = sessionId;

            this.sendMessage(clientId, {
                type: 'session_started',
                sessionId,
                message: 'Live session started. You can now speak or type your questions.'
            });

        } catch (error) {
            this.sendError(clientId, 'Failed to start session');
        }
    }

    async handleAudioInput(clientId, message) {
        const client = this.clients.get(clientId);
        if (!client || !client.sessionId) {
            this.sendError(clientId, 'No active session');
            return;
        }

        try {
            const { audioData } = message;
            if (!audioData) {
                this.sendError(clientId, 'Audio data required');
                return;
            }

            this.sendMessage(clientId, {
                type: 'processing',
                message: 'Processing your audio...'
            });

            const response = await geminiLiveService.processAudioInput(
                client.sessionId, 
                audioData
            );

            if (response.success) {
                this.sendMessage(clientId, {
                    type: 'audio_response',
                    audioData: response.audioData,
                    mimeType: response.mimeType,
                    textResponse: response.textResponse,
                    fallbackToText: response.fallbackToText,
                    messageCount: response.messageCount
                });
            } else {
                this.sendError(clientId, 'Failed to process audio');
            }

        } catch (error) {
            console.error('Audio processing error:', error);
            this.sendError(clientId, 'Failed to process audio input');
        }
    }

    async handleTextInput(clientId, message) {
        const client = this.clients.get(clientId);
        if (!client || !client.sessionId) {
            this.sendError(clientId, 'No active session');
            return;
        }

        try {
            const { text } = message;
            if (!text || !text.trim()) {
                this.sendError(clientId, 'Text input required');
                return;
            }

            this.sendMessage(clientId, {
                type: 'processing',
                message: 'Processing your message...'
            });

            const response = await geminiLiveService.processTextInput(
                client.sessionId, 
                text.trim()
            );

            if (response.success) {
                this.sendMessage(clientId, {
                    type: 'text_response',
                    audioData: response.audioData,
                    mimeType: response.mimeType,
                    textResponse: response.textResponse,
                    fallbackToText: response.fallbackToText,
                    messageCount: response.messageCount
                });
            } else {
                this.sendError(clientId, 'Failed to process text');
            }

        } catch (error) {
            console.error('Text processing error:', error);
            this.sendError(clientId, 'Failed to process text input');
        }
    }

    async handleEndSession(clientId, message) {
        const client = this.clients.get(clientId);
        if (!client || !client.sessionId) {
            this.sendError(clientId, 'No active session');
            return;
        }

        try {
            const ended = geminiLiveService.endSession(client.sessionId);
            client.sessionId = null;

            this.sendMessage(clientId, {
                type: 'session_ended',
                message: 'Session ended successfully'
            });

        } catch (error) {
            this.sendError(clientId, 'Failed to end session');
        }
    }

    handleDisconnect(clientId) {
        const client = this.clients.get(clientId);
        if (client && client.sessionId) {
            geminiLiveService.endSession(client.sessionId);
        }
        this.clients.delete(clientId);
    }

    sendMessage(clientId, message) {
        const client = this.clients.get(clientId);
        if (client && client.ws.readyState === WebSocket.OPEN) {
            client.ws.send(JSON.stringify(message));
        }
    }

    sendError(clientId, error) {
        this.sendMessage(clientId, {
            type: 'error',
            error,
            timestamp: new Date().toISOString()
        });
    }

    cleanupClients() {
        const now = new Date();
        const maxClientAge = 60 * 60 * 1000; // 1 hour

        for (const [clientId, client] of this.clients.entries()) {
            if (now - client.connectedAt > maxClientAge) {
                if (client.sessionId) {
                    geminiLiveService.endSession(client.sessionId);
                }
                client.ws.close();
                this.clients.delete(clientId);
                console.log(`Cleaned up inactive client: ${clientId}`);
            }
        }
    }

    getStats() {
        return {
            connectedClients: this.clients.size,
            activeSessions: geminiLiveService.getActiveSessions().length
        };
    }
}

module.exports = new WebSocketService();