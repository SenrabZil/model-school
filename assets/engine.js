/* Model School · shared engine · © 2026 Elizabeth Cecilia Barnes, CC BY-NC 4.0
   Load order on every page: glossary.js, mascot.js, course.js, engine.js, then the page's own script. */
(function(){
"use strict";
const MS = window.MS = {};
const C = window.MS_COURSE || {};
const GLOSS = window.MS_GLOSS || {}, TOOLS = new Set(window.MS_TOOLS || []), ALIAS = window.MS_ALIAS || {};

/* Every page opens at the top (v1.21), also after a reload. Links to one part (#part-3) still go there. */
if("scrollRestoration" in history) history.scrollRestoration = "manual";
if(!location.hash) addEventListener("load", () => window.scrollTo(0, 0));

/* ---------- Storage (device only, safe) ---------- */
let storageOK = true;
MS.load = function(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ storageOK = false; return d; } };
MS.save = function(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){ storageOK = false; } };
MS.storageOK = function(){ return storageOK; };
MS.clearAll = function(){ try{ Object.keys(localStorage).filter(k => k.indexOf("modelschool:") === 0).forEach(k => localStorage.removeItem(k)); }catch(e){} };
/* Daily streak (v1.10): the days on which a part, or a practice exam, was finished. Device only. */
const DAYS = "modelschool:streak";
MS.dayKey = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const dayBack = (k, n) => { const p = k.split("-"); return MS.dayKey(new Date(+p[0], p[1]-1, +p[2]-n, 12)); };
MS.streak = function(now){
  const days = MS.load(DAYS, []), set = new Set(Array.isArray(days) ? days : []), today = MS.dayKey(now || new Date());
  const run = k => { let n = 0; while(set.has(k)){ n++; k = dayBack(k, 1); } return n; };
  const doneToday = set.has(today);
  let best = 0; set.forEach(k => { if(!set.has(dayBack(k, -1))) best = Math.max(best, run(k)); });
  return {n: run(doneToday ? today : dayBack(today, 1)), today:doneToday, best, week:[6,5,4,3,2,1,0].map(b => { const k = dayBack(today, b); return {k, on:set.has(k), now:b === 0}; })};
};
MS.markDay = function(){
  const s = MS.streak(); if(s.today) return;
  const days = MS.load(DAYS, []); MS.save(DAYS, (Array.isArray(days) ? days : []).concat(MS.dayKey(new Date())));
  const n = s.n + 1; if(n > 1) setTimeout(() => MS.say("That's "+n+" days in a row!", "Your streak"), 4500);
};
MS.progressKey = id => "modelschool:"+id+":progress";

