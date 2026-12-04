import AdminPanel from '@/components/AdminPanel';
export const metadata={title:'Editorial admin',robots:{index:false,follow:false}};
export default function AdminPage(){return <><section className="page-hero"><div className="eyebrow">ROLE-RESTRICTED WORKSPACE</div><h1>Editorial admin</h1><p>Every content mutation is checked by Firebase Admin on the server and written to the audit log.</p></section><AdminPanel/></>}
