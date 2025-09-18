import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { corsHeaders, handleCors } from '../_shared/cors.ts'
import { getUser } from '../_shared/auth.ts'

// Rate limiting storage (in-memory for demo, use Redis in production)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

serve(async (req) => {
  // Handle CORS
  const corsResponse = handleCors(req)
  if (corsResponse) return corsResponse

  try {
    const { user } = await getUser(req)
    
    // Apply rate limiting
    const rateLimitResponse = checkRateLimit(user.id)
    if (rateLimitResponse) return rateLimitResponse

    const url = new URL(req.url)
    const path = url.pathname.split('/').pop()
    const method = req.method

    if (method !== 'POST') {
      if (method === 'GET' && path === 'topics') {
        return getTopics()
      }
      return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Route to appropriate advice handler
    switch (path) {
      case 'advice':
        return await getGeneralAdvice(req)
      case 'breastfeeding':
        return await getBreastfeedingAdvice(req)
      case 'recovery':
        return await getRecoveryAdvice(req)
      case 'stretch-marks':
        return await getStretchMarkAdvice(req)
      case 'mental-health':
        return await getMentalHealthAdvice(req)
      default:
        return new Response(
          JSON.stringify({ error: 'Not found' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})

function checkRateLimit(userId: string): Response | null {
  const now = Date.now()
  const windowMs = 15 * 60 * 1000 // 15 minutes
  const maxRequests = 10

  const userLimit = rateLimitStore.get(userId)
  
  if (!userLimit || now > userLimit.resetTime) {
    rateLimitStore.set(userId, { count: 1, resetTime: now + windowMs })
    return null
  }

  if (userLimit.count >= maxRequests) {
    return new Response(
      JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
      { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }

  userLimit.count++
  return null
}

async function callGeminiAPI(prompt: string): Promise<string> {
  const apiKey = Deno.env.get('GEMINI_API_KEY')
  if (!apiKey) {
    throw new Error('Gemini API key not configured')
  }

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: prompt
        }]
      }]
    })
  })

  if (!response.ok) {
    throw new Error('Failed to get AI response')
  }

  const data = await response.json()
  return data.candidates[0].content.parts[0].text
}