/* ---------- Small helpers ---------- */
MS.pick = a => a[Math.floor(Math.random()*a.length)];
MS.shuffle = function(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
MS.gwStatic = (size, cls) => '<svg class="'+(cls||"")+'" width="'+size+'" height="'+size+'" viewBox="0 0 100 100" aria-hidden="true"><use href="#gw-shape"/></svg>';
MS.gw = (size, cls, label) => window.MS_GW(size, cls, label);
/* Company mascots speaking. who: "wiek" (Wiekje, Molenwatt) or "gevel" (Gevelje, Grachtenbank) */
MS.char = function(who, html){
  const w = who === "wiek";
  return '<div class="char '+who+'"><span class="cav">'+(w ? window.MS_WIEK(54) : window.MS_GEVEL(54))+'</span><div class="bub"><b class="who">'+(w ? "Wiekje · Molenwatt" : "Gevelje · Grachtenbank")+'</b><p>'+html+'</p></div></div>';
};
MS.sayBox = (text, cls) => '<div class="say '+(cls||"")+'"><span class="mini unit-gw">'+MS.gw(40)+'</span><p><b>Gewichtje:</b> '+text+'</p></div>';
MS.gl = function(term, shown){
  term = ALIAS[term] || term;
  if(!(term in GLOSS)) console.warn("Glossary term missing:", term);
  return '<button class="gl" data-term="'+term+'">'+(shown||term)+'</button>';
};
/* t.label and t.dts (three row labels) are optional, e.g. for a "Common mix-up" card in a lesson with no exam (v1.9) */
MS.trap = function(t){
  const d = t.dts || ["The material says", "What\'s right", "In the exam"];
  return '<div class="trap" role="note"><h3><span class="ic" aria-hidden="true">⚠</span>'+(t.label || "Exam trap")+': '+t.title+'</h3><dl>'+
    '<dt>'+d[0]+'</dt><dd>'+t.says+'</dd>'+
    '<dt>'+d[1]+'</dt><dd>'+t.right+'</dd>'+
    '<dt>'+d[2]+'</dt><dd>'+t.exam+'</dd></dl></div>';
};
/* Link tools and lesson words to the glossary where they first appear in a lesson's own text (v1.11).
   Never inside questions, buttons, code or headings. hold: {"term": part} = not before that part (predict, then reveal). */
const WORDS = ["preprocessing","feature engineering","missing value","normalise","generalise","convolutional neural network","decision tree","test data","training data","shuffle","fine-tune","pipeline","false alarm","majority vote","plumbing","data wrangling","preprocess","duplicate","tokenise","iteration","dangling"];
const SKIP = "button,a,label,h1,h2,h3,h4,pre,code,textarea,svg,table,.gl,.cd,.q,.qs,.opts,.pq,.pr-qs,.bpic,.pth,.wz,.bld,.pygoal,.pyout,.hint,.actlink,.nolink";
MS.autolink = function(root, hold, only){ /* only: a Set of terms, used when one part is reset */
  hold = hold || {}; const ok = (t, part) => !seen.has(t) && (!only || only.has(t)) && !(hold[t] && part < hold[t]);
  const forms = [...TOOLS].filter(t => t !== "R").concat(WORDS, Object.keys(ALIAS).filter(a => TOOLS.has(ALIAS[a]) || WORDS.indexOf(ALIAS[a]) >= 0)).sort((a,b) => b.length - a.length);
  const low = {}; forms.forEach(f => { low[f.toLowerCase()] = f; });
  const re = new RegExp("(?<![\\w./-])("+forms.map(f => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")+")(?![\\w-]|\\.\\w)", "gi");
  const seen = new Set(), done = [];
  const codes = []; /* a code name that is a glossary word, e.g. tf.Print, becomes a link as well */
  const codeWord = n => n.matches(".cd") && !n.matches(".gl") && GLOSS[n.textContent] && n.closest("p,li") && !n.closest(".nolink");
  const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {acceptNode:n => {
    if(n.nodeType === 1){ if(n.classList.contains("gl")) seen.add(n.dataset.term); if(codeWord(n)) return NodeFilter.FILTER_ACCEPT; return n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP; }
    return n.parentElement.closest("p,li,dd,blockquote,figcaption") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }});
  while(w.nextNode()){
    const n = w.currentNode, sec = n.parentElement.closest(".unitsec"), part = sec ? +sec.id.slice(5) : 1;
    if(n.nodeType === 1){ const t = n.textContent; if(ok(t, part)){ seen.add(t); codes.push([n, t]); } continue; }
    let m, at = 0; const cut = []; re.lastIndex = 0;
    while((m = re.exec(n.data))){
      const f = low[m[1].toLowerCase()], term = ALIAS[f] || f;
      if(TOOLS.has(term) && m[1] !== f) continue;             /* tool names keep their capitals */
      if(!ok(term, part) || n.parentElement.closest(".cd")) continue;
      seen.add(term); cut.push([m.index, m[1], term]);
    }
    if(cut.length) done.push([n, cut]);
  }
  done.forEach(([n, cut]) => { const fr = document.createDocumentFragment(); let at = 0;
    cut.forEach(([i, txt, term]) => { fr.append(n.data.slice(at, i)); const b = document.createElement("button"); b.type = "button"; b.className = "gl auto"; b.dataset.term = term; b.textContent = txt; fr.append(b); at = i + txt.length; });
    fr.append(n.data.slice(at)); n.replaceWith(fr); });
  codes.forEach(([n, t]) => { const b = document.createElement("button"); b.type = "button"; b.className = "gl auto"; b.dataset.term = t; n.replaceWith(b); b.append(n); });
  return done.reduce((a,d) => a.concat(d[1].map(c => c[2])), []).concat(codes.map(c => c[1]));
};
MS.onVisible = function(el, fn){
  if(!("IntersectionObserver" in window)){ fn(); return; }
  const io = new IntersectionObserver(es => { es.forEach(e => { if(e.isIntersecting){ io.disconnect(); setTimeout(fn, 800); } }); }, {rootMargin:"-35% 0px -35% 0px", threshold:0});
  io.observe(el);
};
/* A "Live ..." tag is a button that explains how it works (v1.11). A page with a teaching toy says so first: MS.toy = {"Live Python":"minitf"} */
MS.toy = {};
/* parts that run our own small programs: same explanation, own name */
const OWN = n => ["What does \"Live "+n+"\" mean?","<b>This isn't a film.</b> The page does the sums while you watch, on your own computer or phone.",
    ["What you do changes the result.","There's nothing to install.","You can't break anything: <b>Reset this part</b> starts it again."]];
const LIVE = {
  "Live neurons":OWN("neurons"), "Live text model":OWN("text model"), "Live letters":OWN("letters"), "Live models":OWN("models"),
  "Live Python":["How Live Python works","This is <b>real Python, running inside your own browser</b>. There's nothing to install, and what you type isn't sent anywhere.",
    ["Change the code if you like, then press <b>▶ Run</b> (or Ctrl-Enter).","The output appears below the box. You can't break anything: <b>Reset</b> brings the original back.","If a box has a goal, <b>Show me</b> appears after two misses.","Only run code that you understand. That's a good rule on any website.","The first Run downloads Python (about 10 MB, more with pandas or scikit-learn), so it's slower and needs the internet. After that it's quick."]],
  "Live SQL":["How Live SQL works","These are <b>real SQL queries</b>, run by a small database inside your own browser. It holds a small practice table. It isn't BigQuery, so nothing you try costs money.",
    ["Change the query, then press <b>▶ Run</b> (or Ctrl-Enter).","The answer appears below as a table. <b>Reset</b> brings the original back.","If a box has a goal, <b>Show me</b> appears after two misses.","The first Run downloads the database (about 10 MB), so it's slower and needs the internet."]],
  "Live TensorFlow.js":["How Live TensorFlow.js works","This is <b>real TensorFlow.js</b>, Google's own library. The model runs on your own computer or phone, inside this page.",
    ["The first time, your browser fetches TensorFlow.js from this site (about 1.5 MB), so it needs the internet.","What you do changes the result. It isn't a film.","You can't break anything: <b>Reset this part</b> starts it again."]],
  "Live drawing":["How the live drawing works","Your drawing is turned into the dataset's formats <b>for real, inside your own browser</b>. It isn't saved, and it isn't sent anywhere.",
    ["Draw with your mouse or finger, then press <b>Next</b> three times.","You'll see your own strokes as numbers, then simplified, then as a small picture of 28 × 28 squares.","<b>Clear</b> lets you start again as often as you like.","Nothing guesses your drawing here. For that, play Google's own game: the link is under the drawing area."]],
  "Live notebook":["How the practice notebook works","It looks and works like Jupyter, and the Python in it is <b>real, running in your own browser</b>. Nothing is installed, and what you type isn't sent anywhere.",
    ["Click a cell, change it, and run it with the buttons or the keyboard shortcuts.","The first run downloads Python (about 10 MB), so it's slower and needs the internet.","Commands that start with <b>!</b> are only imitated here."]]
};
const TOY = {train:"<b>In this part:</b> press <b>Train</b> and watch the model learn. Then ask it for a prediction with the slider. You can train it as often as you like.",
  bow:"<b>In this part:</b> a real model, but a tiny one. It learns from 30 made-up messages, right here. <b>Forget everything</b> takes it back to the start.",
  letters:"<b>In this part:</b> the program counts which letter usually comes next, and picks one by chance. So it writes something else each time. It isn't a real RNN.",
  neurons:"<b>In this part:</b> the three neurons are small ones that we made. The way the picture grows, step by step, is real.",
  blades:"<b>In this part:</b> the pictures, the base and the training are real, but small and made by us. The first time, your browser fetches TensorFlow.js and the pictures (about 2 MB), so it needs the internet.",
  blades7:"<b>In this part:</b> this is a real Keras model, converted with the real converter. The first time, your browser fetches TensorFlow.js and the model (about 2 MB), so it needs the internet.",
  minitf:"The TensorFlow in this lesson is a stand-in called <b>minitf</b>. It behaves like the real one for these exercises, but it isn't TensorFlow.",
  minibq:"The BigQuery ML in this part is a stand-in called <b>minibq</b>. It trains a real, small model, but it isn't BigQuery.",
  minijax:"The JAX in this lesson is a stand-in called <b>minijax</b>. Its grad really works backwards, and its vmap lets NumPy do a whole batch. It has no jit or pmap.",
  labels:"<b>In this part:</b> the photos are drawings, and the model is a small real one. It first learned from 20,000 drawings of <b>other</b> things. Its last step is trained here, each time you press Train. The first time, your browser fetches TensorFlow.js and the model (about 1.6 MB), so it needs the internet.",
  detector:"<b>In this part:</b> a real Keras model, trained by us on 32,000 drawn photos. It gets each photo and answers with a score and the four sides of a box. The first time, your browser fetches TensorFlow.js and the model (about 1.7 MB), so it needs the internet."};
/* one line for what the exam asks, and one for how it is now (v1.27) */
MS.exam = t => '<p><span class="today exl">In the exam</span> '+t+'</p>';
MS.today = t => '<p><span class="today">Today</span> '+t+'</p>';
/* a green tick or red cross in front of a right or wrong answer (v1.25) */
MS.tick = ok => '<span class="'+(ok ? "tickok" : "tickno")+'" role="img" aria-label="'+(ok ? "Right" : "Not right")+'">'+(ok ? "✓" : "✗")+'</span> ';
MS.card = (tag, title, body, toy) => { const k = Object.keys(LIVE).find(x => tag === x || tag === "Play · "+x);
  return '<div class="card">'+(k ? '<button type="button" class="tag livetag" data-live="'+k+'"'+(toy || MS.toy[k] ? ' data-toy="'+(toy || MS.toy[k])+'"' : '')+' aria-label="'+tag+': how does this work?">'+tag+' <span class="lq" aria-hidden="true">?</span></button>' : '<span class="tag">'+tag+'</span>')+'<h2>'+title+'</h2>'+body+'</div>'; };

/* ---------- The corner Gewichtje ("pal"): talks, grows with you, gives tips ---------- */
let pal, palBubble, palGw, palTimer, palMoodTimer;
let growth = 1, growthSink = null, tipFor = () => null, lastAct = Date.now();
MS.say = function(text, title, ms){
  if(!pal) return;
  palBubble.innerHTML = (title ? '<b>'+title+'</b>' : '')+text;
  palBubble.classList.add("show"); clearTimeout(palTimer);
  palTimer = setTimeout(() => palBubble.classList.remove("show"), ms || Math.max(3400, text.length*55));
};
MS.mood = function(m, ms){
  document.querySelectorAll(".gw-live").forEach(g => g.setAttribute("data-mood", m));
  clearTimeout(palMoodTimer);
  if(m !== "happy") palMoodTimer = setTimeout(() => MS.mood("happy"), ms || 2600);
};
function bounce(els, cls){ els.forEach(el => { el.classList.remove("hop","shake","spin"); void el.getBoundingClientRect(); el.classList.add(cls); }); }
MS.grow = function(delta){
  growth = Math.max(.7, Math.min(1.45, growth + delta));
  if(palGw) palGw.style.transform = "scale("+growth.toFixed(2)+")";
  growthSink && growthSink(growth);
};
MS.react = function(ok, line, grow){
  bounce(document.querySelectorAll(".unit-gw, .palgw"), ok ? "hop" : "shake");
  MS.mood(ok ? "happy" : "worry");
  MS.grow(grow !== undefined ? grow : (ok ? .06 : -.04));
  MS.say(line || (ok ? MS.pick(["Spot on! I just grew a little.","Nicely done. Weight well placed.","That's it!","Yes! Heavier and happier."]) : MS.pick(["Not quite. Read the notes: that's how models learn too.","Close. Have another look at each option.","Nearly. Every wrong guess nudges a weight."])));
};
MS.confetti = function(){
  if(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("div"); c.className = "confetti";
  const cols = ["#e9b44c","#1f7a6f","#4453c4","#b56d12","#b23a62","#2e7d5b"];
  for(let i=0;i<60;i++){ const b = document.createElement("i"); b.style.left = Math.random()*100+"%"; b.style.background = cols[i%cols.length]; b.style.animationDelay = (Math.random()*.8)+"s"; b.style.animationDuration = (2+Math.random()*1.4)+"s"; c.appendChild(b); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
  bounce(document.querySelectorAll(".palgw"), "spin");
};

/* eyes follow the pointer (or finger) */
let px = innerWidth/2, py = innerHeight/2, eyeRaf = 0;
function lookAll(){
  eyeRaf = 0;
  document.querySelectorAll(".gw-live, .wiek-live, .gevel-live").forEach(s => {
    const r = s.getBoundingClientRect();
    if(r.bottom < 0 || r.top > innerHeight || !r.width) return;
    const cx = r.left + r.width/2, cy = r.top + r.height*.6, dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d/160) * 2.4;
    const p = s.querySelector(".pupils"); if(p) p.style.transform = "translate("+(dx/d*k).toFixed(2)+"px,"+(dy/d*k).toFixed(2)+"px)";
  });
}
["pointermove","pointerdown"].forEach(t => document.addEventListener(t, e => { px = e.clientX; py = e.clientY; lastAct = Date.now(); if(!eyeRaf) eyeRaf = requestAnimationFrame(lookAll); }, {passive:true}));
document.addEventListener("keydown", () => { lastAct = Date.now(); });
document.addEventListener("scroll", () => { if(!eyeRaf) eyeRaf = requestAnimationFrame(lookAll); }, {passive:true});
/* thinking face while choosing an answer */
document.addEventListener("click", e => { if(e.target.closest(".opt:not(:disabled)")) MS.mood("think", 4000); });
/* company mascots talk when they come into view */
function watchTalkers(root){
  if(!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(en => {
    if(en.isIntersecting){ const s = en.target; s.classList.add("talking"); setTimeout(() => s.classList.remove("talking"), 2600); io.unobserve(s); }
  }), {rootMargin:"-20% 0px -20% 0px"});
  (root || document).querySelectorAll(".wiek-live, .gevel-live").forEach(s => io.observe(s));
}
MS.watchTalkers = watchTalkers;
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if(n.nodeType === 1 && n.querySelector && n.querySelector(".wiek-live, .gevel-live")) watchTalkers(n); })))
  .observe(document.documentElement, {childList:true, subtree:true});

