import {scenarios} from '@/lib/seed-content';
import ScenarioLibrary from '@/components/ScenarioLibrary';
export const metadata={title:'Software testing case scenarios',description:'Practice realistic testing scenarios with clarifying questions, test ideas and worked solutions.'};
export default function ScenariosPage(){return <><section className="page-hero"><div className="eyebrow">WORKED CASE PRACTICE · COMMUNITY CONTRIBUTIONS OPEN</div><h1>How would you test this?</h1><p>Practice realistic testing challenges, then add your own cases for emerging tools, frameworks, and product behavior. Build a worked solution for other testers to learn from.</p></section><section className="content-shell"><ScenarioLibrary scenarios={scenarios}/></section></>}
