import { NextResponse } from 'next/server'
import { db } from '@/lib/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, phone, message } = body

    // 1. Validation (simple check as frontend already validates)
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // 2. Save to Firestore (optional skip if no config provided)
    if (process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== 'placeholder') {
      await addDoc(collection(db, 'inquiries'), {
        name,
        email,
        phone,
        message,
        createdAt: serverTimestamp(),
      })
    }

    // 3. Mock Email Trigger
    console.log(`[EMAIL NOTIFICATION] New Inquiry from ${name} (${email}): ${message}`)

    return NextResponse.json(
      { message: 'Inquiry received successfully' },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('API Error:', error)
    return NextResponse.json(
      { message: 'Internal server error', error: error.message },
      { status: 500 }
    )
  }
}
