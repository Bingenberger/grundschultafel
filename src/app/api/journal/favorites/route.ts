export const dynamic='force-dynamic';
import {NextResponse} from 'next/server';
import {createHash} from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {getSession} from '@/lib/session';
import {boundedJson} from '@/lib/platform';
import * as store from '@/lib/file-store.cjs';

// Favourite journal cards of a teacher, stored next to the other own settings.
// Only card addresses are kept; cards deleted meanwhile are ignored by the picker.
const MAX_FAVOURITES=500;
const MAX_URL=512;

const file=(userId:string)=>path.join(store.dataDir(),userId,'settings','journal-favorites.json');

function sanitize(body:unknown):string[]{
  const list=(body as {favorites?:unknown})?.favorites;
  if(!Array.isArray(list)||list.length>MAX_FAVOURITES)throw new Error('Invalid favourites');
  const urls=list.filter((url:unknown):url is string=>
    typeof url==='string'&&url.length<=MAX_URL&&url.startsWith('/assets/journal/')&&!url.includes('..'));
  return [...new Set(urls)];
}

export async function GET(){
  const session=await getSession();
  if(!session)return NextResponse.json({error:'Unauthorized'},{status:401});
  try {
    return NextResponse.json({favorites:sanitize(JSON.parse(await fs.readFile(file(session.id),'utf8')))});
  }catch(error){
    if((error as NodeJS.ErrnoException).code==='ENOENT')return NextResponse.json({favorites:[]});
    return NextResponse.json({error:'Favoriten nicht verfügbar'},{status:503});
  }
}

export async function PUT(request:Request){
  const session=await getSession();
  if(!session)return NextResponse.json({error:'Unauthorized'},{status:401});
  try {
    const favorites=sanitize(await boundedJson(request,256*1024));
    const lock='journal-favorites-'+createHash('sha256').update(session.id).digest('hex');
    await store.lock(lock,async()=>store.atomic(file(session.id),{favorites}));
    return NextResponse.json({favorites});
  }catch{
    return NextResponse.json({error:'Favoriten konnten nicht gespeichert werden'},{status:400});
  }
}
