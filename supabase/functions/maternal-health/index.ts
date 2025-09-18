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
    const path = url.pathname.split('/').pop()
    const method = req.method

    // Route handling
    if (method === 'POST' && path === 'maternal-health') {
      return await createRecord(req, supabaseClient, user.id)
    } else if (method === 'GET' && path === 'maternal-health') {
      return await getRecords(req, supabaseClient, user.id)
    } else if (method === 'GET' && url.searchParams.get('id')) {
      return await getRecord(req, supabaseClient, user.id)
    } else if (method === 'PUT' && url.searchParams.get('id')) {
      return await updateRecord(req, supabaseClient, user.id)
    } else if (method === 'DELETE' && url.searchParams.get('id')) {
      return await deleteRecord(req, supabaseClient, user.id)
    } else if (method === 'GET' && path === 'stats') {
      return await getStats(req, supabaseClient, user.id)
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

async function createRecord(req: Request, supabaseClient: any, userId: string) {
  try {
    const body = await req.json()
    const { 
      age, 
      systolic_bp, 
      diastolic_bp, 
      bs, 
      body_temp, 
      heart_rate,
      risk_level 
    } = body
    
    // Validate required fields
    if (!age || !systolic_bp || !diastolic_bp) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: age, systolic_bp, diastolic_bp' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const { data, error } = await supabaseClient
      .from('maternal_health_records')
      .insert([
        {
          user_id: userId,
          age: parseInt(age),
          systolic_bp: parseInt(systolic_bp),
          diastolic_bp: parseInt(diastolic_bp),
          bs: parseFloat(bs) || null,
          body_temp: parseFloat(body_temp) || null,
          heart_rate: parseInt(heart_rate) || null,
          risk_level: risk_level || 'unknown'
        }
      ])
      .select()

    if (error) throw error

    return new Response(
      JSON.stringify({ 
        success: true, 
        data: data[0],
        message: 'Maternal health record created successfully' 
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

async function getRecords(req: Request, supabaseClient: any, userId: string) {
  try {
    const url = new URL(req.url)
    const limit = parseInt(url.searchParams.get('limit') || '50')
    const offset = parseInt(url.searchParams.get('offset') || '0')

    const { data, error } = await supabaseClient
      .from('maternal_health_records')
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

async function getRecord(req: Request, supabaseClient: any, userId: string) {
  try {
    const url = new URL(req.url)
    const id = url.searchParams.get('id')

    const { data, error } = await supabaseClient
      .from('maternal_health_records')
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

async function updateRecord(req: Request, supabaseClient: any, userId: string) {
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
      .from('maternal_health_records')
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

async function deleteRecord(req: Request, supabaseClient: any, userId: string) {
  try {
    const url = new URL(req.url)
    const id = url.searchParams.get('id')

    const { data, error } = await supabaseClient
      .from('maternal_health_records')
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

async function getStats(req: Request, supabaseClient: any, userId: string) {
  try {
    const { data, error } = await supabaseClient
      .from('maternal_health_records')
      .select('risk_level, systolic_bp, diastolic_bp, heart_rate')
      .eq('user_id', userId)

    if (error) throw error

    // Calculate basic statistics
    const stats = {
      total_records: data.length,
      risk_distribution: {},
      avg_systolic_bp: 0,
      avg_diastolic_bp: 0,
      avg_heart_rate: 0
    }

    if (data.length > 0) {
      // Risk level distribution
      data.forEach((record: any) => {
        const risk = record.risk_level || 'unknown'
        stats.risk_distribution[risk] = (stats.risk_distribution[risk] || 0) + 1
      })

      // Calculate averages
      const validSystolic = data.filter((r: any) => r.systolic_bp).map((r: any) => r.systolic_bp)
      const validDiastolic = data.filter((r: any) => r.diastolic_bp).map((r: any) => r.diastolic_bp)
      const validHeartRate = data.filter((r: any) => r.heart_rate).map((r: any) => r.heart_rate)

      if (validSystolic.length > 0) {
        stats.avg_systolic_bp = Math.round(validSystolic.reduce((a: number, b: number) => a + b, 0) / validSystolic.length)
      }
      if (validDiastolic.length > 0) {
        stats.avg_diastolic_bp = Math.round(validDiastolic.reduce((a: number, b: number) => a + b, 0) / validDiastolic.length)
      }
      if (validHeartRate.length > 0) {
        stats.avg_heart_rate = Math.round(validHeartRate.reduce((a: number, b: number) => a + b, 0) / validHeartRate.length)
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        data: stats,
        message: 'Statistics retrieved successfully' 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to fetch statistics', details: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
}