/* ---------- Page shell: mascot, top bar, footer, modals ---------- */
MS.shell = function(opts){
  opts = opts || {};
  /* v1.17: the page's own title in the top bar, taken from <title> ("Lesson 3 · Estimators · Model School"). Course home and About keep the tagline */
  const tp = document.title.split(" · "), here = tp.length > 1 && tp[tp.length-1] === "Model School" && tp[0] !== "About", num = here && tp.length > 2 ? tp[0] : "", nm = here ? tp.slice(num ? 1 : 0, -1).join(" · ") : "";
  document.body.insertAdjacentHTML("afterbegin", window.MS_MASCOT +
    '<header class="topbar">'+
      '<a class="logo'+(here ? ' here' : '')+'" href="index.html" aria-label="Model School course home'+(here ? '. This page: '+(num ? num+', ' : '')+nm : '')+'">'+MS.gwStatic(34)+'<div><b>'+(num ? '<span class="lg-ms">Model School · </span>'+num : 'Model School')+'</b><small>'+(here ? nm : 'From Data to Deep Learning')+'</small></div></a>'+
      '<button class="topbtn" id="btnGloss" aria-haspopup="dialog"><span aria-hidden="true">📖</span><span class="lbl">Glossary</span></button>'+
      '<a class="topbtn" id="btnAbout" href="about.html"><span aria-hidden="true">ⓘ</span><span class="lbl">About</span></a>'+
      '<button class="topbtn" id="btnReset" aria-haspopup="dialog"><span aria-hidden="true">↺</span><span class="lbl">Reset</span></button>'+
    '</header>');
  document.body.insertAdjacentHTML("beforeend",
    '<footer>'+
      '<p>Independent study aid. Not affiliated with or endorsed by the European IT Certification Institute (EITCI).'+(opts.note ? ' '+opts.note : '')+'</p>'+
      '<p><b>Model School</b> · From Data to Deep Learning</p>'+
      '<p>Designed and built by Elizabeth Cecilia with the assistance of Claude.</p>'+
      '<p>© 2026 Elizabeth Cecilia Barnes. Licensed under <a rel="license noopener" href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank">CC BY-NC 4.0</a>.</p>'+
      '<p>Elizabeth Cecilia · <a href="https://www.linkedin.com/in/liz-barnes-7365b85" target="_blank" rel="noopener">LinkedIn</a> · <a href="index.html">Course home</a> · <a href="about.html">About</a></p>'+
    '</footer>'+
    '<div class="pal"><div class="bubble" id="palBubble" aria-live="polite"></div><button class="palbtn" id="palBtn" aria-label="Gewichtje: tap for a tip"><span class="palgw">'+MS.gw(52)+'</span><span class="tipdot" aria-hidden="true">?</span></button></div>'+
    '<div class="scrim" id="scrimGloss" role="dialog" aria-modal="true" aria-labelledby="glossTitle"><div class="modal">'+
      '<h2 id="glossTitle">Glossary <button class="x" data-close aria-label="Close">×</button></h2>'+
      '<div class="gl-bar"><input type="search" id="glossFind" placeholder="Find a word" aria-label="Find a word in the glossary"><span class="seg" role="group" aria-label="Show"><button data-g="all" aria-pressed="true">All</button><button data-g="tools" aria-pressed="false">Tools only</button></span></div><p class="hint" id="glossN" aria-live="polite"></p><dl class="gloss" id="glossList"></dl></div></div>'+
    '<div class="scrim" id="scrimReset" role="dialog" aria-modal="true" aria-labelledby="resetTitle"><div class="modal" style="max-width:440px">'+
      '<h2 id="resetTitle">Start again? <button class="x" data-close aria-label="Close">×</button></h2><div id="resetBody"></div></div></div>'+
    '<div class="scrim" id="scrimExam" role="dialog" aria-modal="true" aria-labelledby="examTitle"><div class="modal" style="max-width:520px">'+
      '<h2 id="examTitle">Which exam is this? <button class="x" data-close aria-label="Close">×</button></h2>'+
      '<p>You\'re preparing for:</p><p class="exm-for"><b>Google Cloud Machine Learning</b><span>EITC/AI/GCML · the first of the 12 exams of the EITCA/AI Academy</span></p>'+
      '<p><b>The rules, as in the real exam:</b></p><div class="exm-rules"><div><b>15</b>questions</div><div><b>30</b>minutes</div><div><b>9</b>to pass</div><div><b>All</b>or nothing</div></div>'+
      '<p class="small">"All or nothing" means a question only scores if every right answer is ticked, and no wrong one.</p>'+
      '<p><b>This is our own practice paper, not the real exam.</b> You take the real one in your own account on <a href="https://eitca.org/?p=104546" target="_blank" rel="noopener noreferrer">eitca.org <span aria-hidden="true">↗</span></a>.</p><div class="btnrow" id="examGo"></div></div></div>');
  pal = document.querySelector(".pal"); palBubble = document.getElementById("palBubble"); palGw = pal.querySelector(".palgw");
  if(opts.tip) tipFor = () => opts.tip;
  document.getElementById("palBtn").onclick = () => {
    const t = tipFor();
    bounce([palGw], "hop"); MS.mood("wow", 1500);
    MS.say(t || MS.pick(["Hello! Tap me any time for a tip.","I'm a little weight. Every model is full of us.","Scroll down: there's more to discover."]), t ? "Tip" : "", 6000);
  };
  setInterval(() => { if(document.hidden) return; const n = idleNudge && idleNudge(); if(n){ MS.mood("think", 3000); MS.say(n, "Stuck?", 6000); } }, 5000);

  /* glossary list */
  const gList = document.getElementById("glossList"), gFind = document.getElementById("glossFind"), gKeys = Object.keys(GLOSS).sort((a,b) => a.localeCompare(b, "en", {sensitivity:"base"}));
  let gTools = false;
  function drawGloss(){
    const q = gFind.value.trim().toLowerCase(), al = Object.keys(ALIAS).filter(a => q && a.toLowerCase().indexOf(q) >= 0).map(a => ALIAS[a]);
    const ks = gKeys.filter(k => (!gTools || TOOLS.has(k)) && (!q || k.toLowerCase().indexOf(q) >= 0 || al.indexOf(k) >= 0));
    gList.innerHTML = ks.map(k => '<dt>'+k.charAt(0).toUpperCase()+k.slice(1)+(TOOLS.has(k) ? ' <span class="tl-mark">Tool</span>' : '')+'</dt><dd>'+GLOSS[k]+'</dd>').join("");
    document.getElementById("glossN").textContent = ks.length ? ks.length+(gTools ? " tools" : " words")+(gTools && !q ? ". Each says what it is, what it's for and, if it changed, its name today." : "") : gTools ? "No tool with that name. Press All to look through every word." : "Nothing found. Try a shorter word.";
  }
  gFind.oninput = drawGloss;
  document.querySelectorAll(".gl-bar .seg button").forEach(x => x.onclick = () => { gTools = x.dataset.g === "tools"; document.querySelectorAll(".gl-bar .seg button").forEach(y => y.setAttribute("aria-pressed", y === x)); drawGloss(); });
  drawGloss();
  document.getElementById("btnGloss").onclick = () => openModal("scrimGloss");

  /* which exam is this for? Any element with data-exam opens it */
  document.querySelectorAll("[data-exam]").forEach(b => b.onclick = () => MS.whichExam());

  /* reset */
  const resetHTML = '<p>This clears your exam tracker, your practice scores, your streak and your lesson progress on this device. It can\'t be undone.</p>'+
    '<div class="btnrow"><button class="btn" id="resetYes">Clear everything</button><button class="btn ghost" data-close>Cancel</button></div>';
  document.getElementById("btnReset").onclick = () => {
    const rb = document.getElementById("resetBody"); rb.innerHTML = resetHTML;
    document.getElementById("resetYes").onclick = () => {
      MS.clearAll();
      rb.innerHTML = '<p>All cleared. You\'re back at the start.</p><div class="btnrow"><button class="btn" id="resetOk">OK</button></div>';
      document.getElementById("resetOk").onclick = () => { window.scrollTo(0,0); location.reload(); };
      document.getElementById("resetOk").focus();
    };
    openModal("scrimReset");
  };
  document.querySelectorAll(".scrim").forEach(s => s.addEventListener("click", e => {
    if(e.target === s || e.target.closest("[data-close]")){ if(s.id === "scrimReset" && document.getElementById("resetOk")) location.reload(); else closeModal(s); }
  }));
};
/* go: optional, runs after "Start the clock" */
MS.whichExam = function(go){
  const r = document.getElementById("examGo"); r.innerHTML = go ? '<button class="btn" id="examStart">Start the clock</button><button class="btn ghost" data-close>Not yet</button>' : '<button class="btn" data-close>Got it</button>';
  openModal("scrimExam"); r.querySelector("button").focus();
  if(go) document.getElementById("examStart").onclick = () => { closeModal(document.getElementById("scrimExam")); go(); };
};
let idleNudge = null;
let lastFocus = null;
function openModal(id){ lastFocus = document.activeElement; const s = document.getElementById(id); s.classList.add("on"); const f = s.querySelector("button"); f && f.focus(); }
function closeModal(s){ s.classList.remove("on"); lastFocus && lastFocus.focus(); }

