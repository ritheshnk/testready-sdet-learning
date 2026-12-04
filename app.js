const $ = (selector, root = document) => root.querySelector(selector);
const grid = $('#company-grid');
let activeFilter = 'All';
let searchText = '';
let showAllTopics = false;
let accessToken = localStorage.getItem('interviewly_access');
let accessUnlocked = false;
let libraryData = null;
let testingTopics = [];
let activeBlogCategory = 'All';
let blogSearch = '';
let allBlogs = [];
let showAllBlogs = false;
const topicIcons = ['✓', '⌘', '↔', '◴', '▣', '⛨', '⇄', '✦'];
const topicColors = ['#e8f4d8','#eeeaff','#e5f2f4','#fff0df','#e5edff','#f9e8ed','#e7f1e6','#f0e9fb'];

function renderCompanies() {
  const matched = testingTopics.filter(topic => (activeFilter === 'All' || topic.category === activeFilter) && (!searchText || `${topic.title} ${topic.description} ${topic.category}`.toLowerCase().includes(searchText)));
  const list = matched.slice(0, showAllTopics ? matched.length : 8);
  grid.innerHTML = list.length ? list.map((topic, i) => `<article class="company-card topic-card ${accessUnlocked ? '' : 'locked'}" data-topic="${topic.id}"><div class="company-card-top"><span class="company-logo" style="background:${topicColors[i%8]};color:#657f24">${topicIcons[i%8]}</span><div><div class="company-name">${topic.title}</div><div class="company-sector">${topic.questionCount} interview questions</div></div><span class="company-arrow">↗</span></div><p>${topic.description}</p><div class="company-tags"><span class="company-tag">Testing interview prep</span></div></article>`).join('') : '<div class="empty-state">No topics match that search. Try another testing area.</div>';
  $('#company-count').textContent = `Showing ${list.length} of ${testingTopics.length} testing topics`;
  $('#show-all').innerHTML = showAllTopics ? 'Show featured <span>↑</span>' : 'See all testing topics <span>↗</span>';
  $('#show-all').style.display = !searchText && activeFilter === 'All' && matched.length > 8 ? '' : 'none';
}
function renderTracks() {
  $('#track-grid').innerHTML = testingTopics.map((topic, i) => `<article class="track-card ${accessUnlocked ? 'track-clickable' : ''}" ${accessUnlocked ? `data-track="${topic.id}"` : ''}><small>${topic.questionCount} Q</small><div class="track-icon">${topicIcons[i%8]}</div><h3>${topic.title}</h3><p>${topic.description}</p></article>`).join('');
}
function openQuestionSet(set, preview = false) {
  const logo = $('#modal-logo'); logo.textContent = '✓'; logo.style.background = '#eaf1d7'; logo.style.color = '#718c23';
  $('#modal-company').textContent = set.title;
  $('#modal-meta').textContent = `${set.category} · ${preview ? 'sample questions' : `${set.questions.length} questions with model answers`}`;
  $('#round-tabs').innerHTML = '';
  $('#question-list').innerHTML = set.questions.map(item => `<article class="question-card"><div class="topic">${item.topic || set.category}</div><h3>${item.q}</h3>${preview ? '' : `<p>${item.answer}</p>`}</article>`).join('') || '<div class="empty-state">Unlock the ₹99 pass to read this topic’s complete question set and model answers.</div>';
  $('.locked-banner').style.display = preview ? 'flex' : 'none';
  $('#question-modal').classList.add('open'); $('#question-modal').setAttribute('aria-hidden','false');
}
async function openTopic(topicId) {
  const teaser = testingTopics.find(topic => topic.id === topicId); if (!teaser) return;
  if (!accessUnlocked || !accessToken) {
    const response = await fetch('/api/testing-questions'); const data = await response.json();
    const set = topicId === 'testing-fundamentals' ? { ...teaser, questions: data.preview || [] } : { ...teaser, questions: [] };
    openQuestionSet(set, true); return;
  }
  const response = await fetch(`/api/testing-questions/${encodeURIComponent(topicId)}`, { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!response.ok) { toast('Could not load this question set. Please refresh and try again.'); return; }
  openQuestionSet(await response.json());
}
function closeModals() { document.querySelectorAll('.modal-backdrop.open').forEach(m => { m.classList.remove('open'); m.setAttribute('aria-hidden','true'); }); }
function toast(message) { const el = $('#toast'); el.textContent = message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 3000); }
function showAccess(message) { $('#access-message').textContent = message || 'Your pass is active in this browser.'; $('#access-modal').classList.add('open'); $('#access-modal').setAttribute('aria-hidden','false'); }
async function refreshAccess() {
  if (!accessToken) return;
  try {
    const response = await fetch('/api/verify-access', { headers: { Authorization: `Bearer ${accessToken}` } });
    const body = await response.json(); accessUnlocked = response.ok && body.valid === true;
    if (!accessUnlocked) { accessToken = null; localStorage.removeItem('interviewly_access'); }
    if (accessUnlocked) await fetchLibrary();
    renderCompanies(); renderTracks();
  } catch { /* Keep the saved pass for temporary network issues; protected content still requires server verification. */ }
}
async function fetchLibrary() {
  if (!accessToken) return;
  const response = await fetch('/api/library', { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!response.ok) throw new Error('Could not load your question library. Please refresh and try again.');
  libraryData = await response.json();
}
async function beginCheckout() {
  if (accessUnlocked) { showAccess('Your pass is active in this browser.'); return; }
  const button = document.activeElement;
  if (button?.dataset?.buy !== undefined) { button.disabled = true; button.dataset.originalText = button.innerHTML; button.textContent = 'Connecting to checkout…'; }
  try {
    const response = await fetch('/api/create-order', { method:'POST', headers:{'Content-Type':'application/json'}, body:'{}' }); const body = await response.json();
    if (!response.ok) throw new Error(body.error || 'Checkout is not configured yet.');
    const RazorpayConstructor = await loadRazorpay();
    const checkout = new RazorpayConstructor({ key:body.keyId, amount:body.amount, currency:'INR', name:'TestReady', description:'All-access software testing interview pass', order_id:body.orderId, theme:{color:'#202522'}, handler:async result => {
      try {
        const verifiedResponse = await fetch('/api/verify-payment', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(result) }); const verified = await verifiedResponse.json();
        if (!verifiedResponse.ok || !verified.token) throw new Error(verified.error || 'Payment verification failed.');
        accessToken = verified.token; accessUnlocked = true; localStorage.setItem('interviewly_access',accessToken); await fetchLibrary(); testingTopics=libraryData.testingQuestionSets.map(({id,title,category,description,questions})=>({id,title,category,description,questionCount:questions.length})); renderCompanies(); renderTracks(); showAccess('Payment confirmed. Your testing question bank is now unlocked in this browser.');
      } catch (error) { toast(error.message); }
    }});
    checkout.on('payment.failed', response => toast(response.error?.description || 'Payment did not go through. Please try again.')); checkout.open();
  } catch (error) { toast(error.message); }
  finally { if (button?.dataset?.originalText) { button.disabled=false; button.innerHTML=button.dataset.originalText; delete button.dataset.originalText; } }
}
function loadRazorpay() { return new Promise((resolve,reject) => { if (window.Razorpay) return resolve(window.Razorpay); const script=document.createElement('script'); script.src='https://checkout.razorpay.com/v1/checkout.js'; script.onload=()=>resolve(window.Razorpay); script.onerror=()=>reject(new Error('Could not load Razorpay checkout.')); document.head.appendChild(script); }); }

