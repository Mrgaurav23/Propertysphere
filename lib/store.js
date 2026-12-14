let data = {
  properties: [
    {id:1,name:'Lakeview Residency',city:'Bhopal',type:'Apartment',owner:'Aarav Sharma',status:'Active'},
    {id:2,name:'Palm Garden Villas',city:'Indore',type:'Villa',owner:'Meera Patel',status:'Active'}
  ],
  units: [
    {id:1,property:'Lakeview Residency',unit:'A-101',bedrooms:'2',rent:'18000',status:'Available'},
    {id:2,property:'Lakeview Residency',unit:'A-102',bedrooms:'3',rent:'24000',status:'Occupied'}
  ],
  listings: [
    {id:1,title:'Bright 2 BHK near Lake',property:'Lakeview Residency',rent:'18000',status:'Published'},
    {id:2,title:'Family villa with garden',property:'Palm Garden Villas',rent:'32000',status:'Published'}
  ],
  inquiries: [{id:1,name:'Aarav Sharma',email:'aarav@example.com',message:'Interested in a visit',status:'New'}],
  visits: [{id:1,prospect:'Aarav Sharma',date:'2026-12-18',time:'11:00',status:'Scheduled'}],
  applications: [{id:1,applicant:'Meera Patel',listing:'Bright 2 BHK near Lake',income:'75000',status:'Under Review'}],
  leases: [{id:1,tenant:'Rohan Verma',unit:'A-102',start:'2026-04-01',end:'2027-03-31',rent:'24000',status:'Active'}],
  rent: [{id:1,tenant:'Rohan Verma',dueDate:'2026-12-01',amount:'24000',status:'Paid'}],
  deposits: [{id:1,tenant:'Rohan Verma',amount:'48000',held:'48000',status:'Held'}],
  maintenance: [{id:1,unit:'A-102',title:'Kitchen tap leakage',priority:'Medium',assignedTo:'Facility Team',status:'Open'}],
  documents: [{id:1,name:'Lease Summary.pdf',type:'Lease',status:'Uploaded'}],
  payments: [{id:1,tenant:'Rohan Verma',amount:'24000',method:'Bank Transfer',reference:'PAY-001',status:'Recorded'}]
};
const nextIds = {};
for (const key of Object.keys(data)) nextIds[key] = Math.max(0,...data[key].map(x=>x.id))+1;
export const modules = {
  properties:{label:'Properties',fields:['name','city','type','owner','status']},
  units:{label:'Units',fields:['property','unit','bedrooms','rent','status']},
  listings:{label:'Listings',fields:['title','property','rent','status']},
  inquiries:{label:'Inquiries',fields:['name','email','message','status']},
  visits:{label:'Site Visits',fields:['prospect','date','time','status']},
  applications:{label:'Applications',fields:['applicant','listing','income','status']},
  leases:{label:'Leases',fields:['tenant','unit','start','end','rent','status']},
  rent:{label:'Rent Schedule',fields:['tenant','dueDate','amount','status']},
  deposits:{label:'Deposits',fields:['tenant','amount','held','status']},
  maintenance:{label:'Maintenance',fields:['unit','title','priority','assignedTo','status']},
  documents:{label:'Documents',fields:['name','type','status']},
  payments:{label:'Payments',fields:['tenant','amount','method','reference','status']}
};
export function getCollection(module) { return data[module] || null; }
export function createRecord(module, values) {
  if (!data[module]) return null;
  const record={id:nextIds[module]++,...values};
  data[module].unshift(record);
  return record;
}
export function updateRecord(module,id,values) {
  const rows=data[module]; if(!rows) return null;
  const index=rows.findIndex(x=>x.id===Number(id)); if(index<0) return null;
  rows[index]={...rows[index],...values,id:Number(id)}; return rows[index];
}
export function deleteRecord(module,id) {
  const rows=data[module]; if(!rows) return false;
  const index=rows.findIndex(x=>x.id===Number(id)); if(index<0) return false;
  rows.splice(index,1); return true;
}
export function getDashboard() {
  return Object.fromEntries(Object.keys(data).map(k=>[k,data[k].length]));
}