/* glossary popups */
let pop = null;
function closePop(){ if(pop){ pop.remove(); pop = null; } }
document.addEventListener("click", e => {
  const g = e.target.closest(".gl, .livetag");
  if(g){
    e.stopPropagation(); e.preventDefault();
    const again = pop && pop.from === g; closePop(); if(again) return;
    pop = document.createElement("div"); pop.className = "pop"; pop.setAttribute("role","tooltip"); pop.from = g;
    const t = g.dataset.term, L = LIVE[g.dataset.live];
    pop.innerHTML = L ? '<b>'+L[0]+'</b><p>'+L[1]+'</p><ul>'+L[2].map(x => '<li>'+x+'</li>').join("")+'</ul>'+(g.dataset.toy ? '<p>'+TOY[g.dataset.toy]+'</p>' : '')+'<p class="lsafe"><b>Safe to try:</b> it runs only in your own browser. <a href="about.html#safe" target="_blank" rel="noopener">Is it safe to use?</a></p>' :
      '<b>'+t.charAt(0).toUpperCase()+t.slice(1)+'</b>'+(GLOSS[t] || "");
    document.body.appendChild(pop);
    const r = g.getBoundingClientRect(), w = Math.min(L ? 420 : 320, window.innerWidth-24);
    pop.style.width = w+"px"; if(L) pop.classList.add("wide");
    pop.style.left = Math.max(12, Math.min(window.innerWidth-w-12, r.left + window.scrollX)) + "px";
    pop.style.top = (r.bottom + window.scrollY + 8) + "px";
    return;
  }
  if(pop && !e.target.closest(".pop")) closePop();
}, true);
document.addEventListener("keydown", e => { if(e.key === "Escape"){ closePop(); document.querySelectorAll(".scrim.on").forEach(closeModal); } });