function renderBlogs() {
  const matched = allBlogs.filter(post => (activeBlogCategory === 'All' || post.category === activeBlogCategory) && (!blogSearch || `${post.title} ${post.summary} ${post.category} ${(post.tags||[]).join(' ')}`.toLowerCase().includes(blogSearch)));
  const shown = matched.slice(0, showAllBlogs ? matched.length : 6);
  $('#blog-grid').innerHTML = shown.length ? shown.map((post,i) => `<article class="blog-card ${post.featured ? 'blog-featured' : ''}" data-slug="${escapeHtml(post.slug)}"><div class="blog-card-art art-${i%5}"><span>${['</>','✦','◷','{ }','↗'][i%5]}</span><small>${escapeHtml(post.category)}</small></div><div class="blog-card-copy"><div class="blog-meta">${post.localPreview?'<span class="local-preview-label">Your local preview</span>':'<span>'+escapeHtml(formatDate(post.publishedAt||''))+'</span><i></i><span>'+escapeHtml(post.readTime||'5 min read')+'</span>'}</div><h3>${escapeHtml(post.title)}</h3><p>${escapeHtml(post.summary)}</p><div class="blog-card-foot"><span>${(post.tags||[]).slice(0,2).map(tag=>`#${escapeHtml(tag)}`).join('  ')}</span><b>↗</b></div></div></article>`).join('') : '<div class="empty-state">No articles in this category yet. Check back for new testing fieldnotes.</div>';
  $('#blog-status').textContent = `${matched.length} articles · ${allBlogs.some(post => post.aiAssisted) ? 'AI-assisted drafts are source-linked and reviewed before publishing' : 'Editorial learning notes'}`;
  $('#load-blogs').style.display = matched.length > 6 ? '' : 'none'; $('#load-blogs').innerHTML = showAllBlogs ? 'Show fewer <span>↑</span>' : 'Load more articles <span>↓</span>';
}
function formatDate(date) { const parsed = new Date(date); return Number.isNaN(parsed.getTime()) ? date : new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric'}).format(parsed); }
function escapeHtml(value) { return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
async function loadBlogs() {
  try { const response=await fetch('/api/blogs'); const data=await response.json(); const remote=data.articles||data.items||[];let local=[];try{local=JSON.parse(localStorage.getItem('testready-community-blog-previews')||'[]');}catch{}const slugs=new Set(remote.map(post=>post.slug));allBlogs=[...remote,...local.filter(post=>!slugs.has(post.slug))]; $('#daily-status').textContent=data.dailyGenerationConfigured ? 'Daily sourced drafts are configured; editorial approval is still required.' : data.aiConfigured ? 'AI is available. Add verified RSS sources and a scheduled job for daily drafts.' : 'Add an AI provider key, verified RSS sources, and a daily scheduler to enable fresh drafts.'; renderBlogs(); }
  catch { $('#blog-grid').innerHTML='<div class="empty-state">Articles could not be loaded. Please refresh the page.</div>'; }
}
function parseCommunityBlog(text) {
  const sections=[];let current={heading:'Overview',paragraphs:[]};
  for(const line of text.split(/\r?\n/)){const value=line.trim();if(!value)continue;if(value.startsWith('## ')){if(current.paragraphs.length)sections.push(current);current={heading:value.slice(3).trim(),paragraphs:[]};}else current.paragraphs.push(value);}
  if(current.paragraphs.length)sections.push(current);return sections;
}
async function submitCommunityBlog(event) {
  event.preventDefault();const button=$('#submit-community-blog');button.disabled=true;button.textContent='Submitting…';
  const title=$('#community-blog-title').value.trim();const slug=$('#community-blog-slug').value.trim().toLowerCase();const category=$('#community-blog-category').value;const summary=$('#community-blog-summary').value.trim();const content=parseCommunityBlog($('#community-blog-body').value);
  if(allBlogs.some(post=>post.slug===slug)){toast('That blog URL is already in use. Choose another one.');button.disabled=false;button.innerHTML='Submit blog <span>↗</span>';return;}
  if(!content.length){toast('Add at least one article section.');button.disabled=false;button.innerHTML='Submit blog <span>↗</span>';return;}
  const words=[title,summary,...content.flatMap(section=>[section.heading,...section.paragraphs])].join(' ').split(/\s+/).length;
  const preview={id:`local-${Date.now()}`,slug,title,category,summary,content,tags:[category.toLowerCase()],readTime:`${Math.max(1,Math.ceil(words/220))} min read`,publishedAt:'',status:'draft',localPreview:true};
  try {
    const response=await fetch('/api/blogs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(preview)});const data=await response.json().catch(()=>({}));const jsonResponse=(response.headers.get('content-type')||'').includes('application/json');
    if(response.ok){closeModals();$('#blog-submit-form').reset();$('#community-blog-slug').dataset.edited='';toast(data.message||'Your blog was submitted for review.');await loadBlogs();return;}
    if(jsonResponse&&response.status!==404&&response.status!==405&&response.status!==503)throw new Error(data.error||'Could not submit this blog.');
  } catch(error) { if(error instanceof Error&&error.message!=='Failed to fetch'&&!/JSON|Unexpected|Unexpected end/i.test(error.message)){toast(error.message);button.disabled=false;button.innerHTML='Submit blog <span>↗</span>';return;} }
  try{const saved=JSON.parse(localStorage.getItem('testready-community-blog-previews')||'[]');localStorage.setItem('testready-community-blog-previews',JSON.stringify([preview,...saved].slice(0,30)));allBlogs=[preview,...allBlogs];closeModals();$('#blog-submit-form').reset();$('#community-blog-slug').dataset.edited='';renderBlogs();toast('Added as a local preview. Connect the shared publishing database to submit it for everyone.');}
  catch{toast('Could not save this preview. Check available browser storage and try again.');}
  finally{button.disabled=false;button.innerHTML='Submit blog <span>↗</span>';}
}
function openArticle(slug) {
  const post=allBlogs.find(item=>item.slug===slug); if(!post) return;
  $('#modal-company').textContent=post.title; $('#modal-logo').textContent='✦'; $('#modal-logo').style.background='#eaf1d7'; $('#modal-logo').style.color='#718c23';
  $('#modal-meta').textContent=`${post.category} · ${post.localPreview?'Saved on this device':formatDate(post.publishedAt||'')} · ${post.readTime||'5 min read'}`; $('#round-tabs').innerHTML='';
  $('#question-list').innerHTML=(post.content||[]).map(section=>`<article class="question-card"><div class="topic">${escapeHtml(section.heading)}</div>${(section.paragraphs||[]).map(paragraph=>`<p>${escapeHtml(paragraph)}</p>`).join('')}</article>`).join('') + (post.localPreview?'<article class="editorial-review"><b>Local preview only</b><p>Connect the shared Firebase publishing database to submit this article for public review.</p></article>':((post.sources||[]).length ? `<article class="question-card"><div class="topic">SOURCES</div>${post.sources.map((source,index)=>`<p><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">[Source ${index+1}] ${escapeHtml(source.title)}</a> · ${escapeHtml(source.publishedAt||'')}</p>`).join('')}</article>` : '<article class="question-card"><div class="topic">EDITORIAL NOTE</div><p>Evergreen educational guidance. Verify vendor documentation and supported versions before applying it to a project.</p></article>'));
  $('.locked-banner').style.display='none'; $('#question-modal').classList.add('open'); $('#question-modal').setAttribute('aria-hidden','false');
}
async function generateBlogDraft() {
  const token=localStorage.getItem('testready_admin_token') || prompt('Enter the admin API token configured on your server:');
  if (!token) return;
  localStorage.setItem('testready_admin_token',token);
  const button=$('#generate-draft'); button.disabled=true; button.textContent='Researching sources and drafting…';
  try { const response=await fetch('/api/admin/blogs/generate',{method:'POST',headers:{Authorization:`Bearer ${token}`}}); const data=await response.json(); if(!response.ok) throw new Error(data.error||'Draft generation failed.'); showDraftReview(data.draft,token); }
  catch(error) { toast(error.message); }
  finally { button.disabled=false; button.innerHTML='Generate a sourced draft now <span>↗</span>'; }
}
function showDraftReview(draft,token) {
  $('#modal-company').textContent=draft.title; $('#modal-logo').textContent='AI'; $('#modal-logo').style.background='#eeeaff'; $('#modal-logo').style.color='#7661be';
  $('#modal-meta').textContent=`DRAFT · ${draft.category} · ${draft.readTime} · Review before publishing`;
  $('#question-list').innerHTML=`<div class="editorial-review"><b>Human review required</b><p>Verify the source claims, publication dates, version details, and practical guidance before publishing.</p></div>`+(draft.content||[]).map(section=>`<article class="question-card"><div class="topic">${section.heading}</div>${(section.paragraphs||[]).map(paragraph=>`<p>${paragraph}</p>`).join('')}</article>`).join('')+`<article class="question-card"><div class="topic">SOURCES TO VERIFY</div>${(draft.sources||[]).map((source,index)=>`<p><a href="${source.url}" target="_blank" rel="noopener noreferrer">[Source ${index+1}] ${source.title}</a> · ${source.publishedAt||''}</p>`).join('')}</article>`;
  $('.locked-banner').innerHTML=`<span>✎</span><div><b>Publish after review</b><small>This action makes the article public on the blog.</small></div><button class="button button-dark button-small" id="publish-draft">Publish reviewed draft</button>`; $('.locked-banner').style.display='flex';
  $('#publish-draft').addEventListener('click',async()=>{ if(!confirm('Have you checked the claims and sources? Publish this article now?')) return; const response=await fetch(`/api/admin/blogs/drafts/${encodeURIComponent(draft.id)}/publish`,{method:'POST',headers:{Authorization:`Bearer ${token}`}}); const data=await response.json(); if(!response.ok){toast(data.error||'Could not publish.');return;} closeModals(); toast('Article published.'); await loadBlogs(); });
  $('#question-modal').classList.add('open'); $('#question-modal').setAttribute('aria-hidden','false');
}

grid.addEventListener('click',event=>{const card=event.target.closest('[data-topic]');if(card)openTopic(card.dataset.topic);});
$('#filters').addEventListener('click',event=>{const chip=event.target.closest('[data-filter]');if(!chip)return;activeFilter=chip.dataset.filter;$('#filters').querySelectorAll('.filter-chip').forEach(item=>item.classList.toggle('active',item===chip));renderCompanies();});
$('#company-search').addEventListener('input',event=>{searchText=event.target.value.trim().toLowerCase();renderCompanies();});
$('#show-all').addEventListener('click',()=>{showAllTopics=!showAllTopics;renderCompanies();});
$('#track-grid').addEventListener('click',event=>{const card=event.target.closest('[data-track]');if(card)openTopic(card.dataset.track);});
$('#blog-filters').addEventListener('click',event=>{const chip=event.target.closest('[data-blog-filter]');if(!chip)return;activeBlogCategory=chip.dataset.blogFilter;$('#blog-filters').querySelectorAll('.filter-chip').forEach(item=>item.classList.toggle('active',item===chip));renderBlogs();});
$('#blog-search').addEventListener('input',event=>{blogSearch=event.target.value.trim().toLowerCase();renderBlogs();});
$('#add-blog-button').addEventListener('click',()=>{const modal=$('#blog-submit-modal');modal.classList.add('open');modal.setAttribute('aria-hidden','false');$('#community-blog-title').focus();});
$('#community-blog-title').addEventListener('input',event=>{const slug=$('#community-blog-slug');if(!slug.dataset.edited)slug.value=event.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');});
$('#community-blog-slug').addEventListener('input',event=>{event.target.dataset.edited='true';});
$('#blog-submit-form').addEventListener('submit',submitCommunityBlog);
$('#blog-grid').addEventListener('click',event=>{const card=event.target.closest('[data-slug]');if(card)openArticle(card.dataset.slug);});
$('#load-blogs').addEventListener('click',()=>{showAllBlogs=!showAllBlogs;renderBlogs();});
$('#generate-draft').addEventListener('click',generateBlogDraft);
document.querySelectorAll('[data-buy]').forEach(button=>button.addEventListener('click',beginCheckout));
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',closeModals));
document.querySelectorAll('.modal-backdrop').forEach(backdrop=>backdrop.addEventListener('click',event=>{if(event.target===backdrop)closeModals();}));
$('#start-practice').addEventListener('click',()=>{closeModals();document.querySelector('#companies').scrollIntoView({behavior:'smooth'});});
$('#nav-access').addEventListener('click',()=>accessUnlocked?showAccess('Your pass is active in this browser.'):toast('Unlock the testing question bank with a one-time ₹99 payment.'));
$('#terms-link').addEventListener('click',event=>{event.preventDefault();toast('Add your business legal details and publish a Terms & Privacy page before launch.');});
$('.mobile-menu').addEventListener('click',()=>{const nav=$('.desktop-nav');const open=nav.style.display==='flex';nav.style.display=open?'':'flex';if(!open){nav.style.position='absolute';nav.style.top='60px';nav.style.left='18px';nav.style.right='18px';nav.style.zIndex='20';nav.style.background='#fbfbf8';nav.style.padding='18px';nav.style.border='1px solid #e5e7e3';nav.style.borderRadius='10px';nav.style.flexDirection='column';nav.style.gap='17px';}});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeModals();});

async function init() {
  const response=await fetch('/api/testing-questions'); const data=await response.json(); testingTopics=data.topics||[];
  renderCompanies(); renderTracks(); await Promise.all([refreshAccess(),loadBlogs()]);
}
init().catch(()=>{grid.innerHTML='<div class="empty-state">Could not load testing topics. Refresh to try again.</div>';});
