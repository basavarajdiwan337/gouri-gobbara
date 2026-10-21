import { NextRequest, NextResponse } from 'next/server';
import {
  verifyAdminPin,
  createAdminSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE,
} from '@/lib/auth';

interface AttemptRecord {
  count: number;
  firstAttemptAt: number;
  lockedUntil: number;
}

// In-memory sliding window rate limiter
const MAX_FAILED_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes lockout after 5 failures

const ipAttemptStore = new Map<string, AttemptRecord>();

function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();

  const xForwardedFor = request.headers.get('x-forwarded-for');
  if (xForwardedFor) {
    const firstIp = xForwardedFor.split(',')[0].trim();
    if (firstIp) return firstIp;
  }

  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();

  return 'unknown_client';
}

function cleanExpiredRecords(now: number): void {
  // Prune entries older than 30 minutes to prevent memory growth
  if (ipAttemptStore.size > 500) {
    for (const [ip, record] of ipAttemptStore.entries()) {
      if (now - record.firstAttemptAt > WINDOW_MS * 2 && record.lockedUntil <= now) {
        ipAttemptStore.delete(ip);
      }
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const now = Date.now();
    cleanExpiredRecords(now);

    const clientIp = getClientIp(request);
    const existing = ipAttemptStore.get(clientIp);

    // 1. Check if IP is currently locked out
    if (existing && existing.lockedUntil > now) {
      const remainingSeconds = Math.ceil((existing.lockedUntil - now) / 1000);
      return NextResponse.json(
        {
          success: false,
          error: `Too many failed PIN attempts. Admin access locked for security. Please try again in ${Math.ceil(remainingSeconds / 60)} minutes.`,
          retryAfter: remainingSeconds,
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(remainingSeconds),
          },
        }
      );
    }

    const body = await request.json();
    const { pin } = body;

    // 2. Validate PIN
    const isValid = Boolean(pin && verifyAdminPin(pin));

    if (!isValid) {
      // Record failed attempt
      let updatedRecord: AttemptRecord;
      if (!existing || now - existing.firstAttemptAt > WINDOW_MS) {
        updatedRecord = {
          count: 1,
          firstAttemptAt: now,
          lockedUntil: 0,
        };
      } else {
        const newCount = existing.count + 1;
        const isLocked = newCount >= MAX_FAILED_ATTEMPTS;
        updatedRecord = {
          count: newCount,
          firstAttemptAt: existing.firstAttemptAt,
          lockedUntil: isLocked ? now + LOCKOUT_MS : 0,
        };
      }

      ipAttemptStore.set(clientIp, updatedRecord);

      if (updatedRecord.lockedUntil > now) {
        const remainingSeconds = Math.ceil(LOCKOUT_MS / 1000);
        return NextResponse.json(
          {
            success: false,
            error: `Too many failed PIN attempts. Admin access locked for 15 minutes.`,
            retryAfter: remainingSeconds,
          },
          {
            status: 429,
            headers: {
              'Retry-After': String(remainingSeconds),
            },
          }
        );
      }

      const attemptsRemaining = MAX_FAILED_ATTEMPTS - updatedRecord.count;
      return NextResponse.json(
        {
          success: false,
          error: 'Incorrect Admin PIN',
          attemptsRemaining,
        },
        { status: 401 }
      );
    }

    // 3. Successful authentication: Clear failure count for this IP
    ipAttemptStore.delete(clientIp);

    const token = createAdminSessionToken();

    const response = NextResponse.json({
      success: true,
      message: 'Gouri Gobbara Admin authenticated successfully',
    });

    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_MAX_AGE,
    });

    return response;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Authentication failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
