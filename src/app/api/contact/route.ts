import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@sanity/client';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, phone, email, subject, message, botcheck } = body || {};

    // 1. Honeypot check: If bot filled the hidden botcheck field, silently return success
    if (botcheck) {
      console.warn('[Contact API] Bot honeypot triggered. Silently discarded.');
      return NextResponse.json({ success: true, message: 'Message received' });
    }

    // 2. Validate required inputs
    const cleanName = typeof fullName === 'string' ? fullName.trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';
    const cleanPhone = typeof phone === 'string' ? phone.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim() : '';
    const cleanSubject = typeof subject === 'string' ? subject.trim() : 'General Inquiry';

    if (!cleanName || cleanName.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid full name.' },
        { status: 400 }
      );
    }

    if (!cleanMessage || cleanMessage.length < 5) {
      return NextResponse.json(
        { success: false, error: 'Please enter a meaningful message.' },
        { status: 400 }
      );
    }

    if (cleanName.length > 100 || cleanMessage.length > 3000) {
      return NextResponse.json(
        { success: false, error: 'Input exceeded allowable length limits.' },
        { status: 400 }
      );
    }

    // 3. Resolve Sanity write token from environment variables
    const token = process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_API_TOKEN;
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '2x82k58u';
    const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

    if (!token) {
      console.error(
        '[Contact API] Error: SANITY_API_TOKEN or SANITY_API_WRITE_TOKEN is not configured in environment variables.'
      );
      return NextResponse.json(
        {
          success: false,
          error:
            'The contact message service is currently undergoing maintenance. Please reach the school office directly at 032-2258658 or udapputmv@gmail.com.',
        },
        { status: 503 }
      );
    }

    // 4. Create document directly in Sanity
    const writeClient = createClient({
      projectId,
      dataset,
      apiVersion: '2025-01-01',
      useCdn: false,
      token,
    });

    const newDoc = await writeClient.create({
      _type: 'contactMessage',
      fullName: cleanName,
      phone: cleanPhone || undefined,
      email: cleanEmail || undefined,
      subject: cleanSubject || 'General Inquiry',
      message: cleanMessage,
      status: 'new',
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: 'Your message has been received by the school office.',
      id: newDoc._id,
    });
  } catch (error) {
    console.error('[Contact API] Failed to store contact inquiry:', error);
    return NextResponse.json(
      {
        success: false,
        error:
          'Could not deliver your message right now. Please contact the school directly at 032-2258658 or udapputmv@gmail.com.',
      },
      { status: 500 }
    );
  }
}
