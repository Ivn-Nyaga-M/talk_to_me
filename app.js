/**
 * TALK TO ME — app.js
 * All application logic: data, rendering, events, UI.
 * =====================================================
 */

'use strict';

/* =============================================
   SVG ICON STRINGS
   (Inline SVG used in dynamically generated HTML)
   ============================================= */
const ICONS = {
  mapPin:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  user:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  clock:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  heart:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  heartFill:`<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  comment:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  check:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
  shield:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  arrowRight:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  share:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  trash:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  newspaper:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>`,
  send:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  wifi:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  checkCircle:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  alertCircle:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  info:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
};

/* =============================================
   CONSTANTS & SEED DATA
   ============================================= */
const MAX_POSTS         = 20;
const STORAGE_KEY       = 'ttm_posts';
const LIKES_KEY         = 'ttm_session_likes';
const CONFIRMS_KEY      = 'ttm_session_confirms';
const OFFLINE_QUEUE_KEY = 'ttm_offline_queue';

const SEED_STORIES = [
  {
    id: 'seed-001',
    title: 'Flooding Cuts Off Kisumu-Kakamega Highway for Third Day',
    description: 'Heavy rains have caused severe flooding along the Kisumu-Kakamega highway, leaving hundreds of travelers stranded. The floods began on Monday after a torrential downpour that lasted over 12 hours. Residents of Lurambi and Shinyalu sub-counties report crop damage worth millions of shillings. Local government officials have called for emergency road repairs but say funds are inadequate.',
    region: 'Western',
    reporter: 'Akinyi Wanjiku',
    timestamp: Date.now() - 1000 * 60 * 47,
    image: null,
    likes: 24,
    confirmations: 7,
    comments: [
      { author: 'Otieno M.', text: 'I was stuck there yesterday for 4 hours. The situation is bad.' },
      { author: 'Nafula K.', text: 'My sister lives near there. Please government, act fast!' }
    ]
  },
  {
    id: 'seed-002',
    title: 'Nakuru County Launches Solar Irrigation Project for Smallholder Farmers',
    description: 'Nakuru County has launched an ambitious solar-powered irrigation pilot programme benefiting over 200 smallholder farmers in Subukia ward. The project, funded through a climate resilience grant, provides underground water pumping systems powered entirely by photovoltaic panels. Farmers who previously depended on unreliable rainfall say the project has transformed their yields. Tomato and potato production has reportedly tripled in the first season.',
    region: 'Rift Valley',
    reporter: 'Chelimo Rono',
    timestamp: Date.now() - 1000 * 60 * 60 * 3,
    image: null,
    likes: 41,
    confirmations: 6,
    comments: [
      { author: 'Kibet S.', text: 'Finally some good news from Nakuru! This is exactly what we need.' }
    ]
  },
  {
    id: 'seed-003',
    title: 'Mombasa Fishermen Report Drastic Decline in Daily Catch',
    description: 'Traditional fishermen operating off Likoni Creek in Mombasa have raised alarm over a significant decline in their daily catch, which they say has dropped by nearly 60% compared to last year. Elders in the fishing community blame illegal trawling by commercial vessels operating close to the protected coastal zone. The Kenya Maritime Authority says it is investigating. Families dependent on fishing are being pushed into poverty.',
    region: 'Coast',
    reporter: 'Citizen Journalist',
    timestamp: Date.now() - 1000 * 60 * 60 * 9,
    image: null,
    likes: 19,
    confirmations: 3,
    comments: []
  },
  {
    id: 'seed-004',
    title: 'Nairobi Eastlands Youth Build Free Computer Lab from Recycled Parts',
    description: 'A group of young engineers and entrepreneurs from Mathare have constructed a fully functional computer lab using recycled and donated hardware. The lab, named "Barabara Tech Hub," now serves over 80 students weekly. Operating without any government funding, the initiative relies on volunteer instructors and community donations. The founders say their next goal is connecting the hub to fibre internet through partnership with a local ISP.',
    region: 'Nairobi',
    reporter: 'Kevin Omondi',
    timestamp: Date.now() - 1000 * 60 * 60 * 26,
    image: null,
    likes: 89,
    confirmations: 12,
    comments: [
      { author: 'Amina H.', text: 'This is the most inspiring thing I have read this week!' },
      { author: 'Muthoni W.', text: 'I want to volunteer. How do I reach them?' }
    ]
  },
  {
    id: 'seed-005',
    title: 'Turkana Communities Demand Action as Water Kiosks Run Dry',
    description: 'Residents of Lodwar town in Turkana County are experiencing an acute water crisis after the three main municipal water kiosks serving the residential areas of Kainuk and Kalokol ran dry. The shortage, entering its third week, is forcing women and children to walk up to 8 kilometres daily to fetch water from unprotected boreholes. Community leaders have called for an emergency declaration and direct intervention from WASREB.',
    region: 'Other',
    reporter: 'Epem Nakiru',
    timestamp: Date.now() - 1000 * 60 * 60 * 5,
    image: null,
    likes: 56,
    confirmations: 4,
    comments: [
      { author: 'Dr. Lokwawi', text: 'The health risk is severe. Waterborne diseases will spike soon.' }
    ]
  }
];

