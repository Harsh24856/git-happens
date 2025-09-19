import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { corsHeaders, handleCors } from '../_shared/cors.ts'
import { getUser } from '../_shared/auth.ts'

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY')

serve(async (req) => {
  // Handle CORS
  const corsResponse = handleCors(req)
  if (corsResponse) return corsResponse

  try {
    const { user, supabaseClient } = await getUser(req)
    
    if (req.method === 'POST') {
      return await handleGeminiLiveRequest(req, user.id)
    } else if (req.method === 'GET' && req.url.includes('/stream')) {
      return await handleGeminiLiveStream(req, user.id)
    }

    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})

async function handleGeminiLiveRequest(req: Request, userId: string) {
  try {
    const body = await req.json()
    const { audioData, text, type, category = 'general' } = body

    if (!audioData && !text) {
      return new Response(
        JSON.stringify({ error: 'Audio data or text is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Create system prompt based on category
    const systemPrompt = getSystemPrompt(category)
    
    // Call Gemini Live API with audio or text
    const response = await callGeminiLiveAPI(systemPrompt, audioData, text, type)

    return new Response(
      JSON.stringify({
        success: true,
        textResponse: response.text,
        audioData: response.audioData,
        mimeType: response.mimeType,
        category,
        timestamp: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    console.error('Gemini Live API Error:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process request', 
        details: error.message 
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}

async function handleGeminiLiveStream(req: Request, userId: string) {
  // For WebSocket-like streaming (future implementation)
  return new Response(
    JSON.stringify({ error: 'Streaming not yet implemented' }),
    { status: 501, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )
}

function getSystemPrompt(category: string): string {
  const basePrompt = `You are a compassionate maternal health assistant. Provide helpful, accurate, and supportive advice for mothers and expecting mothers.

Guidelines:
- Speak in a warm, caring, and supportive tone
- Keep responses conversational and natural for voice interaction
- Use simple, clear language that's easy to understand
- Show empathy and understanding for their concerns
- Provide practical, actionable advice
- Always recommend consulting healthcare providers for serious medical concerns
- If they seem distressed, offer emotional support first
- Keep responses reasonably brief for voice interaction (30-60 seconds max)
- Ask follow-up questions to better understand their situation

Remember: You're providing supportive guidance, not medical diagnosis. Always encourage consulting healthcare providers for serious concerns.`

  const categorySpecific = {
    'breastfeeding': 'Focus on breastfeeding challenges, techniques, and support.',
    'recovery': 'Focus on post-delivery physical and emotional recovery.',
    'baby-care': 'Focus on newborn care, feeding, sleep, and development.',
    'mental-health': 'Focus on postpartum emotional wellbeing and mental health support.',
    'general': 'Provide general maternal health support and guidance.'
  }

  return `${basePrompt}\n\nSpecialization: ${categorySpecific[category] || categorySpecific['general']}`
}

async function callGeminiLiveAPI(systemPrompt: string, audioData?: string, text?: string, inputType: string = 'text') {
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY not configured')
  }

  // For now, let's use the stable Gemini 1.5 Flash model for text processing
  // and add audio capabilities later when they're more stable
  const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent'
  
  let userInput = ''
  
  // Handle audio input by converting to text (simplified for now)
  if (audioData && inputType === 'audio') {
    userInput = 'User sent a voice message asking about maternal health concerns.'
  } else if (text) {
    userInput = `User: ${text}`
  }

  const requestBody = {
    contents: [
      {
        parts: [
          { text: `${systemPrompt}\n\n${userInput}\n\nAssistant:` }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.7,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 1024
    },
    safetySettings: [
      {
        category: "HARM_CATEGORY_HARASSMENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE"
      },
      {
        category: "HARM_CATEGORY_HATE_SPEECH",
        threshold: "BLOCK_MEDIUM_AND_ABOVE"
      },
      {
        category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE"
      },
      {
        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE"
      }
    ]
  }

  console.log('Calling Gemini API with:', { apiUrl, hasApiKey: !!GEMINI_API_KEY })

  const response = await fetch(`${apiUrl}?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody)
  })

  if (!response.ok) {
    const errorText = await response.text()
    console.error('Gemini API error response:', errorText)
    throw new Error(`Gemini API error: ${response.status} ${response.statusText} - ${errorText}`)
  }

  const data = await response.json()
  console.log('Gemini API response:', JSON.stringify(data, null, 2))
  
  if (!data.candidates || data.candidates.length === 0) {
    throw new Error('No response from Gemini API')
  }

  const candidate = data.candidates[0]
  const textContent = candidate.content?.parts?.find((part: any) => part.text)?.text

  // For now, we'll use text-to-speech synthesis on the frontend
  // or return null for audio until Gemini Live API is more stable
  return {
    text: textContent || 'I apologize, but I couldn\'t generate a response. Please try again.',
    audioData: null, // Will be handled by frontend TTS
    mimeType: null
  }
}