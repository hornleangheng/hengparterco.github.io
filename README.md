/* ===== CSS Variables ===== */
:root {
  --primary: #c0392b;
  --primary-dark: #922b21;
  --primary-light: #e74c3c;
  --secondary: #2c3e50;
  --accent: #f39c12;
  --bg: #f4f4f4;
  --white: #ffffff;
  --text: #1a1a1a;
  --text-muted: #666;
  --border: #e0e0e0;
  --card-shadow: 0 2px 12px rgba(0,0,0,0.08);
  --hover-shadow: 0 6px 24px rgba(0,0,0,0.14);
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'Source Sans 3', 'Segoe UI', sans-serif;
  --font-khmer: 'Noto Serif Khmer', serif;
  --header-height: 64px;
}

/* ===== Reset & Base ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; }

body {
  font-family: var(--font-body);
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  font-size: 15px;
}

a { text-decoration: none; color: inherit; }
img { max-width: 100%; height: auto; display: block; }
ul { list-style: none; }

/* ===== Scrollbar ===== */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: #f1f1f1; }
::-webkit-scrollbar-thumb { background: var(--primary); border-radius: 3px; }

/* ===== Header ===== */
#header {
  background: var(--white);
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.header-top {
  background: var(--secondary);
  padding: 6px 0;
  font-size: 12px;
  color: rgba(255,255,255,0.7);
}

.header-top .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-top a {
  color: rgba(255,255,255,0.7);
  margin-left: 16px;
  transition: color 0.2s;
}

.header-top a:hover { color: var(--white); }

.header-main {
  padding: 12px 0;
  border-bottom: 3px solid var(--primary);
}

.header-main .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}

.logo-icon {
  width: 44px;
  height: 44px;
  background: var(--primary);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 22px;
  font-weight: 900;
  font-family: var(--font-display);
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.logo-text span:first-child {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
  line-height: 1;
}

.logo-text span:last-child {
  font-size: 11px;
  color: var(--text-muted);
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.header-search {
  display: flex;
  align-items: center;
  background: var(--bg);
  border: 2px solid var(--border);
  border-radius: 4px;
  overflow: hidden;
  flex: 0 0 280px;
  transition: border-color 0.2s;
}

.header-search:focus-within { border-color: var(--primary); }

.header-search input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 8px 12px;
  font-size: 14px;
  outline: none;
  font-family: var(--font-body);
}

.header-search button {
  background: var(--primary);
  border: none;
  padding: 8px 14px;
  cursor: pointer;
  color: white;
  font-size: 16px;
  transition: background 0.2s;
}

.header-search button:hover { background: var(--primary-dark); }

/* ===== Navigation ===== */
#navbar {
  background: var(--secondary);
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-list {
  display: flex;
  align-items: center;
}

.nav-list a {
  display: block;
  padding: 12px 16px;
  color: rgba(255,255,255,0.85);
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.2s;
  position: relative;
}

.nav-list a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 3px;
  background: var(--primary);
  transition: width 0.2s;
}

.nav-list a:hover,
.nav-list a.active {
  color: var(--white);
  background: rgba(255,255,255,0.06);
}

.nav-list a:hover::after,
.nav-list a.active::after { width: 100%; }

.nav-admin-btn {
  padding: 8px 16px;
  background: var(--primary);
  color: white !important;
  border-radius: 4px;
  font-size: 13px !important;
  margin: 6px 0;
  transition: background 0.2s !important;
}

.nav-admin-btn:hover { background: var(--primary-dark) !important; }
.nav-admin-btn::after { display: none !important; }

.hamburger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 12px 16px;
  flex-direction: column;
  gap: 5px;
}

.hamburger span {
  display: block;
  width: 22px;
  height: 2px;
  background: white;
  transition: all 0.3s;
}

/* ===== Breaking News Ticker ===== */
.breaking-news {
  background: var(--primary);
  color: white;
  padding: 8px 0;
  overflow: hidden;
}

.breaking-news .container {
  display: flex;
  align-items: center;
  gap: 16px;
}

