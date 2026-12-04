import crypto from 'node:crypto';

const today = new Date().toISOString().slice(0, 10);
export const builtInArticles = [
  { id: 'quality-pyramid', slug: 'designing-a-practical-test-pyramid', title: 'A Practical Test Pyramid for Teams Shipping Every Week', category: 'Frameworks', publishedAt: today, readTime: '6 min read', summary: 'Use the test pyramid as a decision tool for feedback speed, confidence, and maintenance—not as a quota for test counts.', tags: ['test strategy', 'CI/CD', 'automation'], featured: true, status: 'published', sources: [], content: [
    { heading: 'Start with the feedback you need', paragraphs: ['A test strategy should tell a team how quickly it can learn whether a change is safe. The familiar testing pyramid is useful because it makes the cost of feedback visible: focused unit checks tend to be fast, while end-to-end UI checks exercise more of the system and usually require more setup.', 'The pyramid is a guide, not a universal percentage target. A product with complex hardware or workflows may need a different balance. Choose a layer based on the risk and the behavior you need to prove.'] },
    { heading: 'Put each check at its clearest layer', paragraphs: ['Use unit tests for isolated business rules and edge cases. Use component and service tests for integration boundaries, persistence, and API contracts. Reserve end-to-end tests for a small set of critical journeys where the real wiring matters.', 'If the same rule is tested through many slow UI scenarios, consider moving most combinations to a faster layer and keeping one representative end-to-end path. The purpose is to gain confidence while keeping failures diagnosable.'] },
    { heading: 'Measure useful signals', paragraphs: ['Track feedback time, flaky-test rate, escaped defects, and time spent diagnosing failures. Coverage can help reveal unexecuted code, but it cannot prove that assertions are meaningful. Ask whether a test fails when the behavior it protects is broken.', 'A healthy suite gives fast feedback on every change and broader confidence before release. Review it as the product changes, remove redundant checks, and keep ownership clear.'] },
    { heading: 'Interview takeaway', paragraphs: ['When asked about test pyramids, explain the trade-off you are managing, give an example of assigning a behavior to a test layer, and mention how you would monitor suite reliability. Avoid presenting a fixed ratio as a rule for every team.'] }
  ] },
  { id: 'playwright-stability', slug: 'making-browser-automation-more-reliable', title: 'Make Browser Automation More Reliable: A QA Engineer’s Checklist', category: 'Frameworks', publishedAt: today, readTime: '5 min read', summary: 'A practical checklist for selectors, waiting, isolation, traces, and flaky-test triage in modern browser automation.', tags: ['browser testing', 'Playwright', 'reliability'], featured: false, status: 'published', sources: [], content: [
    { heading: 'Prefer user-facing selectors', paragraphs: ['Use accessible roles and names when they represent the control a user interacts with. This makes tests easier to read and can expose missing labels. A dedicated test ID is appropriate when an element has no stable user-facing identity. Avoid selectors tied to incidental DOM nesting or generated class names.'] },
    { heading: 'Wait for state, not time', paragraphs: ['Fixed sleeps make a test slower when the app is fast and still unreliable when it is slow. Wait for an observable condition: a control becomes enabled, a result appears, or a loading state ends. If the framework already auto-waits for the condition, avoid layering redundant waits on top.'] },
    { heading: 'Make tests independent', paragraphs: ['Give each test its own data and clean up predictably. Do not rely on execution order or a shared mutable account. When a test fails, capture a screenshot, trace, console output, and relevant network activity while redacting credentials and personal information.'] },
    { heading: 'Treat retries as evidence', paragraphs: ['Retries can help determine whether a failure is intermittent, but a passing retry does not make a flaky test healthy. Track flaky failures, identify timing, data, environment, and product causes, and assign fixes. Quarantine should be temporary, owned, and visible.'] },
    { heading: 'Interview takeaway', paragraphs: ['Explain how you would diagnose flakiness before changing timeouts. A strong answer names the signal you would capture and the root causes you would check.'] }
  ] },
  { id: 'api-contracts', slug: 'api-contract-testing-where-it-fits', title: 'API Contract Testing: Where It Fits in a Quality Strategy', category: 'Frameworks', publishedAt: today, readTime: '6 min read', summary: 'Understand what consumer-provider contracts catch, where they fit beside integration tests, and what they cannot prove.', tags: ['API testing', 'contracts', 'microservices'], featured: false, status: 'published', sources: [], content: [
    { heading: 'Agree on the interface early', paragraphs: ['A contract describes the requests and responses a consumer expects from a provider: paths, fields, types, and relevant status behavior. Contract checks help teams detect breaking changes before the full application is deployed.'] },
    { heading: 'Keep the contract close to actual use', paragraphs: ['Consumer-driven contracts can record the interactions a consumer relies on. Provider verification checks that the service still meets those expectations. This can reduce integration surprises across independently deployed services, especially when teams coordinate versions.'] },
    { heading: 'Know the limits', paragraphs: ['A contract passing does not prove production performance, authorization correctness, or the complete user journey. Keep integration and end-to-end checks for risks the contract does not cover. Contracts should represent realistic usage, not every theoretical endpoint detail.'] },
    { heading: 'Interview takeaway', paragraphs: ['Describe contract tests as a fast compatibility signal between services. Then explain one complementary test you would keep, such as an integration test for persistence or an end-to-end test for a critical journey.'] }
  ] },
  { id: 'ai-test-design', slug: 'using-ai-for-test-design-without-losing-control', title: 'Using AI for Test Design Without Losing Test Judgment', category: 'AI in testing', publishedAt: today, readTime: '7 min read', summary: 'Use AI to expand test ideas and summarize failures while keeping privacy, review, and product risk in human hands.', tags: ['AI in testing', 'test design', 'quality engineering'], featured: true, status: 'published', sources: [], content: [
    { heading: 'Give AI a bounded task', paragraphs: ['A model can draft boundary cases from a requirement, suggest data variations, or summarize a long failure log. The output is a starting point. It may miss product constraints, invent behavior, or suggest a test that checks implementation details rather than user value.'] },
    { heading: 'Protect sensitive information', paragraphs: ['Before sending code, logs, or test data to a tool, follow your organization’s data policy. Remove secrets and personal information, and use approved environments. Review how prompts and outputs are stored and who can access them.'] },
    { heading: 'Evaluate whether generated tests help', paragraphs: ['Check whether a generated test compiles, has a meaningful assertion, and fails when the relevant behavior is deliberately broken. Compare it with a human-written baseline. A higher coverage number alone does not show that a test detects defects.'] },
    { heading: 'Interview takeaway', paragraphs: ['Explain one useful AI assistance task and one risk control. Strong QA judgment means validating suggestions, protecting data, and choosing coverage based on risk rather than treating generated content as proof.'] }
  ] },
  { id: 'performance-beyond-average', slug: 'performance-testing-beyond-average-latency', title: 'Performance Testing Beyond the Average: Read the Tail', category: 'Performance', publishedAt: today, readTime: '5 min read', summary: 'Why p95 and p99 latency, realistic workloads, and system saturation tell a better story than averages alone.', tags: ['performance', 'latency', 'load testing'], featured: false, status: 'published', sources: [], content: [
    { heading: 'Averages hide slow experiences', paragraphs: ['An average latency can look acceptable while a meaningful share of requests are very slow. Percentiles such as p95 and p99 describe the experience near the slow end of the distribution and can reveal queueing or dependency problems.'] },
    { heading: 'Model the workload', paragraphs: ['A load test is only useful if the traffic pattern resembles the product’s expected use. Define user journeys, arrival rates, think time, data shape, and peak behavior. Check that the load generator itself is not the bottleneck.'] },
    { heading: 'Connect latency to saturation', paragraphs: ['Watch throughput, errors, CPU, memory, queues, database connections, and dependency traces together. When a system approaches a constrained resource, latency may rise nonlinearly. Change one likely bottleneck at a time and measure again.'] },
    { heading: 'Interview takeaway', paragraphs: ['When asked about performance, state the workload and success criteria first. Then explain which latency percentiles and resource signals you would use to locate the bottleneck.'] }
  ] }
];

