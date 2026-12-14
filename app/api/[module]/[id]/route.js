import {updateRecord,deleteRecord} from '@/lib/store';
export async function PUT(request,{params}) {
  try {
    const body=await request.json();
    if(!body || typeof body!=='object' || Array.isArray(body)) return Response.json({error:'Invalid data'},{status:400});
    const record=updateRecord(params.module,params.id,body);
    return record?Response.json(record):Response.json({error:'Record not found'},{status:404});
  } catch { return Response.json({error:'Invalid JSON body'},{status:400}); }
}
export async function DELETE(_request,{params}) {
  const ok=deleteRecord(params.module,params.id);
  return ok?Response.json({success:true}):Response.json({error:'Record not found'},{status:404});
}