.breaking-label {
  background: var(--accent);
  color: #1a1a1a;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 3px 10px;
  border-radius: 2px;
  white-space: nowrap;
}

.ticker-wrap {
  flex: 1;
  overflow: hidden;
}

.ticker-content {
  white-space: nowrap;
  animation: ticker 30s linear infinite;
  font-size: 13px;
}

.ticker-content:hover { animation-play-state: paused; }

.ticker-content a {
  color: rgba(255,255,255,0.9);
  margin-right: 60px;
  transition: color 0.2s;
}

.ticker-content a:hover { color: white; }
.ticker-content a::before { content: '● '; font-size: 8px; margin-right: 6px; }

@keyframes ticker {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}

/* ===== Container ===== */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
}

/* ===== Section Titles ===== */
.section-title {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--secondary);
  padding-bottom: 10px;
  border-bottom: 3px solid var(--primary);
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-title .icon { font-size: 18px; }

/* ===== Layout ===== */
.main-layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 28px;
  padding: 28px 0;
}

/* ===== Featured Slider ===== */
.slider-section { margin: 24px 0; }

.slider-container {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  background: var(--secondary);
  aspect-ratio: 16 / 7;
}

.slider-track {
  display: flex;
  transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  height: 100%;
}

.slide {
  min-width: 100%;
  position: relative;
  overflow: hidden;
}

.slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.slide-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%);
}

.slide-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 28px 32px;
  color: white;
}

.slide-category {
  display: inline-block;
  background: var(--primary);
  color: white;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 3px 10px;
  border-radius: 2px;
  margin-bottom: 10px;
}

.slide-title {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 8px;
  text-shadow: 0 1px 4px rgba(0,0,0,0.3);
}

.slide-desc {
  font-size: 14px;
  color: rgba(255,255,255,0.8);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.slider-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(4px);
  border: 2px solid rgba(255,255,255,0.3);
  color: white;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.slider-btn:hover { background: var(--primary); border-color: var(--primary); }
.slider-btn.prev { left: 16px; }
.slider-btn.next { right: 16px; }

.slider-dots {
  position: absolute;
  bottom: 12px;
  right: 20px;
  display: flex;
  gap: 6px;
  z-index: 10;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,0.5);
  cursor: pointer;
  transition: all 0.2s;
}

.dot.active { background: white; width: 24px; border-radius: 4px; }

/* ===== Article Cards ===== */
.article-card {
  background: var(--white);
  border-radius: 6px;
  overflow: hidden;
  box-shadow: var(--card-shadow);
  transition: box-shadow 0.2s, transform 0.2s;
  cursor: pointer;
}

.article-card:hover {
  box-shadow: var(--hover-shadow);
  transform: translateY(-2px);
}

.article-card .img-wrap {
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: #eee;
}

.article-card .img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}

.article-card:hover .img-wrap img { transform: scale(1.04); }

.article-card .card-body { padding: 14px; }

.card-category {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--primary);
  margin-bottom: 6px;
}

.card-title {
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 8px;
  color: var(--text);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-title:hover { color: var(--primary); }

.card-desc {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.5;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: var(--text-muted);
}

.card-meta span { display: flex; align-items: center; gap: 4px; }

/* ===== News Grid ===== */
.news-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 28px;
}

/* ===== Top Stories ===== */
.top-stories {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 20px;
  margin-bottom: 28px;
}

.top-story-main .article-card .img-wrap { aspect-ratio: 16 / 10; }
.top-story-main .card-title { font-size: 18px; -webkit-line-clamp: 3; }

.top-stories-side {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.side-article {
  background: var(--white);
  border-radius: 6px;
  display: flex;
  gap: 12px;
  padding: 10px;
  box-shadow: var(--card-shadow);
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.side-article:hover { box-shadow: var(--hover-shadow); }

.side-article .img-wrap {
  width: 80px;
  height: 60px;
  border-radius: 4px;
  overflow: hidden;
  flex-shrink: 0;
  background: #eee;
}

.side-article .img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.side-article:hover .img-wrap img { transform: scale(1.06); }

.side-article .card-body { flex: 1; padding: 0; }

.side-article .card-title {
  font-size: 13px;
  -webkit-line-clamp: 3;
  margin-bottom: 4px;
}

.side-article .card-meta { font-size: 11px; }

/* ===== Sidebar ===== */
.sidebar { display: flex; flex-direction: column; gap: 24px; }

.sidebar-widget {
  background: var(--white);
  border-radius: 6px;
  padding: 18px;
  box-shadow: var(--card-shadow);
}

.widget-title {
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
  color: var(--secondary);
  border-bottom: 3px solid var(--primary);
  padding-bottom: 8px;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.popular-item {
  display: flex;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
  cursor: pointer;
}

.popular-item:last-child { border-bottom: none; }

.popular-rank {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 900;
  color: var(--border);
  line-height: 1;
  min-width: 28px;
}

.popular-item:hover .popular-rank { color: var(--primary); }

.popular-info .card-title {
  font-size: 13px;
  -webkit-line-clamp: 2;
  margin-bottom: 3px;
}

.popular-info .card-meta { font-size: 11px; }

/* Latest in sidebar */
.latest-item {
  display: flex;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
  cursor: pointer;
}

.latest-item:last-child { border-bottom: none; }

.latest-item .img-wrap {
  width: 70px;
  height: 52px;
  border-radius: 3px;
  overflow: hidden;
  flex-shrink: 0;
  background: #eee;
}

.latest-item .img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
.latest-item:hover .img-wrap img { transform: scale(1.08); }
.latest-item .card-title { font-size: 12.5px; -webkit-line-clamp: 3; }

/* Categories widget */
.category-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cat-tag {
  padding: 6px 12px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--text-muted);
}

.cat-tag:hover {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}

/* ===== Category Section ===== */
.category-section { margin-bottom: 32px; }

/* ===== Pagination ===== */
.pagination {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin: 32px 0;
}

.pagination button {
  min-width: 36px;
  height: 36px;
  border: 1px solid var(--border);
  background: var(--white);
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--text);
}

.pagination button:hover,
.pagination button.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}

.pagination button:disabled { opacity: 0.4; cursor: not-allowed; }

/* ===== Article Page ===== */
.article-page { padding: 28px 0; }

.article-header { margin-bottom: 24px; }

.article-header .category-badge {
  display: inline-block;
  background: var(--primary);
  color: white;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 4px 12px;
  border-radius: 2px;
  margin-bottom: 12px;
}

.article-header h1 {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 800;
  line-height: 1.3;
  color: var(--secondary);
  margin-bottom: 12px;
}

.article-header .description {
  font-size: 17px;
  color: var(--text-muted);
  line-height: 1.6;
  border-left: 4px solid var(--primary);
  padding-left: 16px;
  margin-bottom: 16px;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 13px;
  color: var(--text-muted);
  padding: 12px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}

.article-meta span { display: flex; align-items: center; gap: 5px; }

.article-featured-img {
  width: 100%;
  height: 420px;
  object-fit: cover;
  border-radius: 6px;
  margin: 20px 0;
}

.article-body {
  font-size: 16px;
  line-height: 1.8;
  color: var(--text);
}

.article-body p { margin-bottom: 16px; }
.article-body h2 { font-family: var(--font-display); font-size: 22px; margin: 24px 0 12px; color: var(--secondary); }
.article-body h3 { font-family: var(--font-display); font-size: 18px; margin: 20px 0 10px; }
.article-body blockquote {
  border-left: 4px solid var(--primary);
  padding: 12px 20px;
  background: #fdf0ef;
  margin: 20px 0;
  font-style: italic;
  color: var(--text-muted);
}

/* ===== Footer ===== */
footer {
  background: var(--secondary);
  color: rgba(255,255,255,0.7);
  padding: 48px 0 0;
  margin-top: 40px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 32px;
  margin-bottom: 32px;
}

