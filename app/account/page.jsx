import AccountPanel from '@/components/AccountPanel';
export const metadata={title:'Learner account',description:'Sign in optionally to save software testing lesson, quiz, bookmark, and roadmap progress.'};
export default function AccountPage(){return <><section className="page-hero"><div className="eyebrow">YOUR LEARNING SPACE</div><h1>Learn freely, at your own pace.</h1><p>Explore testing tutorials, run coding examples, and practice without paying or creating an account.</p></section><AccountPanel/></>}
