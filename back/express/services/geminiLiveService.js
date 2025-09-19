const WebSocket = require('ws');
const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiLiveService {
    constructor() {
        this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        this.activeSessions = new Map();
    }

    async createLiveSession(sessionId, context = {}) {
        try {
            // Initialize Gemini Live API connection
            const model = this.genAI.getGenerativeModel({ 
                model: "gemini-2.0-flash-exp",
                generationConfig: {
                    responseModalities: ["AUDIO"],
                    speechConfig: {
                        voiceConfig: {
                            prebuiltVoiceConfig: {
                                voiceName: "Aoede" // Warm, supportive female voice
                            }
                        }
                    }
                }
            });

            const systemInstruction = `You are a compassionate maternal health assistant specializing in post-delivery care. 
            You're having a live voice conversation with a new mother who needs support and guidance.
            
            Guidelines for voice interaction:
            - Speak in a warm, caring, and supportive tone
            - Keep responses conversational and natural
            - Use simple, clear language that's easy to understand
            - Show empathy and understanding for their concerns
            - Provide practical, actionable advice
            - Always recommend consulting healthcare providers for serious medical concerns
            - If they seem distressed, offer emotional support first
            - Keep responses reasonably brief for voice interaction (30-60 seconds max)
            - Ask follow-up questions to better understand their situation
            
            Topics you can help with:
            - Breastfeeding challenges and techniques
            - Physical recovery after childbirth
            - Postpartum emotional wellbeing
            - Baby care basics
            - Sleep and rest strategies
            - Nutrition and self-care
            - When to seek medical help
            
            Context: ${JSON.stringify(context)}
            
            Remember: You're providing supportive guidance, not medical diagnosis. Always encourage consulting healthcare providers for serious concerns.`;

            const chat = model.startChat({
                systemInstruction,
                history: []
            });

            const session = {
                id: sessionId,
                chat,
                model,
                context,
                isActive: true,
                startTime: new Date(),
                messageCount: 0
            };

            this.activeSessions.set(sessionId, session);
            return session;

        } catch (error) {
            console.error('Failed to create Gemini Live session:', error);
            throw new Error('Failed to initialize live chat session');
        }
    }

    async processAudioInput(sessionId, audioData) {
        try {
            const session = this.activeSessions.get(sessionId);
            if (!session || !session.isActive) {
                throw new Error('Session not found or inactive');
            }

            // Convert audio data to the format expected by Gemini Live API
            const audioInput = {
                inlineData: {
                    mimeType: "audio/wav",
                    data: audioData
                }
            };

            // Send audio to Gemini Live API and get audio response
            const result = await session.chat.sendMessage([audioInput]);
            const response = await result.response;

            session.messageCount++;

            // Extract audio response
            const audioResponse = response.candidates[0]?.content?.parts?.find(
                part => part.inlineData?.mimeType?.startsWith('audio/')
            );

            if (audioResponse) {
                return {
                    success: true,
                    audioData: audioResponse.inlineData.data,
                    mimeType: audioResponse.inlineData.mimeType,
                    sessionId,
                    messageCount: session.messageCount
                };
            } else {
                // Fallback to text response if audio not available
                const textResponse = response.text();
                return {
                    success: true,
                    textResponse,
                    sessionId,
                    messageCount: session.messageCount,
                    fallbackToText: true
                };
            }

        } catch (error) {
            console.error('Error processing audio input:', error);
            throw new Error('Failed to process audio input');
        }
    }

    async processTextInput(sessionId, textInput) {
        try {
            const session = this.activeSessions.get(sessionId);
            if (!session || !session.isActive) {
                throw new Error('Session not found or inactive');
            }

            // Send text input and request audio response
            const result = await session.chat.sendMessage(textInput);
            const response = await result.response;

            session.messageCount++;

            // Try to get audio response first
            const audioResponse = response.candidates[0]?.content?.parts?.find(
                part => part.inlineData?.mimeType?.startsWith('audio/')
            );

            if (audioResponse) {
                return {
                    success: true,
                    audioData: audioResponse.inlineData.data,
                    mimeType: audioResponse.inlineData.mimeType,
                    sessionId,
                    messageCount: session.messageCount
                };
            } else {
                // Return text response
                const textResponse = response.text();
                return {
                    success: true,
                    textResponse,
                    sessionId,
                    messageCount: session.messageCount,
                    fallbackToText: true
                };
            }

        } catch (error) {
            console.error('Error processing text input:', error);
            throw new Error('Failed to process text input');
        }
    }

    endSession(sessionId) {
        const session = this.activeSessions.get(sessionId);
        if (session) {
            session.isActive = false;
            session.endTime = new Date();
            this.activeSessions.delete(sessionId);
            return true;
        }
        return false;
    }

    getSessionInfo(sessionId) {
        const session = this.activeSessions.get(sessionId);
        if (session) {
            return {
                id: session.id,
                isActive: session.isActive,
                startTime: session.startTime,
                messageCount: session.messageCount,
                context: session.context
            };
        }
        return null;
    }

    getActiveSessions() {
        return Array.from(this.activeSessions.keys());
    }

    // Cleanup inactive sessions (call periodically)
    cleanupSessions() {
        const now = new Date();
        const maxSessionAge = 30 * 60 * 1000; // 30 minutes

        for (const [sessionId, session] of this.activeSessions.entries()) {
            if (now - session.startTime > maxSessionAge) {
                this.endSession(sessionId);
                console.log(`Cleaned up inactive session: ${sessionId}`);
            }
        }
    }
}

module.exports = new GeminiLiveService();