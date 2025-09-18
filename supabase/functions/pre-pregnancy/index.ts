import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { corsHeaders, handleCors } from '../_shared/cors.ts'
import { getUser } from '../_shared/auth.ts'

serve(async (req) => {
  // Handle CORS
  const corsResponse = handleCors(req)
  if (corsResponse) return corsResponse

  try {
    const { user, supabaseClient } = await getUser(req)
    const url = new URL(req.url)
    const method = req.method

    // Route handling
    if (method === 'POST') {
      return await createPregnancyRecord(req, supabaseClient, user.id)
    } else if (method === 'GET' && url.searchParams.get('id')) {
      return await getPregnancyRecord(req, supabaseClient, user.id)
    } else if (method === 'GET') {
      return await getPregnancyRecords(req, supabaseClient, user.id)
    } else if (method === 'PUT' && url.searchParams.get('id')) {
      return await updatePregnancyRecord(req, supabaseClient, user.id)
    } else if (method === 'DELETE' && url.searchParams.get('id')) {
      return await deletePregnancyRecord(req, supabaseClient, user.id)
    }

    return new Response(
      JSON.stringify({ error: 'Not found' }),
      { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})

async function createPregnancyRecord(req: Request, supabaseClient: any, userId: string) {
  try {
    const body = await req.json()
    const { 
      name,
      age, 
      past_pregnancy_count,
      blood_group_mother,
      blood_group_father,
      medical_bg_mother,
      medical_bg_father,
      years_since_last_pregnancy,
      delivery_type,
      haemoglobin
    } = body
    
    // Validate required fields
    if (!name || !age || past_pregnancy_count === undefined) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: name, age, past_pregnancy_count' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Save record to database
    const { data, error } = await supabaseClient
      .from('pre_pregnancy_records')
      .insert([
        {
          user_id: userId,
          name: name,
          age: parseInt(age),
          past_pregnancy_count: parseInt(past_pregnancy_count),
          blood_group_mother: blood_group_mother || null,
          blood_group_father: blood_group_father || null,
          medical_bg_mother: medical_bg_mother || null,
          medical_bg_father: medical_bg_father || null,
          years_since_last_pregnancy: parseInt(years_since_last_pregnancy) || null,
          delivery_type: delivery_type || null,
          haemoglobin: parseFloat(haemoglobin) || null
        }
      ])
      .select()

    if (error) throw error

    // 🤖 ML MODEL SIMULATION
    // TODO: Replace this with actual ML model integration
    const mlPrediction = await simulateMLModel(body)

    return new Response(
      JSON.stringify({ 
        success: true, 
        data: data[0],
        prediction: mlPrediction,
        message: 'Pre-pregnancy record created and analyzed successfully' 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to create record', details: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}

/**
 * 🤖 ML MODEL SIMULATION
 * 
 * This function simulates an ML model that analyzes pre-pregnancy data
 * and returns risk predictions. Currently returns a mock "Bad" response.
 * 
 * TO INTEGRATE A REAL ML MODEL:
 * 
 * 1. OPTION A - External API:
 *    - Deploy your trained model to a service like:
 *      • Hugging Face Inference API
 *      • Google Cloud AI Platform
 *      • AWS SageMaker
 *      • Azure ML
 *    - Replace this function with an HTTP request to your model endpoint
 * 
 * 2. OPTION B - Edge Function with ONNX:
 *    - Convert your model to ONNX format
 *    - Use onnxruntime-web in the Edge Function
 *    - Load model from Supabase Storage
 * 
 * 3. OPTION C - Python subprocess (if supported):
 *    - Package your Python model
 *    - Call it via subprocess from Deno
 * 
 * EXPECTED INPUT FORMAT:
 * {
 *   age: number,
 *   past_pregnancy_count: number,
 *   blood_group_mother: string,
 *   blood_group_father: string,
 *   medical_bg_mother: string, // comma-separated
 *   medical_bg_father: string, // comma-separated
 *   years_since_last_pregnancy: number,
 *   delivery_type: string,
 *   haemoglobin: number
 * }
 * 
 * EXPECTED OUTPUT FORMAT:
 * {
 *   risk: number[], // Overall risk score
 *   predictions: number[], // Binary predictions for each condition
 *   probabilities: object[], // Probability scores for each condition
 * }
 */
async function simulateMLModel(inputData: any) {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 500))
  
  // Mock prediction structure matching the expected format
  const mockPrediction = {
    risk: [0.85], // High risk score (0-1 scale)
    predictions: [1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0], // Binary flags for each condition
    probabilities: [{
      flag_0: 0.75,   // Miscarriage
      flag_1: 0.25,   // Stillbirth  
      flag_2: 0.80,   // Obstructed labour
      flag_3: 0.15,   // Placenta previa
      flag_4: 0.20,   // Placental abruption
      flag_5: 0.70,   // IUGR
      flag_6: 0.10,   // Eclampsia
      flag_7: 0.85,   // Postpartum depression
      flag_8: 0.30,   // Infection
      flag_9: 0.25,   // Excessive bleeding
      flag_10: 0.65,  // Multiple pregnancy complication
      flag_11: 0.35,  // Preterm labour
      flag_12: 0.40,  // C-section complication
      flag_13: 0.90,  // Anaemia
      flag_14: 0.45   // Short inter-pregnancy interval
    }]
  }
  
  return mockPrediction
}

async function getPregnancyRecords(req: Request, supabaseClient: any, userId: string) {
  try {
    const url = new URL(req.url)
    const limit = parseInt(url.searchParams.get('limit') || '50')
    const offset = parseInt(url.searchParams.get('offset') || '0')

    const { data, error } = await supabaseClient
      .from('pre_pregnancy_records')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) throw error

    return new Response(
      JSON.stringify({ 
        success: true, 
        data,
        count: data.length,
        message: 'Records retrieved successfully' 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to fetch records', details: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}

async function getPregnancyRecord(req: Request, supabaseClient: any, userId: string) {
  try {
    const url = new URL(req.url)
    const id = url.searchParams.get('id')

    const { data, error } = await supabaseClient
      .from('pre_pregnancy_records')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return new Response(
          JSON.stringify({ error: 'Record not found' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }
      throw error
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        data,
        message: 'Record retrieved successfully' 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to fetch record', details: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}

async function updatePregnancyRecord(req: Request, supabaseClient: any, userId: string) {
  try {
    const url = new URL(req.url)
    const id = url.searchParams.get('id')
    const updates = await req.json()

    // Remove fields that shouldn't be updated
    delete updates.id
    delete updates.user_id
    delete updates.created_at
    
    // Add updated_at timestamp
    updates.updated_at = new Date().toISOString()

    const { data, error } = await supabaseClient
      .from('pre_pregnancy_records')
      .update(updates)
      .eq('id', id)
      .eq('user_id', userId)
      .select()

    if (error) throw error

    if (data.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Record not found or access denied' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        data: data[0],
        message: 'Record updated successfully' 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to update record', details: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}

async function deletePregnancyRecord(req: Request, supabaseClient: any, userId: string) {
  try {
    const url = new URL(req.url)
    const id = url.searchParams.get('id')

    const { data, error } = await supabaseClient
      .from('pre_pregnancy_records')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)
      .select()

    if (error) throw error

    if (data.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Record not found or access denied' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Record deleted successfully' 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to delete record', details: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}