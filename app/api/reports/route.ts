import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/db';

function getDatabaseUnavailableMessage(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  if (message.includes('Environment variable not found: DATABASE_URL')) {
    return 'PostgreSQL is not configured. Set DATABASE_URL to load saved reports.';
  }

  if (
    message.includes("Can't reach database server") ||
    message.includes('ECONNREFUSED') ||
    message.includes('ENOTFOUND') ||
    message.includes('ETIMEDOUT')
  ) {
    return 'PostgreSQL is unavailable. Check DATABASE_URL and database availability.';
  }

  return null;
}

export async function GET() {
  try {
    const { userId } = auth();
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const dbUser = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!dbUser) return NextResponse.json({ reports: [] });

    const reports = await prisma.report.findMany({
      where: { userId: dbUser.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ reports });
  } catch (error) {
    const databaseError = getDatabaseUnavailableMessage(error);
    if (databaseError) {
      return NextResponse.json({ error: databaseError }, { status: 503 });
    }
    console.error('[Reports API] Fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch reports' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { userId } = auth();
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const reportId = searchParams.get('id');
    if (!reportId) return NextResponse.json({ error: 'Missing report ID' }, { status: 400 });

    const dbUser = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!dbUser) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    await prisma.report.deleteMany({
      where: { id: reportId, userId: dbUser.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const databaseError = getDatabaseUnavailableMessage(error);
    if (databaseError) {
      return NextResponse.json({ error: databaseError }, { status: 503 });
    }
    console.error('[Reports API] Delete error:', error);
    return NextResponse.json({ error: 'Failed to delete report' }, { status: 500 });
  }
}
