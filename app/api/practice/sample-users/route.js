import {NextResponse} from 'next/server';
export async function GET(){return NextResponse.json({data:[{id:'sample-101',name:'Asha',role:'QA learner',status:'active'},{id:'sample-102',name:'Ravi',role:'SDET learner',status:'active'}],page:1,total:2},{headers:{'Cache-Control':'no-store','X-Sample-Endpoint':'true'}});}
