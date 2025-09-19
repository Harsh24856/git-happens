import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

const GeminiLiveChat = ({ category = 'general', onClose }) => {
  const { user } = useAuth();
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [messages, setMessages] = useState([]);
  const [textInput, setTextInput] = useState('');
  const [error, setError] = useState('');

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const audioContextRef = useRef(null);
  const currentAudioRef = useRef(null);

  // Initialize session when component mounts
  useEffect(() => {
    if (user) {
      setIsSessionActive(true);
      addMessage('system', 'Live session ready! You can now speak or type your questions.');
    }

    return () => {
      stopRecording();
      stopCurrentAudio();
    };
  }, [user]);

  // Send message to Supabase function
  const sendToGemini = async (audioData = null, text = null, type = 'text') => {
    try {
      setIsProcessing(true);
      setError('');

      const requestBody = {
        type,
        category
      };

      if (audioData) {
        requestBody.audioData = audioData;
      }
      if (text) {
        requestBody.text = text;
      }

      const { data, error } = await supabase.functions.invoke('gemini-live', {
        body: requestBody
      });

      if (error) throw error;

      if (data.success) {
        // Add AI response text
        if (data.textResponse) {
          addMessage('ai', data.textResponse);
        }

        // Play audio response if available, otherwise use text-to-speech
        if (data.audioData && data.mimeType) {
          playAudioResponse(data.audioData, data.mimeType);
        } else if (data.textResponse) {
          // Use browser's text-to-speech as fallback
          speakText(data.textResponse);
        }
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Gemini API error:', error);
      setError('Failed to get response. Please try again.');
      addMessage('error', error.message || 'Failed to get response');
    } finally {
      setIsProcessing(false);
    }
  };

  const addMessage = (type, content) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      type,
      content,
      timestamp: new Date()
    }]);
  };

  const endSession = () => {
    setIsSessionActive(false);
    addMessage('system', 'Session ended.');
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          sampleRate: 24000, // Higher quality for Gemini Live
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        } 
      });

      // Try to use WAV format for better compatibility with Gemini
      let mimeType = 'audio/wav';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'audio/webm;codecs=opus';
      }

      mediaRecorderRef.current = new MediaRecorder(stream, {
        mimeType: mimeType
      });

      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        await sendAudioData(audioBlob);
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setError('');

    } catch (err) {
      console.error('Failed to start recording:', err);
      setError('Failed to access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const sendAudioData = async (audioBlob) => {
    if (!isSessionActive) return;

    try {
      // Convert audio blob to base64
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Audio = reader.result.split(',')[1];
        
        addMessage('user', '[Voice message sent]');
        await sendToGemini(base64Audio, null, 'audio');
      };
      reader.readAsDataURL(audioBlob);

    } catch (err) {
      console.error('Failed to process audio:', err);
      setError('Failed to process audio message');
    }
  };

  const sendTextMessage = async () => {
    if (!textInput.trim() || !isSessionActive) return;

    const message = textInput.trim();
    addMessage('user', message);
    setTextInput('');
    
    await sendToGemini(null, message, 'text');
  };

  const playAudioResponse = async (audioData, mimeType) => {
    try {
      // Stop any currently playing audio
      stopCurrentAudio();

      setIsPlayingAudio(true);
      addMessage('system', '🔊 Playing AI voice response...');

      // Create audio element for simpler playback
      const audio = new Audio();
      audio.src = `data:${mimeType};base64,${audioData}`;
      
      currentAudioRef.current = audio;
      
      audio.onended = () => {
        currentAudioRef.current = null;
        setIsPlayingAudio(false);
      };

      audio.onerror = (err) => {
        console.error('Audio playback error:', err);
        setIsPlayingAudio(false);
        addMessage('system', 'Audio response received but could not be played.');
      };

      await audio.play();

    } catch (err) {
      console.error('Failed to play audio response:', err);
      setIsPlayingAudio(false);
      // Fallback: show text message that audio couldn't be played
      addMessage('system', 'Audio response received but could not be played.');
    }
  };

  const stopCurrentAudio = () => {
    if (currentAudioRef.current) {
      try {
        if (currentAudioRef.current.pause) {
          currentAudioRef.current.pause();
          currentAudioRef.current.currentTime = 0;
        } else if (currentAudioRef.current.stop) {
          currentAudioRef.current.stop();
        }
      } catch (err) {
        // Audio might already be stopped
      }
      currentAudioRef.current = null;
      setIsPlayingAudio(false);
    }
    
    // Also stop speech synthesis
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    }
  };

  const speakText = (text) => {
    try {
      // Stop any current speech
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }

      setIsPlayingAudio(true);
      addMessage('system', '🔊 AI is speaking...');

      const utterance = new SpeechSynthesisUtterance(text);
      
      // Configure voice settings for a warm, supportive tone
      utterance.rate = 0.9; // Slightly slower for clarity
      utterance.pitch = 1.1; // Slightly higher pitch for warmth
      utterance.volume = 0.8;

      // Try to use a female voice if available
      const voices = window.speechSynthesis.getVoices();
      const femaleVoice = voices.find(voice => 
        voice.name.toLowerCase().includes('female') || 
        voice.name.toLowerCase().includes('woman') ||
        voice.name.toLowerCase().includes('samantha') ||
        voice.name.toLowerCase().includes('karen') ||
        voice.name.toLowerCase().includes('susan')
      );
      
      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }

      utterance.onend = () => {
        setIsPlayingAudio(false);
      };

      utterance.onerror = (err) => {
        console.error('Speech synthesis error:', err);
        setIsPlayingAudio(false);
        addMessage('system', 'Could not play voice response.');
      };

      window.speechSynthesis.speak(utterance);
      currentAudioRef.current = { stop: () => window.speechSynthesis.cancel() };

    } catch (err) {
      console.error('Failed to speak text:', err);
      setIsPlayingAudio(false);
      addMessage('system', 'Voice synthesis not available.');
    }
  };

  const getStatusColor = () => {
    if (isSessionActive) return 'text-green-600';
    return 'text-gray-600';
  };

  const getStatusText = () => {
    if (isSessionActive) return 'Ready';
    return 'Inactive';
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mr-3">
              <span className="text-white text-lg">🎙️</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Gemini Live Voice Chat</h2>
              <p className="text-white/80 text-sm">Speak naturally - get instant voice responses</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className={`flex items-center ${getStatusColor()}`}>
              <div className={`w-2 h-2 rounded-full mr-2 ${
                isSessionActive ? 'bg-green-500' : 'bg-gray-500'
              }`}></div>
              <span className="text-white text-sm">{getStatusText()}</span>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Ready for Voice Chat</h3>
              <p className="text-gray-600 text-sm">Tap the microphone to speak naturally with our AI assistant. You'll get instant voice responses!</p>
            </div>
          )}

          {messages.map((message) => (
            <div key={message.id} className={`flex ${
              message.type === 'user' ? 'justify-end' : 'justify-start'
            }`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                message.type === 'user' 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                  : message.type === 'ai'
                  ? 'bg-white border border-gray-200 text-gray-800'
                  : message.type === 'system'
                  ? 'bg-blue-50 border border-blue-200 text-blue-800'
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}>
                <p className="text-sm">{message.content}</p>
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 rounded-2xl px-4 py-2">
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-500"></div>
                  <span className="text-sm text-gray-600">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}

          {isPlayingAudio && (
            <div className="flex justify-start">
              <div className="bg-green-50 border border-green-200 rounded-2xl px-4 py-2">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-4 bg-green-500 rounded animate-pulse"></div>
                    <div className="w-2 h-6 bg-green-500 rounded animate-pulse" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-4 bg-green-500 rounded animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  </div>
                  <span className="text-sm text-green-700">🔊 AI is speaking...</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Error Display */}
        {error && (
          <div className="mx-6 mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Controls */}
        <div className="border-t border-gray-200 p-6 bg-white">
          {isSessionActive && (
            <div className="space-y-4">
              {/* Voice Controls */}
              <div className="flex items-center justify-center space-x-4">
                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  disabled={isProcessing}
                  className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-semibold transition-all transform hover:scale-105 ${
                    isRecording 
                      ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                      : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                  } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isRecording ? '⏹️' : '🎙️'}
                </button>
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-700">
                    {isRecording ? 'Recording your voice...' : 'Tap to speak'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {isRecording ? 'Tap again to send & get voice response' : 'Speak naturally - AI will respond with voice'}
                  </p>
                </div>
              </div>

              {/* Text Input */}
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendTextMessage()}
                  placeholder="Or type your message here..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  disabled={isProcessing}
                />
                <button
                  onClick={sendTextMessage}
                  disabled={!textInput.trim() || isProcessing}
                  className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
                >
                  Send
                </button>
              </div>

              {/* End Session */}
              <button
                onClick={endSession}
                className="w-full py-2 px-4 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors"
              >
                End Session
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeminiLiveChat;