:root{
  --bg: #ffffff;
  --text: #0f1720;
  --muted: #6b7280;
  --brand-blue: #00a6e6;
  --brand-yellow: #ffd24a;
  --max-width: 1100px;
  --radius: 12px;
  --shadow: 0 8px 24px rgba(16,24,40,0.08);
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}
*{box-sizing:border-box}
html,body{height:100%}
body{
  margin:0;
  color:var(--text);
  background:var(--bg);
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  line-height:1.45;
  font-size:16px;
}
.container{ max-width:var(--max-width); margin:0 auto; padding:0 1.25rem; }
.site-header{ position:sticky; top:0; z-index:50; background:linear-gradient(0deg, rgba(255,255,255,0.8), rgba(255,255,255,0.6)); backdrop-filter: blur(6px); border-bottom:1px solid rgba(15,23,37,0.04); }
.header-inner{ display:flex; gap:1rem; align-items:center; justify-content:space-between; padding:0.8rem 0; }
.brand .logo{height:36px}
.nav{ display:flex; gap:1rem; align-items:center; }
.nav a{ text-decoration:none; color:var(--text); padding:0.4rem 0.6rem; border-radius:6px; font-weight:600;}
.nav a:hover{background:rgba(0,0,0,0.04)}
.menu-toggle{display:none; background:none; border:0; cursor:pointer}
.hamburger{width:22px;height:2px;background:var(--text);display:inline-block;position:relative}
.hamburger::after,.hamburger::before{content:"";position:absolute;width:22px;height:2px;background:var(--text);left:0}
.hamburger::before{top:-7px} .hamburger::after{top:7px}
.hero{ padding:6rem 0; color:white; background-size:cover; background-position:center; display:flex; align-items:center; }
.hero-inner{ max-width:820px; }
.hero-title{ font-size:clamp(1.6rem, 4vw, 2.6rem); margin:0 0 0.6rem; line-height:1.05; font-weight:800; text-shadow:0 6px 20px rgba(0,0,0,0.3); }
.hero-sub{ margin:0 0 1.2rem; font-weight:600; opacity:0.95; text-shadow:0 4px 16px rgba(0,0,0,0.2)}
.hero-ctas{display:flex; gap:0.75rem; margin-bottom:0.5rem}
.micro-cta{font-size:0.9rem; opacity:0.95}
.btn{ display:inline-block; text-decoration:none; padding:0.6rem 1rem; border-radius:10px; font-weight:700; letter-spacing:0.2px; }
.btn-primary{ background: linear-gradient(90deg,var(--brand-blue), #0087cf); color:white; box-shadow: var(--shadow) ;}
.btn-secondary{ background:var(--brand-yellow); color: #072034; }
.btn-outline{ border:2px solid rgba(0,0,0,0.06); padding:0.5rem 0.9rem; background:white; color:var(--text); }
.btn-ghost{ background:transparent; border:1px solid transparent; padding:0.3rem 0.6rem; }
.section{ padding:4rem 0; }
.split{ display:grid; grid-template-columns: 1fr 1fr; gap:2rem; align-items:center; }
.split.reverse{ grid-template-columns: 1fr 1fr; }
.split-img{ height:300px; background-size:cover; background-position:center; border-radius:12px; box-shadow: var(--shadow) }
.split-content h2{ margin-top:0; font-size:1.4rem }
.bullets{ list-style-type: none; padding:0; margin:1rem 0 0; display:grid; gap:0.6rem }
.bullets li{ background:rgba(0,0,0,0.03); padding:0.6rem; border-radius:8px; font-weight:600; }
.text-center{ text-align:center }
.lead{ color:var(--muted); max-width:800px; margin:0 auto 1rem }
.stats-grid{ display:flex; gap:1.5rem; justify-content:center; margin-top:1.5rem }
.stat{ background:linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.85)); padding:1rem 1.2rem; border-radius:12px; min-width:150px; box-shadow:var(--shadow)}
.stat-number{ font-size:1.6rem; font-weight:800; color:var(--brand-blue) }
.cta-inner{ text-align:center; }
.cta-grid{ display:grid; grid-template-columns: repeat(3,1fr); gap:1rem; margin-top:1rem }
.card{ padding:1.2rem; border-radius:12px; box-shadow:var(--shadow); background:white }
.form-grid{ display:grid; grid-template-columns: repeat(2, 1fr); gap:1rem; align-items:start; margin-top:1rem }
.form-grid label{ display:block; font-weight:600; color:var(--muted)}
.form-grid input, .form-grid textarea{ width:100%; padding:0.7rem; border-radius:8px; border:1px solid rgba(15,23,37,0.06); font-size:0.95rem }
.form-actions{ grid-column: 1 / -1; display:flex; gap:1rem; align-items:center }
#formMsg{ color:green; font-weight:600 }
.site-footer{ border-top:1px solid rgba(15,23,37,0.04); padding:1.5rem 0; margin-top:2rem; background:linear-gradient(180deg, rgba(250,250,250,1), rgba(255,255,255,1))}
.footer-inner{ display:flex; gap:1rem; align-items:center; justify-content:space-between }
.footer-logo{ height:28px }
@media (max-width: 900px){
  .split, .cta-grid{ grid-template-columns:1fr }
  .form-grid{ grid-template-columns:1fr }
  .nav{ display:none }
  .menu-toggle{ display:block }
  .hero{ padding:4rem 0 }
}
@media (max-width:480px){
  .hero-title{ font-size:1.5rem }
  .stats-grid{ flex-direction:column; gap:0.8rem }
}
