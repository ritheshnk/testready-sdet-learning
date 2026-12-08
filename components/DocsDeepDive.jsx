import {getLessonExplanation} from '@/lib/docs-explanations';
import Link from 'next/link';
import {javaLoopExamples} from '@/lib/java-loop-examples';

function lineMeaning(line,language,index){
 const t=line.trim();
 if(!t)return `Blank line ${index+1} separates logical parts of the example.`;
 if(t.startsWith('//')||t.startsWith('#')||t.startsWith('/*')||t.startsWith('*'))return 'Comment: it documents intent for readers; it does not execute as part of the program.';
 if(language==='SQL'){
  if(/^SELECT\b/i.test(t))return 'SELECT chooses which values or expressions appear in each result row.';
  if(/^FROM\b/i.test(t))return 'FROM identifies the table or query that supplies the rows.';
  if(/^WHERE\b/i.test(t))return 'WHERE filters individual rows before grouping or output.';
  if(/^JOIN\b|^LEFT JOIN\b|^INNER JOIN\b/i.test(t))return 'JOIN combines rows using a relationship; verify that the join key has the expected uniqueness.';
  if(/^ON\b/i.test(t))return 'ON states the matching condition for related records.';
  if(/^GROUP BY\b/i.test(t))return 'GROUP BY forms one output group for each distinct grouping value.';
  if(/^HAVING\b/i.test(t))return 'HAVING filters groups after aggregate values have been calculated.';
  if(/^ORDER BY\b/i.test(t))return 'ORDER BY makes result ordering explicit and repeatable.';
 }
 if(language==='Python'){
  if(/^import\b|^from\b/.test(t))return 'This import makes a module name available; the runtime or project must provide that dependency.';
  if(/^def\b/.test(t))return 'This defines a function. Its body runs only when the function is called.';
  if(/^class\b/.test(t))return 'This defines a class/type that can group related state and behavior.';
  if(/^assert\b/.test(t))return 'This is an executable check; execution fails here when the condition is false.';
  if(/^if\b/.test(t))return 'This selects a branch when its condition evaluates to true.';
  if(/^for\b|^while\b/.test(t))return 'This repeats the indented body for each item or while its condition remains true.';
  if(/^return\b/.test(t))return 'This returns a value to the caller and ends the current function call.';
  if(/\bprint\(/.test(t))return 'This writes a value to standard output so the example result is visible.';
 }
 if(language==='Java'){
  if(/^for\s*\(/.test(t))return 'This is a traditional for-loop header: initialize its state, check the continuation condition before each pass, then update state after the body.';
  if(/^while\s*\(/.test(t))return 'This checks the loop condition before entering the body; the body can run zero times.';
  if(/^do\s*\{/.test(t))return 'This starts a do-while body, which always executes once before its condition is evaluated.';
  if(/^}\s*while\s*\(/.test(t)||/^}\s*while\b/.test(t))return 'This is the post-condition of a do-while loop; the trailing semicolon is required.';
  if(/\bbreak\s*;/.test(t))return 'This exits the nearest loop immediately; later iterations are not visited.';
  if(/\bcontinue\s*;/.test(t))return 'This skips the rest of the current pass and proceeds to the next condition/update.';
  if(/^if\s*\(/.test(t))return 'This condition chooses whether the following block runs during the current iteration.';
  if(/\+\+|--|\+=|-=/.test(t))return 'This changes loop state; verify that every path makes progress toward termination.';
 }
 if(['Java','TestNG','Selenium','REST Assured','Appium'].includes(language)){
  if(/^@/.test(t))return 'This annotation supplies metadata that the test framework or tool reads at runtime.';
  if(/\bclass\b/.test(t))return 'This declares a type; methods and fields within the braces belong to that type.';
  if(/\b(assert|Assert|assertEquals|assertTrue|assertThrows)/.test(t))return 'This assertion compares actual behavior with the expected result and fails the test when they differ.';
  if(/\b(By\.|findElement|findElements)/.test(t))return 'This creates or resolves a locator against the current browser context.';
  if(/\b(click|sendKeys|fill|perform)\(/.test(t))return 'This performs an action. Follow it with an assertion that checks the user-visible result.';
  if(/\b(wait|until|ExpectedConditions)/i.test(t))return 'This synchronizes with a specific state rather than assuming a fixed delay.';
  if(/\b(given\(|when\(|then\(|statusCode|body\()/i.test(t))return 'This contributes to the request/response specification: prepare, execute, or assert the API behavior.';
  if(/\b(int|double|boolean|String|var)\s+\w+\s*=/.test(t))return 'This declares or infers a typed local value and assigns its initial test data.';
  if(/\b(return|throw)\b/.test(t))return 'This ends the current operation by returning a value or raising a failure.';
 }
 if(/\b(await|expect|test\(|cy\.|page\.)/.test(t))return 'This is an asynchronous test action or assertion. Await/retry the meaningful state before continuing.';
 if(/\b(const|let|var)\s+\w+\s*=/.test(t))return 'This binds a name to the value produced by the expression on the right.';
 if(/\b(console\.log|print\()/.test(t))return 'This prints a value so you can inspect the example output.';
 if(/\b(if|switch|case)\b/.test(t))return 'This branches the behavior according to a condition or value.';
 if(/\b(for|while)\b/.test(t))return 'This repeats a statement or block; check its boundaries and termination condition.';
 if(/\b(return|throw)\b/.test(t))return 'This returns a result or reports an error to the caller.';
 return 'This line contributes to the example’s setup, action, or expected behavior. Trace its input and check how changing it affects the result.';
}

const whyByLanguage={
 Java:'Java concepts are the building blocks for maintainable Selenium, TestNG, JUnit, and REST Assured suites. Strong types and clear object boundaries make test intent easier to review.',
 Python:'Python concepts support test utilities, data preparation, API checks, pytest suites, and automation. Keep helpers deterministic so failures are reproducible.',
 SQL:'SQL lets a tester inspect persisted facts and relationships directly. Always use isolated test data and verify row counts and side effects.',
 Selenium:'Selenium automation should behave like a user, wait for real page states, and report enough evidence to diagnose a failure.',
 TestNG:'TestNG organizes Java test execution. Lifecycle, data, grouping, and reporting choices determine whether a suite remains independent and useful.',
 Playwright:'Playwright provides browser and API automation with isolated contexts, auto-waiting locators, and traces for diagnosis.',
 Cypress:'Cypress provides browser-focused end-to-end and component testing. Its command queue and retry behavior are important to understand before building helpers.',
 'REST Assured':'API checks validate HTTP contracts and business outcomes without the browser layer. Isolate data and protect credentials.',
 Appium:'Appium tests device and app behavior across operating systems, permissions, app lifecycle, and hybrid contexts.',
 Postman:'Postman collections make API behavior shareable; Newman adds repeatable command-line and CI execution.',
 k6:'Performance scripts must model realistic traffic and run only against authorized environments with measurable stop conditions.'
};

export default function DocsDeepDive({doc}){
 const explanation=getLessonExplanation(doc.id);
 const expandedCode=explanation?.example||doc.code;
 const lines=expandedCode.split('\n');
 const examples=javaLoopExamples[doc.id]||[];
 const loopLessons=[
  ['java-for-loops','for loop','Known count or index'],
  ['java-enhanced-for-loops','Enhanced for','Read every value'],
  ['java-while-loops','while loop','Repeat while a condition holds'],
  ['java-do-while-loops','do-while loop','Run once before checking'],
  ['java-break-continue-loops','break and continue','Control loop exits'],
  ['java-nested-loops','Nested loops','Matrices and combinations'],
  ['java-iterators-and-looping-collections','Iterators','Traverse or remove safely'],
  ['java-loop-testing-and-debugging','Testing loops','Boundaries and termination']
 ];
 return <div className="docs-deep-dive">
  {doc.id==='java-loops'&&<section className="docs-loop-index"><div className="eyebrow">JAVA LOOP GUIDE</div><h2>Every loop, in its own lesson</h2><p>Choose a loop family to see the syntax, trace each iteration, compare alternatives, and practise with tester-focused examples.</p><div className="docs-loop-grid">{loopLessons.map(([id,title,detail])=><Link href={`/docs/java-reference/${id}`} key={id}><b>{title}</b><span>{detail}</span><small>Open lesson →</small></Link>)}</div></section>}
  <section><h2>Detailed explanation</h2><p>{explanation?.concept||doc.summary}</p><p>{explanation?.why||`In an SDET workflow, ${doc.title.toLowerCase()} helps turn the task “${doc.practice}” into repeatable evidence. Choose inputs that represent the requirement and assert the observable result.`}</p></section>
  <section className="docs-career-levels"><h2>Learn it at your level</h2><div className="docs-career-grid"><article><span>01 · FOUNDATIONS</span><h3>Build the mental model</h3><p>Start with this lesson’s definition: {doc.summary} Then trace each statement in the example and predict its output.</p></article><article><span>02 · PRACTITIONER</span><h3>Apply the syntax</h3><p>{doc.practice}</p></article><article><span>03 · EXPERIENCED</span><h3>Review the engineering trade-off</h3><p>Watch for this failure mode: {doc.watch} Decide how the suite should detect it, explain it in diagnostics, and keep the check reliable in CI.</p></article></div></section>
  <section><h2>How to use this concept</h2><ol>{(explanation?.steps||[
   'State the behavior or risk you want to check and identify the input data required.',
   'Use the example syntax as a starting point; adapt names, boundaries, and setup to the product under test.',
   'Run the smallest relevant check first, then expand to the needed integration or user workflow.',
   'Assert an observable result and preserve enough context to reproduce a failure.'
  ]).map((step,index)=><li key={index}>{step}</li>)}</ol></section>
  <section><h2>Example walkthrough</h2><p>{explanation?.expected||'Follow each statement from its input through the action to the observable result. Change one value at a time, then compare the output with the expected behavior.'}</p><div className="docs-line-guide">{lines.map((line,index)=><div className="docs-line-row" key={`${index}-${line}`}><code>{line||' '}</code><span>{lineMeaning(line,doc.language,index)}</span></div>)}</div></section>
  {examples.length>0&&<section className="docs-extra-examples"><div className="eyebrow">WORKED EXAMPLES · {examples.length}</div><h2>More syntax, outputs, and testing patterns</h2><p>Read the code first, predict the output, then compare it with the explanation. These examples move from core syntax to real test design.</p><div className="docs-extra-example-grid">{examples.map((item,index)=><article className="docs-extra-example" key={item.title}><div className="docs-extra-example-meta"><span>EXAMPLE {index+1}</span><b>{item.level}</b></div><h3>{item.title}</h3><pre><code>{item.code}</code></pre><div className="docs-example-output"><b>Expected result</b><pre>{item.output}</pre></div><p>{item.note}</p></article>)}</div></section>}
  <section className="docs-deep-exercise"><h2>Practice, then check your answer</h2><p><b>Exercise:</b> {explanation?.exercise||doc.practice}</p><p><b>What to verify:</b> Include the normal case, an important boundary or negative case, and a clear expected result. Run it twice to confirm the result is repeatable.</p><details><summary>Suggested solution approach</summary><p>{explanation?.solution||`Start by writing down the expected result for each input. Apply the ${doc.language||'testing'} syntax shown above, keep setup isolated, and assert the result explicitly. Compare the result to the behavior described in the lesson: ${doc.watch}`}</p></details></section>
 </div>;
}