async function getGeneralAdvice(req: Request) {
  try {
    const body = await req.json()
    const { query, context } = body
    
    if (!query || query.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Query is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (query.length > 500) {
      return new Response(
        JSON.stringify({ error: 'Query too long. Please keep it under 500 characters.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const systemPrompt = `You are a specialized maternal health assistant focused on post-delivery care. 
Provide helpful, accurate, and supportive advice for new mothers. 

Guidelines:
- Keep responses concise and practical
- Always recommend consulting healthcare providers for serious concerns
- Focus on evidence-based advice
- Be empathetic and supportive
- Cover topics like: breastfeeding, recovery, stretch marks, mental health, baby care basics
- If asked about serious medical conditions, always advise consulting a doctor

Context: ${JSON.stringify(context)}

User Query: ${query}

Provide a helpful response:`

    const advice = await callGeminiAPI(systemPrompt)
    
    return new Response(
      JSON.stringify({
        success: true,
        advice,
        timestamp: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to get advice. Please try again later.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}

async function getBreastfeedingAdvice(req: Request) {
  try {
    const body = await req.json()
    const { issue, additionalInfo } = body
    
    if (!issue || issue.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Breastfeeding issue description is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const query = `I'm having trouble with breastfeeding: ${issue}. ${additionalInfo || ''}`
    const context = { category: 'breastfeeding', urgency: 'normal' }
    
    const systemPrompt = `You are a specialized maternal health assistant focused on post-delivery care. 
Provide helpful, accurate, and supportive advice for new mothers. 

Guidelines:
- Keep responses concise and practical
- Always recommend consulting healthcare providers for serious concerns
- Focus on evidence-based advice
- Be empathetic and supportive
- Cover topics like: breastfeeding, recovery, stretch marks, mental health, baby care basics
- If asked about serious medical conditions, always advise consulting a doctor

Context: ${JSON.stringify(context)}

User Query: ${query}

Provide a helpful response:`

    const advice = await callGeminiAPI(systemPrompt)
    
    return new Response(
      JSON.stringify({
        success: true,
        advice,
        category: 'breastfeeding',
        timestamp: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to get breastfeeding advice. Please try again later.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}

async function getRecoveryAdvice(req: Request) {
  try {
    const body = await req.json()
    const { concern, daysPostDelivery } = body
    
    if (!concern || concern.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Recovery concern is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const query = `I'm concerned about my recovery: ${concern}. ${daysPostDelivery ? `It's been ${daysPostDelivery} days since delivery.` : ''}`
    const context = { category: 'recovery', daysPostDelivery }
    
    const systemPrompt = `You are a specialized maternal health assistant focused on post-delivery care. 
Provide helpful, accurate, and supportive advice for new mothers. 

Guidelines:
- Keep responses concise and practical
- Always recommend consulting healthcare providers for serious concerns
- Focus on evidence-based advice
- Be empathetic and supportive
- Cover topics like: breastfeeding, recovery, stretch marks, mental health, baby care basics
- If asked about serious medical conditions, always advise consulting a doctor

Context: ${JSON.stringify(context)}

User Query: ${query}

Provide a helpful response:`

    const advice = await callGeminiAPI(systemPrompt)
    
    return new Response(
      JSON.stringify({
        success: true,
        advice,
        category: 'recovery',
        daysPostDelivery,
        timestamp: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to get recovery advice. Please try again later.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}

async function getStretchMarkAdvice(req: Request) {
  try {
    const body = await req.json()
    const { concern } = body
    
    if (!concern || concern.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Stretch mark concern is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const query = `I need advice about stretch marks: ${concern}`
    const context = { category: 'skincare', type: 'stretch_marks' }
    
    const systemPrompt = `You are a specialized maternal health assistant focused on post-delivery care. 
Provide helpful, accurate, and supportive advice for new mothers. 

Guidelines:
- Keep responses concise and practical
- Always recommend consulting healthcare providers for serious concerns
- Focus on evidence-based advice
- Be empathetic and supportive
- Cover topics like: breastfeeding, recovery, stretch marks, mental health, baby care basics
- If asked about serious medical conditions, always advise consulting a doctor

Context: ${JSON.stringify(context)}

User Query: ${query}

Provide a helpful response:`

    const advice = await callGeminiAPI(systemPrompt)
    
    return new Response(
      JSON.stringify({
        success: true,
        advice,
        category: 'stretch_marks',
        timestamp: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to get stretch mark advice. Please try again later.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}

async function getMentalHealthAdvice(req: Request) {
  try {
    const body = await req.json()
    const { concern } = body
    
    if (!concern || concern.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Mental health concern is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const query = `I'm experiencing: ${concern}`
    const context = { category: 'mental_health', priority: 'high' }
    
    const systemPrompt = `You are a specialized maternal health assistant focused on post-delivery care. 
Provide helpful, accurate, and supportive advice for new mothers. 

Guidelines:
- Keep responses concise and practical
- Always recommend consulting healthcare providers for serious concerns
- Focus on evidence-based advice
- Be empathetic and supportive
- Cover topics like: breastfeeding, recovery, stretch marks, mental health, baby care basics
- If asked about serious medical conditions, always advise consulting a doctor

Context: ${JSON.stringify(context)}

User Query: ${query}

Provide a helpful response:`

    const advice = await callGeminiAPI(systemPrompt)
    
    return new Response(
      JSON.stringify({
        success: true,
        advice,
        category: 'mental_health',
        timestamp: new Date().toISOString(),
        disclaimer: 'If you are experiencing severe mental health issues, please contact a healthcare professional immediately.'
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to get mental health advice. Please try again later.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}

function getTopics() {
  return new Response(
    JSON.stringify({
      success: true,
      topics: [
        {
          category: 'breastfeeding',
          title: 'Breastfeeding Support',
          description: 'Get help with latching, milk supply, and feeding schedules',
          endpoint: '/breastfeeding'
        },
        {
          category: 'recovery',
          title: 'Post-Delivery Recovery',
          description: 'Tips for physical recovery and healing after childbirth',
          endpoint: '/recovery'
        },
        {
          category: 'stretch_marks',
          title: 'Stretch Mark Care',
          description: 'Advice on preventing and treating stretch marks',
          endpoint: '/stretch-marks'
        },
        {
          category: 'mental_health',
          title: 'Mental Health Support',
          description: 'Support for postpartum emotions and mental wellbeing',
          endpoint: '/mental-health'
        },
        {
          category: 'general',
          title: 'General Advice',
          description: 'Ask any post-delivery related question',
          endpoint: '/advice'
        }
      ]
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )
}