.footer-brand .logo { margin-bottom: 12px; }
.footer-brand .logo-text span:first-child { color: rgba(255,255,255,0.9); }
.footer-brand .logo-text span:last-child { color: rgba(255,255,255,0.4); }
.footer-brand p { font-size: 13px; line-height: 1.7; }

.footer-col h4 {
  color: white;
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 14px;
  padding-bottom: 8px;
  border-bottom: 2px solid var(--primary);
}

.footer-col ul li { margin-bottom: 8px; }
.footer-col a { font-size: 13px; color: rgba(255,255,255,0.6); transition: color 0.2s; }
.footer-col a:hover { color: white; }

.social-links {
  display: flex;
  gap: 10px;
  margin-top: 16px;
}

.social-link {
  width: 34px;
  height: 34px;
  background: rgba(255,255,255,0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: white;
  transition: background 0.2s;
}

.social-link:hover { background: var(--primary); }

.footer-bottom {
  background: rgba(0,0,0,0.2);
  padding: 16px 0;
  text-align: center;
  font-size: 12px;
  color: rgba(255,255,255,0.4);
  border-top: 1px solid rgba(255,255,255,0.08);
}

/* ===== Loading / Skeletons ===== */
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 400px 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
}

@keyframes shimmer {
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
}

.skeleton-card {
  background: var(--white);
  border-radius: 6px;
  overflow: hidden;
  padding: 0;
  box-shadow: var(--card-shadow);
}

.skeleton-img { height: 160px; margin-bottom: 0; }
.skeleton-body { padding: 14px; }
.skeleton-text { height: 12px; margin-bottom: 8px; }
.skeleton-title { height: 16px; margin-bottom: 10px; }
.skeleton-desc { height: 10px; margin-bottom: 5px; }

/* ===== Toast ===== */
.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: var(--secondary);
  color: white;
  padding: 12px 20px;
  border-radius: 6px;
  font-size: 14px;
  z-index: 9999;
  transform: translateY(100px);
  opacity: 0;
  transition: all 0.3s;
  max-width: 320px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
}

.toast.show { transform: translateY(0); opacity: 1; }
.toast.success { border-left: 4px solid #27ae60; }
.toast.error { border-left: 4px solid var(--primary); }
.toast.info { border-left: 4px solid #3498db; }

/* ===== Search Page ===== */
.search-header {
  background: var(--white);
  padding: 24px 0;
  border-bottom: 3px solid var(--primary);
  margin-bottom: 24px;
}

.search-header h2 {
  font-family: var(--font-display);
  font-size: 24px;
  color: var(--secondary);
}

.search-results-info { font-size: 14px; color: var(--text-muted); margin-top: 4px; }

/* ===== No Results ===== */
.no-results {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-muted);
}

.no-results .icon { font-size: 48px; margin-bottom: 16px; }
.no-results h3 { font-size: 20px; margin-bottom: 8px; color: var(--secondary); }

/* ===== Responsive ===== */
@media (max-width: 1024px) {
  .main-layout { grid-template-columns: 1fr; }
  .sidebar { display: grid; grid-template-columns: 1fr 1fr; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 768px) {
  .hamburger { display: flex; }
  .nav-list {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--secondary);
    z-index: 999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  }
  .nav-list.open { display: flex; }
  .nav-list a { padding: 12px 20px; border-bottom: 1px solid rgba(255,255,255,0.06); }
  .nav-list a::after { display: none; }
  #navbar { position: relative; }
  
  .header-search { flex: 0 0 200px; }
  .news-grid { grid-template-columns: 1fr 1fr; }
  .top-stories { grid-template-columns: 1fr; }
  .top-stories-side { display: none; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
  .sidebar { grid-template-columns: 1fr; }
  .slider-container { aspect-ratio: 4 / 3; }
  .slide-title { font-size: 18px; }
}

@media (max-width: 480px) {
  .header-main .container { flex-wrap: wrap; }
  .header-search { flex: 0 0 100%; order: 3; }
  .news-grid { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr; }
  .article-header h1 { font-size: 22px; }
  .article-featured-img { height: 220px; }
}