/* =============================================
   APPLICATION STATE
   ============================================= */
let allPosts       = [];
let currentFilter  = 'all';
let activeTrend    = null;
let modViewActive  = false;
let currentModalId = null;
let pendingImageBase64 = null;

// Session-based tracking (resets on tab close)
let sessionLikes    = JSON.parse(sessionStorage.getItem(LIKES_KEY)    || '[]');
let sessionConfirms = JSON.parse(sessionStorage.getItem(CONFIRMS_KEY) || '[]');

/* =============================================
   STORAGE HELPERS
   ============================================= */
function loadPosts() {
  const stored = localStorage.getItem(STORAGE_KEY);
  allPosts = stored ? JSON.parse(stored) : SEED_STORIES;
  if (!stored) savePosts();
}

function savePosts() {
  // Trim to max posts (keep newest)
  if (allPosts.length > MAX_POSTS) {
    allPosts = allPosts.slice(allPosts.length - MAX_POSTS);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allPosts));
}

function getPostById(id) {
  return allPosts.find(p => p.id === id) || null;
}

function generateId() {
  return 'post-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
}

/* =============================================
   RELATIVE TIMESTAMP
   ============================================= */
function relativeTime(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1)  return 'Just now';
  if (mins < 60) return `${mins} min${mins > 1 ? 's' : ''} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)  return `${hrs} hour${hrs > 1 ? 's' : ''} ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return 'Yesterday';
  if (days < 7)  return `${days} days ago`;
  return new Date(ts).toLocaleDateString('en-KE');
}

/* =============================================
   HTML ESCAPING
   ============================================= */
function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* =============================================
   FEED RENDERING
   ============================================= */
function getFilteredPosts() {
  let posts = [...allPosts].reverse();
  if (currentFilter !== 'all') {
    posts = posts.filter(p => p.region === currentFilter);
  }
  if (activeTrend) {
    const term = activeTrend.toLowerCase();
    posts = posts.filter(p =>
      p.title.toLowerCase().includes(term) ||
      p.region.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term)
    );
  }
  return posts;
}