/* ---------- Lesson framework: one scrolling page, parts unlock in order ---------- */
MS.lesson = function(cfg){
  const KEY = MS.progressKey(cfg.id);
  const units = cfg.units;
  const saved = MS.load(KEY, {});
  if(saved.total && saved.total !== cfg.units.length){ saved.done = []; } /* the lesson changed shape: start its parts again */
  const state = Object.assign({done:[], skip:[], pal:1}, saved); if(!Array.isArray(state.skip)) state.skip = [];
  state.total = units.length;
  growth = state.pal || 1; if(palGw) palGw.style.transform = "scale("+growth+")";
  growthSink = g => { state.pal = +g.toFixed(2); persist(); };
  const main = document.querySelector("main");
  main.insertAdjacentHTML("beforeend",
    '<div class="progress" id="progress" aria-hidden="true"></div><div class="goon" id="goon" hidden></div><div id="units"></div>'+
    '<div class="locked" id="locked" aria-live="polite">🔒 <span id="lockedTxt"></span> <button class="btn small ghost" id="lockSkip" type="button"></button></div>'+
    '<div class="card finish" id="finish" hidden>'+MS.gw(90,"unit-gw")+'<h2>'+cfg.finishTitle+'</h2><p>'+cfg.finishText+'</p></div>'+
    '<nav class="lessonnav card" aria-label="Lessons" style="padding:14px 18px;margin-top:22px">'+
      '<span class="prev">'+(cfg.prev ? '<a href="'+cfg.prev.href+'">← '+cfg.prev.label+'</a>' : '')+'</span>'+
      '<span class="home"><a href="index.html">Course home</a></span>'+
      '<span class="next">'+(cfg.next ? (cfg.next.href ? '<a href="'+cfg.next.href+'">'+cfg.next.label+' →</a>' : '<span class="soon">'+cfg.next.label+' (coming soon)</span>') : '')+'</span>'+
    '</nav>');
  const unitsEl = document.getElementById("units"), finishEl = document.getElementById("finish");
  const secs = [];
  /* a link to one part (#part-5) opens the parts up to that one, for this visit only: they aren't ticked or saved (v1.35) */
  const link = cfg.open ? 0 : Math.min(units.length, Math.max(1, +(/^#part-(\d+)$/.exec(location.hash) || [])[1] || 1)) - 1;
  const firstOpen = () => { const k = units.findIndex((u,i) => i >= link && state.done.indexOf(i) < 0 && state.skip.indexOf(i) < 0); return k < 0 ? units.length : k; };
  function persist(){ MS.save(KEY, state); }
  function doneFor(i){
    return function(){
      if(state.done.indexOf(i) < 0){
        state.done.push(i); persist(); MS.markDay();
        unlock(true);
        if(state.done.length === units.length){ finishEl.hidden = false; setTimeout(() => { MS.confetti(); MS.mood("happy"); MS.say(cfg.finishSay || "Lesson complete. Well done!"); }, 400); }
      }
      secs[i].classList.add("isdone"); drawProgress();
    };
  }
  function unlock(animate){
    const upto = firstOpen();
    secs.forEach((sec,i) => {
      const show = cfg.open || i <= upto; /* open:true = nothing is locked (exam sprint) */
      if(show && sec.hidden){ sec.hidden = false; if(animate){ sec.classList.add("new"); const h = sec.querySelector("h2"); MS.mood("wow", 1800); MS.say(MS.pick(["Part "+(i+1)+" is open","New part","Next up: part "+(i+1)])+(h ? ': '+h.textContent+(/[?!.]$/.test(h.textContent.trim()) ? '' : '.') : '.')+" Scroll down."); } }
      if(!show) sec.hidden = true;
    });
    const lk = document.getElementById("locked");
    lk.hidden = cfg.open || upto >= units.length - 1;
    document.getElementById("lockedTxt").textContent = "Part "+Math.min(upto+2, units.length)+" opens when you finish part "+(upto+1)+".";
    document.getElementById("lockSkip").textContent = "Open part "+Math.min(upto+2, units.length)+" anyway";
  }
  function drawProgress(){
    const p = document.getElementById("progress"); p.innerHTML = "";
    const next = firstOpen();
    units.forEach((u,i) => {
      const s = document.createElement("i");
      if(state.done.indexOf(i) >= 0) s.className = "done"; else if(i === next) s.className = "now";
      s.title = "Go to part "+(i+1);
      s.onclick = () => { if(!secs[i].hidden) secs[i].scrollIntoView({behavior:"smooth", block:"start"}); else MS.say("Finish part "+(firstOpen()+1)+" first."); };
      p.appendChild(s);
    });
  }
  /* a part that asks the learner to do something gets a Reset at the bottom (v1.21), unless it already has one: sorts, orderings, exam practice */
  const canReset = sec => { const tag = sec.querySelector(".tag"); if(!tag || /^(Case file|Exam practice|Practice)/.test(tag.textContent)) return false;
    if(sec.querySelector(".srt-rst, .ord-rst") && !sec.querySelector(".pybox, .whole")) return false;
    return [...sec.querySelectorAll('button, input, select, canvas, [role="button"], [tabindex="0"]')].some(b => !b.closest(".livetag, .gl, .bpic, .char")); };
  function make(i, old){
    const sec = document.createElement("section"); sec.className = "unitsec"; sec.id = "part-"+(i+1); sec.hidden = !old;
    if(state.done.indexOf(i) >= 0) sec.classList.add("isdone");
    if(old) old.replaceWith(sec); else unitsEl.appendChild(sec);
    secs[i] = sec; const ready = doneFor(i);
    units[i](sec, () => { if(secs[i] === sec) ready(); }); /* a part that was reset can't be finished by its old self */
    const card = sec.querySelector(".card"); if(card){ const n = document.createElement("span"); n.className = "unum"; n.textContent = (i+1)+" of "+units.length; card.insertBefore(n, card.firstChild);
      if(canReset(sec)){ const r = document.createElement("div"); r.className = "partrst"; r.innerHTML = '<button type="button" class="btn small ghost">Reset this part</button>'; card.append(r); r.firstChild.onclick = () => resetPart(i); } }
    return sec;
  }
  const linked = [];
  function resetPart(i){
    const sec = make(i, secs[i]); MS.autolink(sec, cfg.hold, new Set(linked[i]));
    if(sec.getBoundingClientRect().top < 90) sec.scrollIntoView({block:"start"});
    const h = sec.querySelector("h2"); if(h){ h.tabIndex = -1; h.focus({preventScroll:true}); }
    MS.mood("happy"); MS.say("Part "+(i+1)+" is back at the start."+(state.done.indexOf(i) >= 0 ? " You keep your tick." : ""));
  }
  units.forEach((fn,i) => make(i));
  MS.autolink(unitsEl, cfg.hold);
  secs.forEach((s,i) => { linked[i] = [...s.querySelectorAll(".gl.auto")].map(b => b.dataset.term); });
  finishEl.hidden = state.done.length < units.length;
  /* the override: open the next part without finishing this one (it stays unticked, and you can come back to it) */
  document.getElementById("lockSkip").onclick = () => { const k = firstOpen(); if(k >= units.length - 1) return;
    state.skip.push(k); persist(); unlock(true); drawProgress(); MS.say("Part "+(k+1)+" stays open, so you can come back to it."); };
  persist(); unlock(false); drawProgress();
  if(link > 0){ const go = () => secs[link].scrollIntoView({block:"start"}); requestAnimationFrame(go); addEventListener("load", go); }
  /* the part nearest the middle of the screen */
  const current = () => { let best = -1, bd = 1e9; secs.forEach((s,i) => { if(s.hidden) return; const r = s.getBoundingClientRect(); const d = Math.abs(r.top + Math.min(r.height, innerHeight)/2 - innerHeight/2); if(d < bd && r.bottom > 60 && r.top < innerHeight){ bd = d; best = i; } }); return best; };
  tipFor = () => { const i = current(); return i >= 0 && cfg.tips && cfg.tips[i] ? cfg.tips[i] : null; };
  const nudged = new Set();
  idleNudge = () => {
    const i = current();
    if(i < 0 || state.done.indexOf(i) >= 0 || nudged.has(i) || Date.now() - lastAct < 30000) return null;
    if(!secs[i].querySelector(".opt:not(:disabled), .pool .chip, .ord-chk:not(:disabled), .st-n:not(:disabled), .tile:not(.seen), input[type=range]")) return null;
    nudged.add(i); return "Tap me for a hint on this part.";
  };
  if(!link && state.done.length && state.done.length < units.length){
    /* the page stays at the top; going on is the learner's choice */
    const k = firstOpen() < units.length ? firstOpen() : units.findIndex((u,i) => state.done.indexOf(i) < 0), g = document.getElementById("goon");
    if(k > 0){ g.innerHTML = '<button type="button" class="btn small">Go on with part '+(k+1)+' <span aria-hidden="true">↓</span></button>'; g.hidden = false; g.firstChild.onclick = () => { secs[k].scrollIntoView({behavior:"smooth", block:"start"}); }; }
  }
  setTimeout(() => MS.say(state.done.length === units.length ? "Welcome back! You've finished this lesson." : state.done.length ? "Welcome back! The button at the top takes you to where you stopped." : (cfg.welcome || "Hello! Let's begin.")), 600);
};

/* After Check: the box shows what YOU ticked (✓ right, ✗ wrong); a right answer you missed stays unticked, dashed, labelled "Missed". */
function markOpt(x, correct, ticked, single){
  const box = x.querySelector(".box"), ex = x.querySelector(".expl");
  if(correct && ticked){ x.classList.add("right"); box.textContent = "✓"; ex.insertAdjacentHTML("afterbegin", single ? '<b class="lab ok">Your answer: right.</b> ' : '<b class="lab ok">You ticked it: right.</b> '); }
  else if(correct){ x.classList.add("missed"); box.textContent = ""; ex.insertAdjacentHTML("afterbegin", single ? '<b class="lab miss">This was the right answer.</b> ' : '<b class="lab miss">Missed: this one was right too.</b> '); }
  else if(ticked){ x.classList.add("wrong"); box.textContent = "✗"; ex.insertAdjacentHTML("afterbegin", single ? '<b class="lab bad">Your answer: not this one.</b> ' : '<b class="lab bad">You ticked it: wrong.</b> '); }
  else { box.textContent = ""; }
}
MS.markOpt = markOpt;
MS.legend = '<p class="legend"><span class="lg ok">✓ ticked and right</span><span class="lg miss">dashed: right, but not ticked</span><span class="lg bad">✗ ticked but wrong</span></p>';

/* ---------- Multiple choice (single or tick-all-that-apply) ---------- */
MS.mcq = function(host, q, onDone){
  const multi = !!q.multi;
  const box = document.createElement("div");
  box.innerHTML = '<p><b>'+q.q+'</b>'+(multi ? ' <span class="hint">Tick all that apply.</span>' : '')+'</p><div class="opts"></div><div class="btnrow"><button class="btn small chk" disabled>Check</button></div><div class="res"></div>';
  host.appendChild(box);
  const opts = box.querySelector(".opts"), chk = box.querySelector(".chk"), res = box.querySelector(".res");
  const sel = new Set();
  q.options.forEach((o,i) => {
    const b = document.createElement("button");
    b.className = "opt"+(multi?" multi":""); b.setAttribute("aria-pressed","false");
    b.innerHTML = '<span class="box"></span><span><span class="otxt">'+o.t+'</span><span class="expl" hidden>'+o.e+'</span></span>';
    b.onclick = () => {
      if(multi){ sel.has(i) ? sel.delete(i) : sel.add(i); } else { sel.clear(); sel.add(i); }
      opts.querySelectorAll(".opt").forEach((x,j) => { const on = sel.has(j); x.classList.toggle("sel", on); x.setAttribute("aria-pressed", on); x.querySelector(".box").textContent = on ? "✓" : ""; });
      chk.disabled = sel.size === 0;
    };
    opts.appendChild(b);
  });
  chk.onclick = () => {
    let allRight = true;
    opts.querySelectorAll(".opt").forEach((x,j) => {
      const correct = q.options[j].ok, ticked = sel.has(j);
      if(correct !== ticked) allRight = false;
      x.disabled = true; x.classList.remove("sel");
      x.querySelector(".expl").hidden = false;
      markOpt(x, correct, ticked, !multi);
    });
    chk.remove();
    res.innerHTML = (multi && !allRight ? MS.legend : '')+'<div class="verdict '+(allRight?"ok":"no")+'">'+(allRight ? "Correct." : (multi ? "Not this time: no mark." : "Not quite."))+
      (q.after ? '<span>'+q.after+'</span>' : '')+'</div>';
    MS.react(allRight);
    onDone && onDone(allRight);
  };
  return box;
};

/* ---------- Sort into columns (drag by ⋮⋮, or tap card then column) ---------- */
MS.sort = function(host, cfg, onDone){
  const n = cfg.columns.length;
  host.insertAdjacentHTML("beforeend",
    '<div class="pool" aria-label="To sort"></div><div class="cols" data-n="'+n+'" style="--n:'+n+'"></div>'+
    '<div class="btnrow"><button class="btn small srt-chk" disabled>Check</button><button class="btn small ghost srt-rst">Reset</button></div><div class="srt-res"></div>');
  const pool = host.querySelector(".pool"), cols = host.querySelector(".cols"), res = host.querySelector(".srt-res");
  if(cfg.layout) cols.classList.add(cfg.layout); /* e.g. "pyrd": the columns stack as a pyramid (v1.9) */
  const chkBtn = host.querySelector(".srt-chk");
  let picked = null, checked = false;
  cfg.columns.forEach(c => {
    const col = document.createElement("div"); col.className = "col"; col.dataset.g = c.id; col.style.setProperty("--c", c.c);
    col.innerHTML = '<h3>'+c.name+(c.hint ? '<small>'+c.hint+'</small>' : '')+'</h3><div class="drop" tabindex="0" role="button" aria-label="Place in '+c.name+'"></div>';
    const drop = col.querySelector(".drop");
    const place = () => { drop.appendChild(picked); unpick(); update(); };
    drop.onclick = e => { if(picked && e.target === drop) place(); };
    drop.onkeydown = e => { if((e.key==="Enter"||e.key===" ") && picked){ e.preventDefault(); place(); } };
    cols.appendChild(col);
  });
  function unpick(){ if(picked) picked.classList.remove("picked"); picked = null; }
  function update(){ chkBtn.disabled = pool.children.length > 0 || checked; }
  function fill(){
    pool.innerHTML = ""; cols.querySelectorAll(".drop").forEach(d => d.innerHTML = "");
    MS.shuffle(cfg.items.slice()).forEach(it => {
      const b = document.createElement("button"); b.className = "chip"; b.dataset.col = it.col;
      b.innerHTML = '<span class="grip" aria-hidden="true" title="Drag to move">⋮⋮</span><span>'+it.t+'</span>';
      const grip = b.querySelector(".grip");
      grip.addEventListener("pointerdown", e => {
        if(checked) return;
        e.preventDefault();
        const sx = e.clientX, sy = e.clientY; let ghost = null, over = null, moved = false, lx = sx, ly = sy, raf = 0, been = false, slot = null;
        /* v1.16: the dragged copy takes the size it will have where it lands (every column, right or wrong), and a dashed slot shows the place */
        const sizeIn = z => { const c = b.cloneNode(true); c.classList.remove("lifted","picked"); c.style.visibility = "hidden"; z.appendChild(c); const r = [c.offsetWidth, c.offsetHeight]; c.remove(); return r; };
        const drops = [...cols.querySelectorAll(".drop")];
        const fit = w => { ghost.style.width = w + "px"; };
        const follow = () => { ghost.style.left = (lx - 18) + "px"; ghost.style.top = (ly - ghost.offsetHeight/2) + "px"; };
        const land = z => {
          if(slot){ slot.remove(); slot = null; }
          if(!z || !ghost) return;
          if(z === pool){ if(been) fit(sizeIn(pool)[0]); return; }
          been = true; const r = sizeIn(z); fit(r[0]);
          if(b.parentElement !== z){ slot = document.createElement("div"); slot.className = "srt-slot"; slot.setAttribute("aria-hidden","true"); slot.style.height = r[1] + "px"; slot.style.width = r[0] + "px"; z.appendChild(slot); }
        };
        const hover = () => {
          const hit = document.elementFromPoint(lx, ly);
          let z = hit && (hit.closest(".col .drop") || hit.closest(".pool"));
          if(!z && hit && hit.closest(".col")) z = hit.closest(".col").querySelector(".drop");
          if(z && !host.contains(z)) z = null;
          if(z !== over){ if(over) over.classList.remove("hot"); over = z; if(over) over.classList.add("hot"); land(z); }
        };
        const edge = () => { const d = ly < 80 ? -12 : (ly > window.innerHeight - 80 ? 12 : 0); if(d){ window.scrollBy(0, d); hover(); } follow(); raf = requestAnimationFrame(edge); };
        const move = ev => {
          lx = ev.clientX; ly = ev.clientY;
          if(!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
          if(!moved){
            moved = true; unpick();
            ghost = b.cloneNode(true); ghost.classList.add("ghost"); ghost.style.width = b.offsetWidth + "px";
            document.body.appendChild(ghost); b.classList.add("lifted"); document.body.classList.add("dragging-on");
            void ghost.offsetWidth; fit(Math.min(...drops.map(d => sizeIn(d)[0])));
            raf = requestAnimationFrame(edge);
          }
          hover(); follow();
        };
        const up = () => {
          document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
          if(!moved) return;
          cancelAnimationFrame(raf); if(slot){ slot.remove(); slot = null; } ghost.remove(); b.classList.remove("lifted"); document.body.classList.remove("dragging-on");
          if(over){ over.classList.remove("hot"); over.appendChild(b); update(); }
          b.dataset.dragged = "1"; setTimeout(() => { delete b.dataset.dragged; }, 80);
        };
        document.addEventListener("pointermove", move); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
      b.onclick = () => {
        if(checked || b.dataset.dragged) return;
        if(picked && picked !== b && b.parentElement !== pool){ b.parentElement.appendChild(picked); unpick(); update(); return; }
        if(b.parentElement !== pool){ pool.appendChild(b); unpick(); update(); return; }
        if(picked === b){ unpick(); return; }
        unpick(); picked = b; b.classList.add("picked");
      };
      pool.appendChild(b);
    });
    checked = false; res.innerHTML = ""; update();
  }
  host.querySelector(".srt-rst").onclick = fill;
  chkBtn.onclick = () => {
    checked = true; let wrong = 0;
    cols.querySelectorAll(".col").forEach(col => col.querySelectorAll(".chip").forEach(ch => {
      const ok = ch.dataset.col === col.dataset.g; ch.classList.add(ok ? "right" : "wrong");
      if(!ok){ wrong++; const c = cfg.columns.find(x => x.id === ch.dataset.col); ch.lastChild.insertAdjacentHTML("beforeend", '<small class="should">→ belongs in '+c.name+'</small>'); }
    }));
    res.innerHTML = '<div class="verdict '+(wrong?"no":"ok")+'">'+(wrong ? wrong+" in the wrong place. Press Reset to try again, or read on." : (cfg.allRight || "All in the right place."))+
      (cfg.notesIntro ? '<span>'+cfg.notesIntro+'</span>' : '')+'</div>'+
      (cfg.notes ? '<ul class="notes">'+cfg.notes.map(x => '<li>'+x+'</li>').join("")+'</ul>' : '')+(cfg.after || "");
    MS.react(!wrong); update(); onDone && onDone(!wrong);
  };
  fill();
};

/* ---------- Put in order (drag by ⋮⋮, or ▲▼) ---------- */
MS.order = function(host, cfg, onDone){
  host.insertAdjacentHTML("beforeend", '<ol class="olist"></ol><div class="btnrow"><button class="btn small ord-chk">Check</button><button class="btn small ghost ord-rst">Reset</button></div><div class="ord-res"></div>');
  const ol = host.querySelector(".olist"), res = host.querySelector(".ord-res"), chk = host.querySelector(".ord-chk");
  const N = cfg.items.length; let order;
  function start(){ do { order = MS.shuffle([...Array(N).keys()]); } while(order.every((v,i) => v === i)); ol.classList.remove("checked"); res.innerHTML = ""; chk.disabled = false; draw(); }
  function draw(){
    ol.innerHTML = "";
    order.forEach((k,i) => {
      const li = document.createElement("li"); li.className = "oitem"; li.dataset.k = k;
      li.innerHTML = '<span class="ogrip" aria-hidden="true" title="Drag to move">⋮⋮</span><span class="num">'+(i+1)+'</span><span class="otext">'+cfg.items[k][0]+'<small>'+(cfg.items[k][1]||"")+'</small></span>'+
        '<span class="arrows"><button class="mv" aria-label="Move up" '+(i===0?"disabled":"")+'>▲</button><button class="mv" aria-label="Move down" '+(i===N-1?"disabled":"")+'>▼</button></span>';
      const [upB, dnB] = li.querySelectorAll(".mv");
      upB.onclick = () => { [order[i-1],order[i]] = [order[i],order[i-1]]; draw(); ol.children[i-1].querySelector(".mv").focus(); };
      dnB.onclick = () => { [order[i+1],order[i]] = [order[i],order[i+1]]; draw(); const m = ol.children[i+1].querySelectorAll(".mv"); m[1].disabled ? m[0].focus() : m[1].focus(); };
      li.querySelector(".ogrip").addEventListener("pointerdown", e => {
        if(ol.classList.contains("checked")) return;
        e.preventDefault();
        li.classList.add("dragging"); document.body.classList.add("dragging-on");
        const move = ev => {
          const y = ev.clientY; let before = null;
          for(const it of ol.children){ if(it === li) continue; const r = it.getBoundingClientRect(); if(y < r.top + r.height/2){ before = it; break; } }
          if(before !== li.nextSibling) ol.insertBefore(li, before);
          if(y < 70) window.scrollBy(0, -14); else if(y > window.innerHeight - 70) window.scrollBy(0, 14);
        };
        const up = () => {
          document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
          document.body.classList.remove("dragging-on");
          order = [...ol.children].map(x => +x.dataset.k); draw();
        };
        document.addEventListener("pointermove", move); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
      ol.appendChild(li);
    });
  }
  host.querySelector(".ord-rst").onclick = start;
  chk.onclick = () => {
    let right = 0;
    [...ol.children].forEach((li,i) => { const ok = order[i] === i; if(ok) right++; li.classList.add(ok ? "right" : "wrong"); li.querySelectorAll(".mv").forEach(m => m.disabled = true); });
    ol.classList.add("checked"); chk.disabled = true;
    const all = right === N;
    res.innerHTML = '<div class="verdict '+(all?"ok":"no")+'">'+(all ? (cfg.allRight || "That's the order.") : right+" of "+N+" in place. Press Reset to try again.")+
      (cfg.feedback ? '<span>'+cfg.feedback+'</span>' : '')+'</div>'+
      (all ? '' : '<p style="margin:12px 0 4px"><b>The right order:</b></p><ol class="rightorder">'+cfg.items.map(x => '<li><b>'+x[0]+'</b>'+(x[1] ? ' <span class="hint">'+x[1]+'</span>' : '')+'</li>').join("")+'</ol>')+(cfg.after || "");
    MS.react(all); onDone && onDone(all);
  };
  start();
};

/* ---------- Explore tiles (open every tile to finish) ---------- */
MS.tiles = function(host, cfg, onAll){
  host.insertAdjacentHTML("beforeend", '<div class="tiles"></div><p class="hint tl-left"></p>');
  const t = host.querySelector(".tiles"), left = host.querySelector(".tl-left"), seen = new Set();
  cfg.tiles.forEach((x,i) => {
    const b = document.createElement("button"); b.className = "tile"; b.style.setProperty("--c", x.c || "var(--brand)"); b.setAttribute("aria-expanded","false");
    b.innerHTML = '<span class="tick">✓</span>'+(x.code ? '<span class="code">'+x.code+'</span>' : '')+'<b>'+x.title+'</b><div class="more">'+x.body+'</div>';
    b.onclick = e => { if(e.target.closest(".gl")) return; const o = b.classList.toggle("open"); b.setAttribute("aria-expanded", o); b.classList.add("seen"); seen.add(i); count(); };
    t.appendChild(b);
  });
  let fired = false;
  function count(){ const n = cfg.tiles.length - seen.size; left.textContent = n ? n+" still to open." : "All "+cfg.tiles.length+" opened."; if(!n && !fired){ fired = true; onAll && onAll(); } }
  count();
};

/* ---------- Tabs (open every tab to finish) ---------- */
MS.tabs = function(host, tabsData, onAll){
  host.insertAdjacentHTML("beforeend", '<div class="tabs" role="tablist"></div><div class="tabpanel" role="tabpanel"></div>');
  const seen = new Set(), tabs = host.querySelector(".tabs"), panel = host.querySelector(".tabpanel");
  let fired = false;
  tabsData.forEach(([name, items], i) => {
    const b = document.createElement("button"); b.className = "tabbtn"; b.setAttribute("role","tab"); b.textContent = name;
    b.onclick = () => {
      tabs.querySelectorAll(".tabbtn").forEach(x => x.setAttribute("aria-selected","false"));
      b.setAttribute("aria-selected","true"); b.classList.add("seen"); seen.add(i);
      panel.innerHTML = '<ul>'+items.map(x => '<li>'+x+'</li>').join("")+'</ul>';
      if(seen.size === tabsData.length && !fired){ fired = true; onAll && onAll(); }
    };
    tabs.appendChild(b);
  });
  tabs.firstChild.click();
};

/* ---------- Step-by-step reveal (Back / Next), used by the visuals ---------- */
MS.stepper = function(host, cfg, onEnd){
  host.insertAdjacentHTML("beforeend", MS.sayBox('<span class="st-cap"></span>', "stepcap")+
    '<div class="stepnav"><span class="count st-cnt"></span><button class="btn small ghost st-b">← Back</button><button class="btn small st-n">Next →</button></div>');
  const cap = host.querySelector(".st-cap"), cnt = host.querySelector(".st-cnt"), bb = host.querySelector(".st-b"), nb = host.querySelector(".st-n");
  let step = 0, ended = false;
  function render(){
    cap.innerHTML = cfg.caps[step];
    cnt.textContent = "Step "+(step+1)+" of "+cfg.caps.length;
    bb.disabled = step === 0;
    nb.textContent = step === cfg.caps.length-1 ? (cfg.lastLabel || "Done") : "Next →";
    nb.disabled = ended && step === cfg.caps.length-1 && !cfg.replay;
    cfg.show(step);
  }
  bb.onclick = () => { if(step > 0){ step--; render(); } };
  nb.onclick = () => {
    if(step < cfg.caps.length-1){ step++; render(); }
    else if(!ended){ ended = true; nb.disabled = true; onEnd && onEnd(); }
  };
  render();
};

/* ---------- Choose your way through steps (v1.7): each step has options; a wrong one explains, the right one moves on ----------
   cfg: {steps:[{q, opts:[{t, ok, e}], after}], end (html)} */
MS.chooser = function(host, cfg, onDone){
  host.insertAdjacentHTML("beforeend", '<ol class="chooser"></ol><div class="ch-end"></div>');
  const ol = host.querySelector(".chooser"), endEl = host.querySelector(".ch-end");
  function step(i){
    if(i >= cfg.steps.length){ if(cfg.end) endEl.innerHTML = cfg.end; MS.react(true, "All the way through!"); onDone && onDone(); return; }
    const s = cfg.steps[i], li = document.createElement("li"); li.className = "ch-step";
    li.innerHTML = '<p class="ch-q"><b>'+s.q+'</b></p><div class="ch-opts"></div><p class="ch-fb" aria-live="polite"></p>';
    const opts = li.querySelector(".ch-opts"), fb = li.querySelector(".ch-fb");
    MS.shuffle(s.opts.slice()).forEach(o => {
      const b = document.createElement("button"); b.className = "btn small ghost ch-opt"; b.innerHTML = o.t;
      b.onclick = () => {
        if(o.ok){
          opts.querySelectorAll("button").forEach(x => { x.disabled = true; if(x !== b) x.classList.add("ch-off"); });
          b.classList.add("ch-right"); fb.className = "ch-fb ok"; fb.innerHTML = '✓ '+(o.e || "Right.")+(s.after ? ' '+s.after : '');
          li.classList.add("done"); MS.mood("happy"); setTimeout(() => step(i+1), 250);
        } else {
          b.disabled = true; b.classList.add("ch-wrong"); fb.className = "ch-fb no"; fb.innerHTML = '✗ '+o.e; MS.react(false, "Not that one. Read why, then pick again.", -.02);
        }
      };
      opts.appendChild(b);
    });
    ol.appendChild(li);
  }
  step(0);
};

/* ---------- Exam practice: tick all that apply, scored all or nothing ---------- */
MS.practice = function(host, cfg, onDone){
  const KEY = "modelschool:"+cfg.id+":practice";
  const store = MS.load(KEY, {});
  const N = cfg.questions.length;
  host.insertAdjacentHTML("beforeend", '<div class="pr-qs"></div><div class="btnrow"><button class="btn pr-chk" disabled>Check my answers</button><span class="hint pr-hint"></span></div><div class="pr-res"></div>');
  const qsEl = host.querySelector(".pr-qs"), chk = host.querySelector(".pr-chk"), hint = host.querySelector(".pr-hint"), res = host.querySelector(".pr-res");
  let sels, orders, checked = false;
  function build(){
    sels = cfg.questions.map(() => new Set());
    orders = cfg.questions.map(q => MS.shuffle([...Array(q.options.length).keys()]));
    qsEl.innerHTML = ""; res.innerHTML = ""; checked = false;
    cfg.questions.forEach((q, qi) => {
      const d = document.createElement("div"); d.className = "pq";
      d.innerHTML = '<div class="qn">Question '+(qi+1)+' of '+N+'</div><p><b>'+q.q+'</b> <span class="hint">Tick all that apply.</span></p><div class="opts"></div><div class="qres" hidden></div>';
      const opts = d.querySelector(".opts");
      orders[qi].forEach(oi => {
        const o = q.options[oi];
        const b = document.createElement("button"); b.className = "opt multi"; b.dataset.oi = oi; b.setAttribute("aria-pressed","false");
        b.innerHTML = '<span class="box"></span><span><span class="otxt">'+o.t+'</span><span class="expl" hidden>'+o.e+'</span></span>';
        b.onclick = () => {
          if(checked) return;
          const s = sels[qi]; s.has(oi) ? s.delete(oi) : s.add(oi);
          const on = s.has(oi); b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on); b.querySelector(".box").textContent = on ? "✓" : "";
          ready();
        };
        opts.appendChild(b);
      });
      if(q.after){ d.insertAdjacentHTML("beforeend", '<div class="say pr-after" hidden><span class="mini unit-gw">'+MS.gw(40)+'</span><p><b>Gewichtje:</b> '+q.after+'</p></div>'); }
      qsEl.appendChild(d);
    });
    chk.hidden = false; ready();
  }
  function ready(){
    const missing = sels.filter(s => s.size === 0).length;
    chk.disabled = missing > 0;
    hint.textContent = missing ? "Answer all "+N+" to check ("+missing+" to go)." : "";
  }
  chk.onclick = () => {
    checked = true; let score = 0;
    [...qsEl.children].forEach((d, qi) => {
      const q = cfg.questions[qi]; let ok = true;
      d.querySelectorAll(".opt").forEach(b => {
        const oi = +b.dataset.oi, correct = q.options[oi].ok, ticked = sels[qi].has(oi);
        if(correct !== ticked) ok = false;
        b.disabled = true; b.classList.remove("sel");
        b.querySelector(".expl").hidden = false;
        markOpt(b, correct, ticked);
      });
      if(ok) score++;
      if(!ok) d.querySelector(".qres").insertAdjacentHTML("afterend", MS.legend);
      const r = d.querySelector(".qres"); r.hidden = false; r.className = "qres "+(ok?"ok":"no"); r.textContent = ok ? "✓ Mark scored." : "✗ No mark: every tick has to be right.";
      const a = d.querySelector(".pr-after"); if(a) a.hidden = false;
    });
    chk.hidden = true; hint.textContent = "";
    const pass = score >= cfg.passAt;
    if(store.first === undefined){ store.first = score; }
    store.best = Math.max(store.best || 0, score); store.total = N; MS.save(KEY, store);
    const msg = score === N ? cfg.msgFull : (pass ? cfg.msgPass : cfg.msgFail);
    res.innerHTML = '<div class="score '+(pass?"ok":"no")+'" aria-live="polite"><b>'+score+' of '+N+'</b>'+msg+
      '<p class="small" style="margin:8px 0 0">Your first attempt: '+store.first+' of '+N+'. Best: '+store.best+' of '+N+'. Saved on this device only.</p></div>'+
      '<div class="btnrow" style="justify-content:center"><button class="btn ghost small pr-again">Try again</button></div>';
    res.querySelector(".pr-again").onclick = () => { build(); host.scrollIntoView({behavior:"smooth", block:"start"}); };
    MS.react(pass, score === N ? "Full marks! A little dance for you." : (pass ? "A pass at exam pace. Look how I've grown!" : "Not yet. Read the explanations, then try again."), (score - N/2) * .02);
    if(score === N) MS.confetti();
    onDone && onDone(score);
  };
  build();
};

/* ---------- Exam tracker (12 certificates, saved on this device) ---------- */
MS.tracker = function(host, opts){
  opts = opts || {};
  const KEY = "modelschool:tracker";
  const tr = MS.load(KEY, {});
  let groups = "";
  Object.entries(C.groups).forEach(([g,G]) => {
    groups += '<div class="tgroup" style="--c:'+G.c+'"><h4>'+G.name+'</h4>'+
      C.certs.filter(c => c.g === g).map(c => '<label class="tcheck"><input type="checkbox" data-id="'+c.id+'" '+(tr[c.id]?"checked":"")+'> <span><b>'+c.code+'</b> · '+c.name+' <small class="trk-s'+(c.id === "GCML" ? ' on">Lessons being built' : '">Planned')+'</small></span></label>').join("")+'</div>';
  });
  host.insertAdjacentHTML("beforeend", '<div class="tracker"'+(opts.noLine ? ' style="border:none;margin-top:0;padding-top:0"' : '')+'><h3 style="margin:0">Your exam tracker</h3><p class="hint" style="margin:2px 0 6px">Tick each certificate as you pass it. Saved on this device only.</p>'+
    '<div class="bar"><i class="tr-bar"></i></div><p class="tr-txt" style="margin:0 0 6px;font-weight:600"></p><p class="warn tr-warn" hidden>Your ticks won\'t be saved on this device.</p>'+groups+'</div>');
  function upd(){
    const n = Object.values(tr).filter(Boolean).length;
    host.querySelector(".tr-bar").style.width = (n/12*100)+"%";
    host.querySelector(".tr-txt").textContent = n+" of 12 passed";
    host.querySelector(".tr-warn").hidden = storageOK;
  }
  host.querySelectorAll(".tcheck input").forEach(cb => cb.onchange = () => {
    tr[cb.dataset.id] = cb.checked; MS.save(KEY, tr); upd();
    if(cb.checked){ MS.react(true, Object.values(tr).filter(Boolean).length === 12 ? "All twelve! Congratulations!" : "Another one passed. Well done!"); }
  });
  upd();
};
})();
