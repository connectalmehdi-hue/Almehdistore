import { NextResponse } from 'next/server'
import { sendOrderEmails } from '@/lib/email/resend'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    await sendOrderEmails(body)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'ORDER_FAILED' }, { status: 500 })
  }
}
