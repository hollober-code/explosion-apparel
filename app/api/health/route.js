import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  const startTime = Date.now();
  try {
    const dbRes = await query('SELECT NOW() as current_time');
    const latency = Date.now() - startTime;

    return NextResponse.json({
      status: 'ok',
      service: 'Explosion Apparel API',
      database: 'connected',
      latency: `${latency}ms`,
      timestamp: dbRes.rows[0].current_time
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json({
      status: 'error',
      service: 'Explosion Apparel API',
      database: 'disconnected',
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}