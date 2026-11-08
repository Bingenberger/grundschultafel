export const dynamic='force-dynamic';
import * as store from '@/lib/file-store.cjs';
import { NextResponse } from 'next/server';
import path from 'path';
import { readJournalLibrary } from '@/lib/journalLibrary';

export async function GET() {
  try {
    return NextResponse.json(await readJournalLibrary(path.join(store.assetDir(), 'journal')));
  } catch {
    console.error('Asset operation failed');
    return NextResponse.json({ error: 'Failed to read images' }, { status: 500 });
  }
}
