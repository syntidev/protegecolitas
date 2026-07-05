import type { APIRoute } from 'astro'
import { supabaseAdmin } from '../../lib/supabase'
import { createHmac, timingSafeEqual } from 'crypto'
import * as dotenv from 'dotenv'
import { resolve } from 'path'

dotenv.config({ path: resolve(process.cwd(), '.env') })

const SALT = process.env.ADMIN_SALT ?? 'protegecolitas2026'

const COLUMNAS = [
  'nombre', 'especie', 'color', 'tamanio', 'zona', 'tipo', 'status',
  'descripcion', 'senias', 'contacto_nombre', 'whatsapp',
  'foto_url', 'latitud', 'longitud', 'created_at', 'moderado_at',
] as const

function sign(s: string): string {
  return createHmac('sha256', SALT).update(s).digest('hex')
}

function validSession(raw: string): boolean {
  try {
    const parts = decodeURIComponent(raw).split('|')
    if (parts.length !== 3) return false
    const [email, exp, sig] = parts
    if (Date.now() > Number(exp)) return false
    const expected = sign(`${email}|${exp}`)
    return timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'))
  } catch { return false }
}

function getCookie(header: string, name: string): string | null {
  return header.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`))?.[1] ?? null
}

function csvEscape(value: unknown): string {
  let s = value === null || value === undefined ? '' : String(value).replace(/\r?\n/g, ' ').replace(/\r/g, ' ')
  if (/^[=+\-@\t]/.test(s)) s = `'${s}`
  return `"${s.replace(/"/g, '""')}"`
}

export const GET: APIRoute = async ({ request, url }) => {
  const cookies = request.headers.get('cookie') ?? ''
  const ck = getCookie(cookies, 'admin_session')
  if (!ck || !validSession(ck)) {
    return new Response(JSON.stringify({ ok: false, error: 'No autorizado' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const status = url.searchParams.get('status') ?? 'all'

  let query = supabaseAdmin.from('mascotas').select(COLUMNAS.join(',')).order('created_at', { ascending: false })
  if (status !== 'all') query = query.eq('status', status)

  const { data, error } = await query
  if (error) {
    return new Response(JSON.stringify({ ok: false, error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const rows = (data ?? []) as unknown as Record<string, unknown>[]
  const lines = [
    COLUMNAS.join(','),
    ...rows.map(row => COLUMNAS.map(col => csvEscape(row[col])).join(',')),
  ]
  const csv = '﻿' + lines.join('\r\n')

  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="mascotas-protegecolitas.csv"',
    },
  })
}
