import {getCollection,createRecord} from '@/lib/store';
export async function GET(_request,{params}) {
  const rows=getCollection(params.module);
  if(!rows) return Response.json({error:'Module not found'},{status:404});
  return Response.json(rows);
}
export async function POST(request,{params}) {
  const rows=getCollection(params.module);
  if(!rows) return Response.json({error:'Module not found'},{status:404});
  try {
    const body=await request.json();
    if(!body || typeof body!=='object' || Array.isArray(body)) return Response.json({error:'Invalid data'},{status:400});
    const record=createRecord(params.module,body);
    return Response.json(record,{status:201});
  } catch { return Response.json({error:'Invalid JSON body'},{status:400}); }
}