function parseSources() {
  return (process.env.BLOG_SOURCE_URLS || '').split(',').map(item => item.trim()).filter(Boolean).slice(0, 8);
}
async function collectSources() {
  const urls = parseSources();
  if (!urls.length) throw Object.assign(new Error('Set BLOG_SOURCE_URLS to reputable RSS or Atom feed URLs before generating a current-news draft.'), { status: 503 });
  const entries = [];
  for (const url of urls) {
    let parsed;
    try { parsed = new URL(url); } catch { continue; }
    if (parsed.protocol !== 'https:') continue;
    const response = await fetch(url, { signal: AbortSignal.timeout(10000), headers: { 'user-agent': 'TestReadyResearchBot/1.0 (+operator-configured feed reader)' } });
    if (!response.ok) continue;
    const xml = await response.text();
    const items = [...xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)].slice(0, 8);
    for (const item of items) {
      const block = item[2];
      const read = (tag) => block.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'))?.[1]?.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').trim() || '';
      const link = block.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?\s*>/i)?.[1] || read('link');
      const title = read('title');
      const date = read('published') || read('updated') || read('pubDate');
      const description = read('description') || read('summary') || read('content');
      if (title && link.startsWith('http')) entries.push({ title: title.slice(0, 200), url: link, date: date.slice(0, 40), description: description.slice(0, 900) });
    }
  }
  return entries.slice(0, 20);
}
export async function generateArticleDraft() {
  if (!process.env.OPENAI_API_KEY) throw Object.assign(new Error('AI drafting is not configured. Add OPENAI_API_KEY on the server.'), { status: 503 });
  const sources = await collectSources();
  if (sources.length < 2) throw Object.assign(new Error('Not enough source articles were found. Configure working RSS feeds and try again.'), { status: 503 });
  const model = process.env.OPENAI_MODEL || 'gpt-4.1-mini';
  const prompt = `Write one accurate, useful software-testing blog draft based only on the source feed items below. Pick a genuinely current testing framework release, standard update, AI-in-testing development, or QA engineering trend. Do not invent release dates, product capabilities, version numbers, benchmarks, or quotations. Cite the source URLs inline using [Source 1] markers and return a JSON object only with: title, category (one of "Frameworks", "AI in testing", "Tools & releases", "Performance"), summary (max 240 chars), tags (3-5 strings), readTime, content (array of {heading, paragraphs:string[]}), sources (array of {title,url,publishedAt}). Clearly label analysis as analysis, distinguish source facts from advice, and include a useful "What QA teams should verify" section. Aim for 600-900 words. If the feed items do not support a worthwhile article, return {"notEnoughEvidence":true,"reason":"..."}.\n\nSource feed items:\n${JSON.stringify(sources)}`;
  const response = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'content-type': 'application/json' }, signal: AbortSignal.timeout(90000), body: JSON.stringify({ model, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: 'You are a careful software testing editor. Never fabricate facts, sources, or current events.' }, { role: 'user', content: prompt }], temperature: 0.25 }) });
  if (!response.ok) throw new Error(`AI provider request failed (${response.status}). Check the server key, model access, and quota.`);
  const payload = await response.json();
  const draft = JSON.parse(payload.choices?.[0]?.message?.content || '{}');
  if (draft.notEnoughEvidence) throw Object.assign(new Error(draft.reason || 'The available sources do not support a trustworthy current article.'), { status: 422 });
  if (!draft.title || !Array.isArray(draft.content) || !Array.isArray(draft.sources) || draft.sources.length < 2) throw new Error('AI returned an incomplete draft; no article was published.');
  const slug = draft.title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 75);
  return { ...draft, id: crypto.randomUUID(), slug: `${slug}-${crypto.randomBytes(2).toString('hex')}`, publishedAt: new Date().toISOString().slice(0, 10), status: 'draft', aiAssisted: true, editorialReviewRequired: true };
}