function renderFeed() {
  const grid  = document.getElementById('news-grid');
  const posts = getFilteredPosts();

  document.getElementById('feed-count').textContent =
    `${posts.length} stor${posts.length !== 1 ? 'ies' : 'y'}`;
  document.getElementById('stat-stories').textContent = allPosts.length;

  if (posts.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">${ICONS.newspaper}</div>
        <div class="empty-state-text">No stories from this region yet.</div>
        <div class="empty-state-sub">Be the first to report! Use the form below.</div>
      </div>`;
    return;
  }

  grid.innerHTML = posts.map((p, i) => buildCard(p, i)).join('');
  attachCardListeners();
}

function buildCard(p, i) {
  const isVerified  = p.confirmations >= 5;
  const isLiked     = sessionLikes.includes(p.id);
  const isConfirmed = sessionConfirms.includes(p.id);
  const desc        = p.description.length > 100
    ? p.description.slice(0, 100) + '…'
    : p.description;
  const recentComments = (p.comments || []).slice(-2);

  const imgHtml = p.image
    ? `<img class="card-image" src="${p.image}" alt="Story photo" loading="lazy">`
    : `<div class="card-img-placeholder">${ICONS.newspaper}</div>`;

  const commentsHtml = recentComments.length > 0
    ? `<div class="card-comments-preview">
        ${recentComments.map(c =>
          `<div class="comment-preview-item">
            <strong>${esc(c.author)}:</strong> ${esc(c.text)}
          </div>`
        ).join('')}
      </div>`
    : '';

  return `
    <article class="news-card" data-id="${p.id}" style="animation-delay:${i * 0.07}s">
      <div class="card-image-wrap">
        ${imgHtml}
        <div class="card-region-tag">
          ${ICONS.mapPin} ${esc(p.region)}
        </div>
        ${isVerified
          ? `<div class="verified-badge">${ICONS.shield} Verified</div>`
          : ''}
      </div>

      <div class="card-body">
        <div class="card-meta">
          <span class="card-reporter">${ICONS.user} ${esc(p.reporter)}</span>
          <span class="card-time">${ICONS.clock} ${relativeTime(p.timestamp)}</span>
        </div>

        <h3 class="card-title">${esc(p.title)}</h3>
        <p  class="card-desc">${esc(desc)}</p>

        ${commentsHtml}

        <div class="card-actions">
          <button class="action-btn like-btn ${isLiked ? 'liked' : ''}" data-id="${p.id}" title="Like">
            ${isLiked ? ICONS.heartFill : ICONS.heart} ${p.likes}
          </button>

          <button class="action-btn comment-btn" data-id="${p.id}" title="Comments">
            ${ICONS.comment} ${(p.comments || []).length}
          </button>

          <button class="action-btn confirm-btn ${isConfirmed ? 'confirmed' : ''}" data-id="${p.id}" title="Confirm this report">
            ${ICONS.check} ${p.confirmations}
          </button>

          <button class="read-btn" data-id="${p.id}">
            Read ${ICONS.arrowRight}
          </button>

          <button class="share-btn" data-id="${p.id}" title="Share story">
            ${ICONS.share}
          </button>

          <button class="delete-btn" data-id="${p.id}" title="Delete (mod only)">
            ${ICONS.trash} Delete
          </button>
        </div>
      </div>
    </article>`;
}

/* =============================================
   CARD EVENT LISTENERS
   ============================================= */
function attachCardListeners() {
  document.querySelectorAll('.like-btn').forEach(b =>
    b.addEventListener('click', handleLike));

  document.querySelectorAll('.confirm-btn').forEach(b =>
    b.addEventListener('click', handleConfirm));

  document.querySelectorAll('.read-btn, .comment-btn').forEach(b =>
    b.addEventListener('click', e => openStoryModal(e.currentTarget.dataset.id)));

  document.querySelectorAll('.share-btn').forEach(b =>
    b.addEventListener('click', handleShare));

  document.querySelectorAll('.delete-btn').forEach(b =>
    b.addEventListener('click', handleDelete));
}

/* =============================================
   LIKE
   ============================================= */
function handleLike(e) {
  const id   = e.currentTarget.dataset.id;
  const post = getPostById(id);
  if (!post) return;

  if (sessionLikes.includes(id)) {
    showToast('You already liked this story.', 'info');
    return;
  }

  post.likes++;
  sessionLikes.push(id);
  sessionStorage.setItem(LIKES_KEY, JSON.stringify(sessionLikes));
  savePosts();
  playClick();
  renderFeed();
  showToast('Liked!', 'success');
}

/* =============================================
   CONFIRM
   ============================================= */
function handleConfirm(e) {
  const id   = e.currentTarget.dataset.id;
  const post = getPostById(id);
  if (!post) return;

  if (sessionConfirms.includes(id)) {
    showToast('You already confirmed this report.', 'info');
    return;
  }

  post.confirmations++;
  sessionConfirms.push(id);
  sessionStorage.setItem(CONFIRMS_KEY, JSON.stringify(sessionConfirms));
  savePosts();
  renderFeed();

  if (post.confirmations >= 5) {
    showToast('This story is now Community Verified!', 'success');
  } else {
    showToast(`Confirmation recorded. ${5 - post.confirmations} more needed for badge.`, 'success');
  }
}

/* =============================================
   SHARE
   ============================================= */
function handleShare(e) {
  const id      = e.currentTarget.dataset.id;
  const fakeUrl = `talktome.ke/story/${id}`;
  navigator.clipboard.writeText(fakeUrl).catch(() => {});
  showToast('Link copied to clipboard!', 'success');
}

/* =============================================
   DELETE (mod view)
   ============================================= */
function handleDelete(e) {
  const id = e.currentTarget.dataset.id;
  if (!confirm('Remove this story from the feed?')) return;
  allPosts = allPosts.filter(p => p.id !== id);
  savePosts();
  renderFeed();
  renderTrending();
  updateBreaking();
  showToast('Story removed.', 'info');
}

/* =============================================
   STORY MODAL
   ============================================= */
function openStoryModal(id) {
  const post = getPostById(id);
  if (!post) return;
  currentModalId = id;

  document.getElementById('modal-title').textContent = post.title;

  const imgEl = document.getElementById('modal-image');
  if (post.image) { imgEl.src = post.image; imgEl.style.display = 'block'; }
  else             { imgEl.style.display = 'none'; }

  const isVerified = post.confirmations >= 5;
  document.getElementById('modal-meta').innerHTML = `
    <span class="modal-meta-item">${ICONS.mapPin} ${esc(post.region)}</span>
    <span class="modal-meta-item">${ICONS.user}   ${esc(post.reporter)}</span>
    <span class="modal-meta-item">${ICONS.clock}  ${new Date(post.timestamp).toLocaleString('en-KE')}</span>
    ${isVerified
      ? `<span class="modal-meta-item" style="color:var(--green-bright);">${ICONS.shield} Community Verified</span>`
      : ''}`;

  document.getElementById('modal-desc').textContent = post.description;
  buildModalActions(post);
  renderModalComments(post);

  document.getElementById('story-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function buildModalActions(post) {
  const id          = post.id;
  const isLiked     = sessionLikes.includes(id);
  const isConfirmed = sessionConfirms.includes(id);

  document.getElementById('modal-actions').innerHTML = `
    <button class="action-btn like-btn ${isLiked ? 'liked' : ''}" data-id="${id}">
      ${isLiked ? ICONS.heartFill : ICONS.heart} ${post.likes} Likes
    </button>
    <button class="action-btn confirm-btn ${isConfirmed ? 'confirmed' : ''}" data-id="${id}">
      ${ICONS.check} ${post.confirmations} Confirmations
    </button>
    <button class="action-btn share-btn" data-id="${id}">
      ${ICONS.share} Share
    </button>`;

  document.querySelector('#modal-actions .like-btn')
    .addEventListener('click', e => { handleLike(e); buildModalActions(getPostById(id)); });
  document.querySelector('#modal-actions .confirm-btn')
    .addEventListener('click', e => { handleConfirm(e); buildModalActions(getPostById(id)); });
  document.querySelector('#modal-actions .share-btn')
    .addEventListener('click', handleShare);
}

function closeStoryModal() {
  document.getElementById('story-modal').classList.remove('open');
  document.body.style.overflow = '';
  currentModalId = null;
}

/* =============================================
   COMMENTS (modal)
   ============================================= */
function renderModalComments(post) {
  const comments = post.comments || [];

  const commentItems = comments.map(c => `
    <div class="comment-item">
      <div class="comment-author">${esc(c.author)}</div>
      <div class="comment-text">${esc(c.text)}</div>
    </div>`).join('');

  document.getElementById('modal-comments').innerHTML = `
    <div class="comments-title">
      ${ICONS.comment} Comments (${comments.length})
    </div>
    ${commentItems}
    <div class="comment-form">
      <input  type="text" id="comment-name" placeholder="Your name (optional)">
      <textarea id="comment-text" placeholder="Add your comment…"></textarea>
      <button class="comment-submit" id="comment-submit-btn">
        ${ICONS.send} Post Comment
      </button>
    </div>`;

  document.getElementById('comment-submit-btn').addEventListener('click', () => {
    const name = document.getElementById('comment-name').value.trim() || 'Anonymous';
    const text = document.getElementById('comment-text').value.trim();
    if (!text) { showToast('Please write a comment first.', 'error'); return; }

    const p = getPostById(post.id);
    if (!p.comments) p.comments = [];
    p.comments.push({ author: name, text });
    savePosts();
    renderFeed();
    renderModalComments(p);
    showToast('Comment posted!', 'success');
  });
}

/* =============================================
   INFO MODAL
   ============================================= */
function openInfoModal()  {
  document.getElementById('info-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeInfoModal() {
  document.getElementById('info-modal').classList.remove('open');
  document.body.style.overflow = '';
}

/* =============================================
   FORM SUBMISSION
   ============================================= */
document.getElementById('input-image').addEventListener('change', function () {
  const file = this.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    pendingImageBase64 = e.target.result;
    const preview = document.getElementById('image-preview');
    preview.src = pendingImageBase64;
    preview.style.display = 'block';
  };
  reader.readAsDataURL(file);
});

document.getElementById('submit-btn').addEventListener('click', handleSubmit);

function handleSubmit() {
  const title  = document.getElementById('input-title').value.trim();
  const desc   = document.getElementById('input-desc').value.trim();
  const name   = document.getElementById('input-name').value.trim() || 'Citizen Journalist';
  const region = document.getElementById('input-region').value;

  let valid = true;

  function setErr(id, msg) {
    document.getElementById(id).textContent = msg;
    if (msg) valid = false;
  }

  setErr('err-title',  title.length  < 5  ? 'Title must be at least 5 characters.'  : '');
  setErr('err-desc',   desc.length   < 20 ? 'Story must be at least 20 characters.' : '');
  setErr('err-region', !region            ? 'Please select a region.'               : '');

  if (!valid) return;

  const newPost = {
    id: generateId(),
    title, description: desc, reporter: name, region,
    image: pendingImageBase64,
    timestamp: Date.now(),
    likes: 0, confirmations: 0, comments: []
  };

  // Offline queue
  if (!navigator.onLine) {
    const queue = JSON.parse(localStorage.getItem(OFFLINE_QUEUE_KEY) || '[]');
    queue.push(newPost);
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
    showToast('Saved offline. Will publish when reconnected.', 'info');
    resetForm();
    return;
  }

  allPosts.push(newPost);
  savePosts();
  resetForm();
  renderFeed();
  renderTrending();
  updateBreaking();
  showToast('Story submitted! Awaiting community verification.', 'success');
  document.getElementById('feed-section').scrollIntoView({ behavior: 'smooth' });
}

function resetForm() {
  document.getElementById('input-title').value  = '';
  document.getElementById('input-desc').value   = '';
  document.getElementById('input-name').value   = '';
  document.getElementById('input-region').value = '';
  const preview = document.getElementById('image-preview');
  preview.style.display = 'none';
  preview.src = '';
  document.getElementById('input-image').value  = '';
  pendingImageBase64 = null;
  ['err-title', 'err-desc', 'err-region'].forEach(id =>
    document.getElementById(id).textContent = '');
}

/* =============================================
   REGION FILTERS
   ============================================= */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentFilter = this.dataset.region;
    activeTrend   = null;
    document.querySelectorAll('.trend-chip').forEach(c => c.classList.remove('active'));
    renderFeed();
  });
});

/* =============================================
   TRENDING TOPICS
   ============================================= */
function renderTrending() {
  const recent    = [...allPosts].reverse().slice(0, 10);
  const words     = {};
  const regions   = {};
  const stopWords = new Set([
    'the','a','an','and','or','but','in','on','at','to','for','of',
    'with','by','from','is','was','are','were','has','have','had',
    'be','been','that','this','it','its','as','will','not','we',
    'he','she','they','our','us','after','over','into','its','its'
  ]);

  recent.forEach(p => {
    regions[p.region] = (regions[p.region] || 0) + 1;
    p.title.toLowerCase().split(/\s+/).forEach(w => {
      const clean = w.replace(/[^a-z]/g, '');
      if (clean.length > 4 && !stopWords.has(clean)) {
        words[clean] = (words[clean] || 0) + 1;
      }
    });
  });

  const topWords = Object.entries(words)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([w, c]) => ({ label: w.charAt(0).toUpperCase() + w.slice(1), count: c }));

  Object.entries(regions)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .forEach(([r, c]) => {
      if (!topWords.find(t => t.label === r)) topWords.push({ label: r, count: c });
    });

  const container = document.getElementById('trending-chips');
  container.innerHTML = topWords.slice(0, 5).map(t => `
    <button class="trend-chip ${activeTrend === t.label ? 'active' : ''}" data-term="${t.label}">
      ${esc(t.label)}
      <span class="chip-num">${t.count}</span>
    </button>`).join('');

  container.querySelectorAll('.trend-chip').forEach(chip => {
    chip.addEventListener('click', function () {
      const term = this.dataset.term;
      if (activeTrend === term) {
        activeTrend = null;
        document.querySelectorAll('.trend-chip').forEach(c => c.classList.remove('active'));
      } else {
        activeTrend   = term;
        currentFilter = 'all';
        document.querySelectorAll('.trend-chip').forEach(c => c.classList.remove('active'));
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('.filter-btn[data-region="all"]').classList.add('active');
        this.classList.add('active');
      }
      renderFeed();
    });
  });
}

/* =============================================
   BREAKING NEWS TICKER
   ============================================= */
function updateBreaking() {
  if (allPosts.length === 0) return;
  const latest = [...allPosts].reverse()[0];
  const el     = document.getElementById('breaking-text');
  el.textContent = `Latest from ${latest.region}: "${latest.title}" — Reported by ${latest.reporter} · ${relativeTime(latest.timestamp)}`;
  // Restart CSS animation
  el.style.animation = 'none';
  void el.offsetHeight; // force reflow
  el.style.animation  = '';
}

/* =============================================
   TOAST NOTIFICATIONS
   ============================================= */
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast     = document.createElement('div');
  toast.className = `toast ${type}`;

  const iconMap = { success: ICONS.checkCircle, error: ICONS.alertCircle, info: ICONS.info };
  toast.innerHTML = `${iconMap[type] || ICONS.info} <span>${esc(msg)}</span>`;

  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* =============================================
   CUSTOM CURSOR (desktop only)
   ============================================= */
const cursorGlow = document.getElementById('cursor-glow');
const cursorDot  = document.getElementById('cursor-dot');
let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

(function animateCursor() {
  glowX += (mouseX - glowX) * 0.12;
  glowY += (mouseY - glowY) * 0.12;
  cursorGlow.style.left = glowX + 'px';
  cursorGlow.style.top  = glowY + 'px';
  requestAnimationFrame(animateCursor);
})();

document.addEventListener('mousedown', () => {
  cursorGlow.style.width      = '50px';
  cursorGlow.style.height     = '50px';
  cursorGlow.style.background = 'radial-gradient(circle, rgba(0,102,0,0.5) 0%, transparent 70%)';
});
document.addEventListener('mouseup', () => {
  cursorGlow.style.width      = '28px';
  cursorGlow.style.height     = '28px';
  cursorGlow.style.background = 'radial-gradient(circle, rgba(187,0,0,0.6) 0%, transparent 70%)';
});

/* =============================================
   SCROLL PROGRESS BAR
   ============================================= */
window.addEventListener('scroll', () => {
  const scrollTop  = document.documentElement.scrollTop;
  const docHeight  = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  document.getElementById('scroll-progress').style.width = pct + '%';
});

/* =============================================
   SCROLL REVEAL (Intersection Observer)
   ============================================= */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.step-card, .media-card').forEach(el => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

/* =============================================
   WEB AUDIO — subtle click feedback
   ============================================= */
function playClick() {
  try {
    const ctx  = new (window.AudioContext || window.webkitAudioContext)();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) { /* audio not available */ }
}

/* =============================================
   KEYBOARD SHORTCUTS
   ============================================= */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeStoryModal();
    closeInfoModal();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
    e.preventDefault();
    document.getElementById('submit-section').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('input-title').focus(), 500);
  }
  if (e.shiftKey && e.key === 'M') {
    modViewActive = !modViewActive;
    document.body.classList.toggle('mod-view', modViewActive);
    showToast(
      modViewActive ? 'Mod View activated. Delete buttons now visible.' : 'Mod View deactivated.',
      'info'
    );
  }
});

/* =============================================
   MODAL EVENT BINDINGS
   ============================================= */
document.getElementById('modal-close')
  .addEventListener('click', closeStoryModal);
document.getElementById('story-modal')
  .addEventListener('click', e => { if (e.target === e.currentTarget) closeStoryModal(); });

document.getElementById('info-modal-close')
  .addEventListener('click', closeInfoModal);
document.getElementById('info-modal')
  .addEventListener('click', e => { if (e.target === e.currentTarget) closeInfoModal(); });

document.getElementById('info-btn')
  .addEventListener('click', openInfoModal);

/* =============================================
   HAMBURGER NAV TOGGLE
   ============================================= */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('open');
});

/* =============================================
   ONLINE / OFFLINE HANDLING
   ============================================= */
const offlineBanner = document.getElementById('offline-banner');
const offlineText   = document.getElementById('offline-text');

window.addEventListener('offline', () => {
  offlineText.textContent = "You're offline. Stories will sync when connection returns.";
  offlineBanner.style.borderColor = 'rgba(187,0,0,0.4)';
  offlineBanner.classList.add('visible');
});

window.addEventListener('online', () => {
  offlineText.textContent = 'Back online! Latest updates loaded.';
  offlineBanner.style.borderColor = 'rgba(0,102,0,0.4)';
  offlineBanner.classList.add('visible');

  // Flush offline queue
  const queue = JSON.parse(localStorage.getItem(OFFLINE_QUEUE_KEY) || '[]');
  if (queue.length > 0) {
    queue.forEach(p => allPosts.push(p));
    savePosts();
    localStorage.removeItem(OFFLINE_QUEUE_KEY);
    renderFeed();
    renderTrending();
    updateBreaking();
    showToast(`${queue.length} offline stor${queue.length > 1 ? 'ies' : 'y'} published!`, 'success');
  }

  setTimeout(() => offlineBanner.classList.remove('visible'), 4000);
});

/* =============================================
   ANIMATED STAT COUNTER
   ============================================= */
function animateCounter(el, target) {
  let current = 0;
  const step  = Math.ceil(target / 30);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 40);
}

/* =============================================
   INITIALISE
   ============================================= */
function init() {
  loadPosts();

  // Small simulated delay to show skeleton loaders
  setTimeout(() => {
    renderFeed();
    renderTrending();
    updateBreaking();
    animateCounter(document.getElementById('stat-stories'), allPosts.length);
  }, 400);
}

init();
