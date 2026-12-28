/* Model School: interaction widgets for the Duolingo + Brilliant redesign (pilot, Dec 2026).
   Loads after engine.js. Adds: MS.match, MS.buildLine, MS.guess, MS.flipcards;
   v1.9 (Lesson 14b): MS.bigPicture, MS.path, MS.timeline, MS.checklist;
   v1.11: MS.views, MS.wizard; v1.10 (Lesson 1): MS.spot; MS.path items take an optional desc. */
(function(){
"use strict";
const MS = window.MS;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- Match pairs: tap a left item, then its partner on the right ----------
   cfg: {pairs:[[left, right], ...], after (html)} */
MS.match = function(host, cfg, onDone){
  const n = cfg.pairs.length;
  const L = MS.shuffle(cfg.pairs.map((p,i) => ({t:p[0], i}))), R = MS.shuffle(cfg.pairs.map((p,i) => ({t:p[1], i})));
  host.insertAdjacentHTML("beforeend", '<div class="mp"><div class="mp-col mp-l">'+L.map(x => '<button class="mp-b" data-i="'+x.i+'">'+x.t+'</button>').join("")+'</div>'+
    '<div class="mp-col mp-r">'+R.map(x => '<button class="mp-b" data-i="'+x.i+'">'+x.t+'</button>').join("")+'</div></div><p class="mp-fb small" aria-live="polite">Tap a word on the left, then its match on the right.</p><div class="mp-after"></div>');
  const boxes = host.querySelectorAll(".mp"), box = boxes[boxes.length-1], fb = host.querySelectorAll(".mp-fb"), fbe = fb[fb.length-1];
  let sel = null, got = 0;
  box.querySelectorAll(".mp-l .mp-b").forEach(b => b.onclick = () => {
    if(b.disabled) return;
    box.querySelectorAll(".mp-l .mp-b").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = b;
  });
  box.querySelectorAll(".mp-r .mp-b").forEach(b => b.onclick = () => {
    if(b.disabled) return;
    if(!sel){ fbe.textContent = "First tap a word on the left."; return; }
    if(sel.dataset.i === b.dataset.i){
      [sel, b].forEach(x => { x.disabled = true; x.classList.remove("sel"); x.classList.add("ok"); });
      sel = null; got++; MS.mood("happy");
      fbe.textContent = got < n ? got+" of "+n+" matched." : "All "+n+" matched.";
      if(got === n){ MS.react(true, "All matched!"); const a = host.querySelectorAll(".mp-after"); if(cfg.after) a[a.length-1].innerHTML = cfg.after; onDone && onDone(); }
    } else {
      [sel, b].forEach(x => { x.classList.add("bad"); setTimeout(() => x.classList.remove("bad"), 600); });
      MS.react(false, "Not a pair. Try another.", -.02); fbe.textContent = "Not a pair. Try again.";
    }
  });
};

/* ---------- Build the line: tap tokens into place, like building a sentence ----------
   cfg: {answer:[tokens in order], extra:[wrong tokens], hint (html above), after (html), code:true, showAfter (misses before Show me, default 3)} */
MS.buildLine = function(host, cfg, onDone){
  const toks = MS.shuffle(cfg.answer.map((t,i) => ({t, k:"a"+i})).concat((cfg.extra || []).map((t,i) => ({t, k:"x"+i}))));
  host.insertAdjacentHTML("beforeend", '<div class="bld'+(cfg.code ? ' code' : '')+'"><div class="bld-ans" aria-label="Your line"><span class="bld-ph">Tap the pieces below to build the line.</span></div>'+
    '<div class="bld-bank">'+toks.map(x => '<button class="bld-t" data-k="'+x.k+'">'+esc(x.t)+'</button>').join("")+'</div>'+
    '<div class="btnrow"><button class="btn small bld-chk">Check</button><button class="btn small ghost bld-show" hidden>Show me</button></div><p class="bld-fb" aria-live="polite"></p><div class="bld-after"></div></div>');
  const root = host.querySelectorAll(".bld"), el = root[root.length-1];
  const ans = el.querySelector(".bld-ans"), bank = el.querySelector(".bld-bank"), fb = el.querySelector(".bld-fb");
  let misses = 0, finished = false;
  function ph(){ const p = ans.querySelector(".bld-ph"); const has = ans.querySelectorAll(".bld-t").length; if(p) p.hidden = has > 0; }
  el.addEventListener("click", e => {
    const t = e.target.closest(".bld-t"); if(!t || finished) return;
    (t.parentElement === bank ? ans : bank).appendChild(t); ph(); fb.textContent = ""; MS.mood("think", 900);
  });
  function finish(){
    finished = true; el.classList.add("done");
    el.querySelectorAll("button").forEach(b => b.disabled = true);
    fb.className = "bld-fb ok"; fb.innerHTML = "✓ That's the line.";
    if(cfg.after) el.querySelector(".bld-after").innerHTML = cfg.after;
    MS.react(true, "Built it!"); onDone && onDone();
  }
  el.querySelector(".bld-chk").onclick = () => {
    const got = [...ans.querySelectorAll(".bld-t")].map(b => b.dataset.k), want = cfg.answer.map((t,i) => "a"+i);
    if(got.length === want.length && got.every((k,i) => k === want[i])) return finish();
    misses++;
    let right = 0; for(let i = 0; i < Math.min(got.length, want.length); i++){ if(got[i] === want[i]) right++; else break; }
    const extraUsed = got.some(k => k[0] === "x");
    fb.className = "bld-fb no";
    fb.innerHTML = "Not yet. "+(right ? "The first "+right+" piece"+(right > 1 ? "s are" : " is")+" right. " : "")+(extraUsed ? "One of your pieces doesn't belong in this line. " : "")+(got.length < want.length && !extraUsed ? "Something's missing. " : "");
    MS.react(false, "Nearly. Look again.", -.02);
    if(misses >= (cfg.showAfter || 3)){ el.querySelector(".bld-show").hidden = false; fb.innerHTML += "Stuck? <b>Show me</b> builds it for you."; }
  };
  el.querySelector(".bld-show").onclick = () => {
    [...ans.querySelectorAll(".bld-t")].forEach(b => bank.appendChild(b));
    cfg.answer.forEach((t,i) => ans.appendChild(el.querySelector('.bld-t[data-k="a'+i+'"]'))); ph();
    finish();
  };
};

/* ---------- Guess on a slider, then reveal ----------
   cfg: {q, min, max, step, start, unit, answer, tol, fmt(v), reveal(guess) -> html} */
MS.guess = function(host, cfg, onDone){
  const fmt = cfg.fmt || (v => (+v).toLocaleString("en-GB"));
  const start = cfg.start !== undefined ? cfg.start : (cfg.min + cfg.max)/2;
  host.insertAdjacentHTML("beforeend", '<div class="gs"><p class="gs-q"><b>'+cfg.q+'</b></p>'+
    '<div class="gs-row"><button class="gs-nb" data-d="-1" aria-label="Lower">−</button><div class="gs-track"><input type="range" class="gs-in" min="'+cfg.min+'" max="'+cfg.max+'" step="'+(cfg.step || 1)+'" value="'+start+'" aria-label="Your guess"><div class="gs-real" hidden></div></div><button class="gs-nb" data-d="1" aria-label="Higher">+</button></div>'+
    '<p class="small gs-tip">Drag the slider, then use − and + to set it exactly.</p>'+
    '<p class="gs-val">Your guess: <span class="bigval gs-v">'+fmt(start)+'</span>'+(cfg.unit ? (cfg.unit === "%" ? "%" : ' '+cfg.unit) : '')+'</p>'+
    '<div class="btnrow"><button class="btn small gs-lock">Lock in my guess</button></div><div class="gs-out" aria-live="polite"></div></div>');
  const all = host.querySelectorAll(".gs"), el = all[all.length-1];
  const inp = el.querySelector(".gs-in"), v = el.querySelector(".gs-v");
  inp.oninput = () => { v.textContent = fmt(inp.value); };
  el.querySelectorAll(".gs-nb").forEach(b => b.onclick = () => { const st = +(cfg.step || 1), nv = Math.min(cfg.max, Math.max(cfg.min, Math.round((+inp.value + st*(+b.dataset.d))/st)*st)); inp.value = nv; inp.oninput(); });
  el.querySelector(".gs-lock").onclick = () => {
    const g = +inp.value; inp.disabled = true; el.querySelectorAll(".gs-lock, .gs-nb").forEach(b => b.disabled = true);
    const real = el.querySelector(".gs-real"); real.hidden = false;
    real.style.left = ((cfg.answer - cfg.min)/(cfg.max - cfg.min)*100)+"%";
    const off = Math.abs(g - cfg.answer), exact = off < 1e-9 || off < (cfg.step || 1)/2,
      close = exact || off <= (cfg.tol !== undefined ? cfg.tol : (cfg.max - cfg.min)*.08);
    const u = cfg.unit ? (cfg.unit === "%" ? "%" : " "+cfg.unit) : "";
    el.querySelector(".gs-out").innerHTML = '<p class="gs-res '+(close ? 'ok' : 'no')+'">'+(exact ? "Spot on! " : close ? "Close! " : "")+'The real answer: <b>'+fmt(cfg.answer)+u+'</b>.</p>'+(cfg.reveal ? cfg.reveal(g) : '');
    MS.react(close, exact ? "Spot on!" : close ? "Good guess!" : "Now you know.");
    onDone && onDone(g);
  };
};

/* ---------- Flip cards: question on the front, answer on the back ----------
   cfg: {cards:[{q, a}], after (html)} */
MS.flipcards = function(host, cfg, onDone){
  host.insertAdjacentHTML("beforeend", '<div class="fc">'+cfg.cards.map((c,i) => '<button class="fc-c" data-i="'+i+'" aria-pressed="false"><span class="fc-f"><b>'+c.q+'</b><span class="small">Say your answer, then tap to check.</span></span><span class="fc-b">'+c.a+'</span></button>').join("")+'</div><p class="small fc-n">0 of '+cfg.cards.length+' turned over.</p><div class="fc-after"></div>');
  const seen = new Set(), n = cfg.cards.length;
  host.querySelectorAll(".fc-c").forEach(c => c.onclick = () => {
    const on = c.classList.toggle("on"); c.setAttribute("aria-pressed", on);
    seen.add(c.dataset.i); host.querySelector(".fc-n").textContent = seen.size+" of "+n+" turned over.";
    if(seen.size === n && !host.dataset.fcd){ host.dataset.fcd = 1; if(cfg.after) host.querySelector(".fc-after").innerHTML = cfg.after; onDone && onDone(); }
  });
};

/* ---------- Spot them: tap every picture card that fits, then Check (v1.10) ----------
   cfg: {q (html), items:[{icon, t, ok, e}], after (html)}. Explanations stay hidden until Check. */
MS.spot = function(host, cfg, onDone){
  host.insertAdjacentHTML("beforeend", '<p>'+cfg.q+'</p><div class="spt">'+cfg.items.map((x,i) => '<button class="spt-c" data-i="'+i+'" aria-pressed="false"><span class="spt-i" aria-hidden="true">'+x.icon+'</span><span class="spt-t">'+x.t+'</span><span class="spt-e" hidden></span></button>').join("")+'</div>'+
    '<div class="btnrow"><button class="btn small spt-chk" disabled>Check</button></div><div class="spt-out" aria-live="polite"></div>');
  const cs = [...host.querySelectorAll(".spt-c")], chk = host.querySelector(".spt-chk");
  cs.forEach(c => c.onclick = () => { const on = c.classList.toggle("sel"); c.setAttribute("aria-pressed", on); chk.disabled = !cs.some(x => x.classList.contains("sel")); MS.mood("think", 1500); });
  chk.onclick = () => {
    let good = 0; chk.hidden = true;
    cs.forEach((c,i) => { const x = cfg.items[i], t = c.classList.contains("sel"), r = t === !!x.ok; if(r) good++;
      c.disabled = true; c.classList.add(r ? "ok" : "bad");
      const e = c.querySelector(".spt-e"); e.hidden = false; e.innerHTML = '<b>'+(r ? (t ? "✓ Right." : "✓ Right to leave it.") : (t ? "✗ Not this one." : "Missed: this one fits."))+'</b> '+x.e; });
    host.querySelector(".spt-out").innerHTML = '<p><b>'+good+' of '+cs.length+' right.</b></p>'+(cfg.after || "");
    MS.react(good === cs.length); onDone && onDone(good);
  };
};

/* ---------- The big picture: a strip of stations that plays once when it scrolls into view (v1.9, from the 8b pilot) ----------
   cfg: {title, stations:[{svg (inner SVG, 48×48), col, t, p, c}], grad (CSS gradient for the bar), end (html after the last step)} */
MS.bigPicture = function(host, cfg){
  const ST = cfg.stations;
  host.classList.add("bpic");
  host.innerHTML = '<div class="bpic-top"><b>'+(cfg.title || "The big picture")+'</b><button class="btn small ghost bpic-play">▶ Play</button></div>'+
    '<ol class="bpic-track" style="--k:'+ST.length+'">'+ST.map((s, k) => '<li><button class="bpic-st" style="--sc:'+s.col+'" data-k="'+k+'" aria-label="'+s.t+', '+s.p+'"><svg viewBox="0 0 48 48" aria-hidden="true">'+s.svg+'</svg><b>'+s.t+'</b><small>'+s.p+'</small></button></li>').join("")+
    '</ol><div class="bpic-bar"><i style="background:'+(cfg.grad || "var(--brand)")+'"></i></div><p class="bpic-cap" aria-live="polite">Tap Play, or tap any step, to see where today\'s lesson goes.</p>';
  const sts = host.querySelectorAll(".bpic-st"), cap = host.querySelector(".bpic-cap"), bar = host.querySelector(".bpic-bar i"), play = host.querySelector(".bpic-play");
  let timer = null;
  function show(k){ sts.forEach((b, j) => { b.classList.toggle("on", j === k); b.classList.toggle("past", j < k); });
    bar.style.width = ((k+1)/ST.length*100)+"%"; cap.innerHTML = '<b>'+(k+1)+'. '+ST[k].t+'.</b> '+ST[k].c; }
  function stop(){ clearInterval(timer); timer = null; play.textContent = "▶ Replay"; }
  function run(){ stop(); let k = 0; show(0); play.textContent = "■ Stop";
    timer = setInterval(() => { k++; if(k >= ST.length){ stop(); if(cfg.end) cap.innerHTML += ' <span class="small">'+cfg.end+'</span>'; return; } show(k); }, 3200); }
  play.onclick = () => timer ? stop() : run();
  sts.forEach(b => b.onclick = () => { stop(); show(+b.dataset.k); });
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!reduce && "IntersectionObserver" in window){
    const io = new IntersectionObserver(es => { if(es.some(e => e.isIntersecting)){ io.disconnect(); setTimeout(run, 600); } }, {threshold:.6}); io.observe(host); }
};

/* ---------- Decision path: each item travels down yes/no questions to an outcome (v1.9) ----------
   cfg: {nodes:[{id, q, yes, no}] (yes/no = a node id or an outcome id), outcomes:{id:{label, c}},
         items:[{name, icon, ans:{nodeId:true|false}, why:{nodeId:html}, hints:{nodeId:html}, hintAfter (misses before the hint, default 1; 0 = none), end (html), say (html)}],
         foot (html under the path)} */
MS.path = function(host, cfg, onDone){
  const N = {}; cfg.nodes.forEach((n, i) => { N[n.id] = n; n.k = i+1; });
  const O = cfg.outcomes;
  const lbl = x => N[x] ? "go to "+N[x].k : O[x].label;
  host.insertAdjacentHTML("beforeend", '<div class="pth"><ol class="pth-items">'+cfg.items.map((it, i) => '<li data-i="'+i+'"><span class="pth-ic" aria-hidden="true">'+it.icon+'</span><span>'+it.name+'</span><b class="pth-got"></b></li>').join("")+'</ol>'+
    (cfg.items.some(it => it.desc) ? '<p class="pth-desc" aria-live="polite"></p>' : '')+
    '<ol class="pth-nodes">'+cfg.nodes.map(n => '<li class="pth-n" data-id="'+n.id+'"><div class="pth-box"><span class="pth-k">'+n.k+'</span><p class="pth-q">'+n.q+'</p>'+
      '<p class="pth-ex"><span class="y">Yes → '+lbl(n.yes)+'</span><span class="n">No → '+lbl(n.no)+'</span></p>'+
      '<div class="pth-act" hidden><span class="pth-tok" aria-hidden="true"></span><button class="btn small pth-y">Yes</button><button class="btn small ghost pth-no">No</button></div><p class="pth-why" aria-live="polite"></p></div></li>').join("")+'</ol>'+
    '<div class="pth-outs">'+Object.keys(O).map(k => '<div class="pth-o" data-o="'+k+'" style="--c:'+O[k].c+'">'+O[k].label+'</div>').join("")+'</div>'+
    (cfg.foot ? '<p class="small pth-foot">'+cfg.foot+'</p>' : '')+
    '<div class="pth-end" aria-live="polite"></div></div>');
  const all = host.querySelectorAll(".pth"), el = all[all.length-1], endEl = el.querySelector(".pth-end");
  let item = 0, node = null, misses = 0;
  function startItem(i){
    item = i; misses = 0; endEl.innerHTML = "";
    const de = el.querySelector(".pth-desc"); if(de) de.innerHTML = '<b>'+cfg.items[i].icon+' '+cfg.items[i].name+'.</b> '+(cfg.items[i].desc || "");
    el.querySelectorAll(".pth-items li").forEach((li, j) => li.classList.toggle("now", j === i));
    el.querySelectorAll(".pth-n").forEach(li => { li.classList.remove("past", "cur", "ay", "an"); li.querySelector(".pth-why").innerHTML = ""; });
    el.querySelectorAll(".pth-o").forEach(o => o.classList.remove("on"));
    goTo(cfg.nodes[0].id);
  }
  function goTo(id){
    el.querySelectorAll(".pth-act").forEach(a => a.hidden = true);
    if(O[id]) return land(id);
    node = id; misses = 0;
    const li = el.querySelector('.pth-n[data-id="'+id+'"]'); li.classList.add("cur");
    const act = li.querySelector(".pth-act"); act.hidden = false; act.querySelector(".pth-tok").textContent = cfg.items[item].icon;
    act.querySelector(".pth-y").onclick = () => answer(true);
    act.querySelector(".pth-no").onclick = () => answer(false);
  }
  function answer(v, auto){
    const it = cfg.items[item], want = it.ans[node], li = el.querySelector('.pth-n[data-id="'+node+'"]'), why = li.querySelector(".pth-why");
    if(want === undefined){ console.warn("MS.path: no answer for", node); }
    if(v !== want){
      misses++; li.classList.remove("shake"); void li.offsetWidth; li.classList.add("shake");
      MS.react(false, "Not that way. Read the question again.", -.02);
      const ha = it.hintAfter === undefined ? 1 : it.hintAfter;
      if(misses >= 3) return answer(want, true);
      why.className = "pth-why hint";
      why.innerHTML = (ha && misses >= ha && it.hints && it.hints[node]) ? "Hint: "+it.hints[node] : "Not that way. Have another think.";
      return;
    }
    li.classList.remove("cur"); li.classList.add("past", v ? "ay" : "an");
    why.className = "pth-why"; why.innerHTML = '<b>'+(v ? "Yes" : "No")+'.</b> '+(auto ? "(Here's the answer.) " : "")+((it.why && it.why[node]) || "");
    MS.mood("happy");
    goTo(v ? N[node].yes : N[node].no);
  }
  function land(o){
    const it = cfg.items[item];
    el.querySelector('.pth-o[data-o="'+o+'"]').classList.add("on");
    const li = el.querySelectorAll(".pth-items li")[item]; li.classList.remove("now"); li.classList.add("done");
    const got = li.querySelector(".pth-got"); got.textContent = O[o].label; got.style.setProperty("--c", O[o].c);
    endEl.innerHTML = '<div class="pth-land" style="--c:'+O[o].c+'"><b>'+it.icon+' '+it.name+': '+O[o].label+'</b>'+(it.end ? '<p>'+it.end+'</p>' : '')+'</div>'+(it.say || "")+
      (item < cfg.items.length-1 ? '<div class="btnrow"><button class="btn small pth-next">Next: '+cfg.items[item+1].name+' →</button></div>' : '');
    MS.react(true, O[o].label+"!");
    const nb = endEl.querySelector(".pth-next");
    if(nb) nb.onclick = () => { startItem(item+1); el.scrollIntoView({behavior:"smooth", block:"start"}); };
    else { el.classList.add("finished"); onDone && onDone(); }
  }
  startItem(0);
};

/* ---------- Scrub timeline: predict a date with a pin, then slide through the dates and watch rules switch on (v1.9) ----------
   cfg: {from, to, today (ISO dates), events:[{d, t, b, on:[systemIds], dim:[systemIds], ghost:true}], systems:[{id, name, icon}],
         predict:{q, d (the real date), label}, after(pinDate, months) -> html} */
MS.timeline = function(host, cfg, onDone){
  const D = s => new Date(s+"T12:00:00Z"), DAY = 864e5;
  const t0 = D(cfg.from), t1 = D(cfg.to), span = (t1 - t0)/DAY;
  const pos = d => ((D(d) - t0)/DAY/span*100).toFixed(2)+"%";
  const fmt = d => D(d).toLocaleDateString("en-GB", {day:"numeric", month:"short", year:"numeric", timeZone:"UTC"});
  const months = []; for(let y = t0.getUTCFullYear(), m = t0.getUTCMonth(); new Date(Date.UTC(y, m, 1)) <= t1; m++){ if(m > 11){ m = 0; y++; } months.push(new Date(Date.UTC(y, m, 15))); }
  const mName = d => d.toLocaleDateString("en-GB", {month:"short", year:"numeric", timeZone:"UTC"});
  const ev = cfg.events.slice().sort((a, b) => D(a.d) - D(b.d));
  const years = []; for(let y = t0.getUTCFullYear()+1; y <= t1.getUTCFullYear(); y++) years.push(y);
  host.insertAdjacentHTML("beforeend", '<div class="tln">'+
    '<div class="tln-pred"><p><b>'+cfg.predict.q+'</b></p><div class="gs-row"><button class="gs-nb tln-m" data-d="-1" aria-label="A month earlier">−</button>'+
      '<input type="range" class="tln-pin" min="0" max="'+(months.length-1)+'" value="'+Math.round(months.length*.3)+'" aria-label="Your pin"><button class="gs-nb tln-m" data-d="1" aria-label="A month later">+</button></div>'+
      '<p class="gs-val">Your pin: <span class="bigval tln-pv"></span></p><div class="btnrow"><button class="btn small tln-drop">Drop my pin</button></div></div>'+
    '<div class="tln-main" hidden>'+
      '<div class="tln-axis"><div class="tln-line"></div><div class="tln-fill"></div>'+
        years.map(y => '<span class="tln-yr" style="left:'+pos(y+"-01-01")+'">'+y+'</span>').join("")+
        ev.map((e, i) => '<span class="tln-dot'+(e.ghost ? " ghost" : "")+(e.kind ? " "+e.kind : "")+'" data-i="'+i+'" style="left:'+pos(e.d)+'"></span>').join("")+
        '<span class="tln-today" style="left:'+pos(cfg.today)+'"><b>Today</b></span><span class="tln-mypin"><b>Your pin</b></span>'+
      '</div>'+
      '<input type="range" class="tln-scrub" min="0" max="'+Math.round(span)+'" value="0" step="1" aria-label="Slide through the dates">'+
      '<p class="tln-now" aria-live="polite"></p>'+
      '<div class="tln-sys">'+cfg.systems.map(s => '<span class="tln-s" data-id="'+s.id+'"><i aria-hidden="true">'+s.icon+'</i>'+s.name+'</span>').join("")+'</div>'+
      '<ol class="tln-evs">'+ev.map((e, i) => '<li class="tln-ev'+(e.ghost ? " ghost" : "")+(e.kind ? " "+e.kind : "")+'" data-i="'+i+'"><span class="tln-d">'+fmt(e.d)+'</span><div><b>'+e.t+'</b>'+(e.b ? '<span>'+e.b+'</span>' : '')+'</div></li>').join("")+'</ol>'+
      '<div class="tln-out" aria-live="polite"></div>'+
    '</div></div>');
  const all = host.querySelectorAll(".tln"), el = all[all.length-1];
  const pin = el.querySelector(".tln-pin"), pv = el.querySelector(".tln-pv");
  const showPin = () => { pv.textContent = mName(months[+pin.value]); };
  pin.oninput = showPin; showPin();
  el.querySelectorAll(".tln-m").forEach(b => b.onclick = () => { pin.value = Math.max(0, Math.min(months.length-1, +pin.value + (+b.dataset.d))); showPin(); });
  let pinDate = null, finished = false;
  el.querySelector(".tln-drop").onclick = () => {
    pinDate = months[+pin.value]; pin.disabled = true; el.querySelectorAll(".tln-m, .tln-drop").forEach(b => b.disabled = true);
    const mp = el.querySelector(".tln-mypin"); mp.style.left = (((pinDate - t0)/DAY)/span*100)+"%";
    el.querySelector(".tln-main").hidden = false; MS.mood("think", 1500);
    el.querySelector(".tln-now").innerHTML = "Now slide the handle from left to right and watch the rules switch on.";
    scrub(0);
  };
  const sc = el.querySelector(".tln-scrub");
  function scrub(v){
    const cur = new Date(+t0 + v*DAY);
    el.querySelector(".tln-fill").style.width = (v/span*100)+"%";
    const lit = {};
    el.querySelectorAll(".tln-ev").forEach((li, i) => { const on = D(ev[i].d) <= cur; li.classList.toggle("on", on);
      el.querySelector('.tln-dot[data-i="'+i+'"]').classList.toggle("on", on);
      if(on && !ev[i].ghost){ (ev[i].dim || []).forEach(id => { if(!lit[id]) lit[id] = "dim"; }); (ev[i].on || []).forEach(id => lit[id] = "on"); } });
    el.querySelectorAll(".tln-s").forEach(s => { s.classList.toggle("dim", lit[s.dataset.id] === "dim"); s.classList.toggle("on", lit[s.dataset.id] === "on"); });
    const last = ev.filter(e => D(e.d) <= cur && !e.ghost).pop();
    el.querySelector(".tln-now").innerHTML = '<b>'+cur.toLocaleDateString("en-GB", {day:"numeric", month:"long", year:"numeric", timeZone:"UTC"})+'.</b> '+(last ? 'Latest: '+last.t+'.' : 'Nothing applies yet.');
    if(!finished && v >= span - 31){
      finished = true;
      const real = D(cfg.predict.d), mths = Math.round((real - pinDate)/DAY/30.44);
      el.querySelector(".tln-out").innerHTML = '<p class="gs-res '+(Math.abs(mths) <= 3 ? 'ok' : 'no')+'">Your pin: <b>'+mName(pinDate)+'</b>. The real date: <b>'+fmt(cfg.predict.d)+'</b>'+
        (Math.abs(mths) <= 1 ? ': spot on!' : ', '+Math.abs(mths)+' months '+(mths > 0 ? 'later' : 'earlier')+' than your pin.')+'</p>'+(cfg.after ? cfg.after(pinDate, mths) : '');
      MS.react(Math.abs(mths) <= 3, Math.abs(mths) <= 3 ? "Great pin!" : "Now you know the date.");
      onDone && onDone();
    }
  }
  sc.oninput = () => scrub(+sc.value);
};

/* ---------- Evidence checklist: tick what you have, watch a dossier fill, then see the gaps (v1.9) ----------
   cfg: {duties:[{id, name, gap (html), lesson}], evidence:[{t, from, covers:{dutyId:share 0–1}, decoy:true, fb}], gapsIntro (html), after (html)} */
MS.checklist = function(host, cfg, onDone){
  host.insertAdjacentHTML("beforeend", '<div class="ckl"><div class="ckl-ev">'+cfg.evidence.map((e, i) => '<button class="ckl-e" data-i="'+i+'" aria-pressed="false"><span class="ckl-box" aria-hidden="true"></span><span>'+e.t+(e.from ? '<small>'+e.from+'</small>' : '')+'</span></button>').join("")+'</div>'+
    '<div class="ckl-dos"><div class="ckl-head"><b>The dossier</b><span class="ckl-pc">0% covered</span></div><div class="ckl-meter"><i></i></div>'+
    '<ul class="ckl-duties">'+cfg.duties.map(d => '<li class="ckl-d" data-id="'+d.id+'"><button class="ckl-db" disabled><span class="ckl-dn">'+d.name+'</span><span class="ckl-df"><i></i></span></button><div class="ckl-gap" hidden></div></li>').join("")+'</ul></div>'+
    '<p class="ckl-fb" aria-live="polite">Tick every piece of evidence the team already has.</p><div class="btnrow"><button class="btn small ckl-show" hidden>Show the gaps</button></div><div class="ckl-after"></div></div>');
  const all = host.querySelectorAll(".ckl"), el = all[all.length-1], fb = el.querySelector(".ckl-fb");
  const ticked = new Set(), real = cfg.evidence.map((e, i) => e.decoy ? -1 : i).filter(i => i >= 0);
  const cover = () => { const c = {}; cfg.duties.forEach(d => c[d.id] = 0); ticked.forEach(i => Object.entries(cfg.evidence[i].covers || {}).forEach(([k, v]) => c[k] = Math.min(1, c[k] + v))); return c; };
  function draw(){
    const c = cover(); let sum = 0;
    cfg.duties.forEach(d => { sum += c[d.id]; const li = el.querySelector('.ckl-d[data-id="'+d.id+'"]'); li.querySelector(".ckl-df i").style.width = (c[d.id]*100)+"%"; li.classList.toggle("full", c[d.id] >= 1); li.classList.toggle("part", c[d.id] > 0 && c[d.id] < 1); });
    const pc = Math.round(sum/cfg.duties.length*100);
    el.querySelector(".ckl-meter i").style.width = pc+"%"; el.querySelector(".ckl-pc").textContent = pc+"% covered";
    const got = real.filter(i => ticked.has(i)).length;
    if(got === real.length){ fb.innerHTML = "All "+real.length+" pieces of evidence ticked. Now look at what's still missing."; el.querySelector(".ckl-show").hidden = false; }
    else fb.textContent = got+" of "+real.length+" pieces of evidence ticked.";
  }
  el.querySelectorAll(".ckl-e").forEach(b => b.onclick = () => {
    if(el.classList.contains("gaps")) return;
    const i = +b.dataset.i, e = cfg.evidence[i];
    if(e.decoy){ b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake", "no"); b.disabled = true;
      b.querySelector(".ckl-box").textContent = "✗"; b.lastElementChild.insertAdjacentHTML("beforeend", '<em class="ckl-why">'+e.fb+'</em>'); MS.react(false, "Not real evidence.", -.02); return; }
    ticked.has(i) ? ticked.delete(i) : ticked.add(i);
    const on = ticked.has(i); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.querySelector(".ckl-box").textContent = on ? "✓" : "";
    MS.mood(on ? "happy" : "think", 800); draw();
  });
  el.querySelector(".ckl-show").onclick = () => {
    el.classList.add("gaps"); el.querySelector(".ckl-show").hidden = true;
    el.querySelectorAll(".ckl-e").forEach(b => b.disabled = true);
    const c = cover(), gaps = cfg.duties.filter(d => c[d.id] < 1), opened = new Set();
    fb.innerHTML = (cfg.gapsIntro || "")+" Tap each red or amber line to see what it needs. ("+gaps.length+" to open.)";
    gaps.forEach(d => { const li = el.querySelector('.ckl-d[data-id="'+d.id+'"]'), b = li.querySelector(".ckl-db"); li.classList.add("gap"); b.disabled = false; b.setAttribute("aria-expanded", "false");
      b.onclick = () => { const g = li.querySelector(".ckl-gap"); g.hidden = !g.hidden; b.setAttribute("aria-expanded", !g.hidden);
        g.innerHTML = d.gap+(d.lesson ? ' <span class="small">'+d.lesson+'</span>' : '');
        opened.add(d.id); li.classList.add("seen");
        fb.innerHTML = opened.size < gaps.length ? opened.size+" of "+gaps.length+" gaps opened." : "All "+gaps.length+" gaps opened.";
        if(opened.size === gaps.length && !el.dataset.fin){ el.dataset.fin = 1; if(cfg.after) el.querySelector(".ckl-after").innerHTML = cfg.after; MS.react(true, "Now you know what's missing."); onDone && onDone(); } }; });
    MS.mood("worry", 1500);
  };
  draw();
};

/* ---------- One set-up, several views: plain words, code, both, picture (v1.11) ----------
   cfg: {lines(era) -> [{w (html, plain words), c (code), n (html note), fresh}], eras:[{id, t}], pic(era) -> html, copy:true, file (label over the code)}
   Tap a sentence to light up its code, and the other way round. Returns {draw, era(), onEra}. */
MS.views = function(host, cfg){
  const V = [["both","Both"],["w","Plain words"],["c","Code"]].concat(cfg.pic ? [["p","Picture"]] : []);
  host.insertAdjacentHTML("beforeend", '<div class="vw"><div class="vw-top"><span class="seg" role="group" aria-label="View">'+V.map((v,i) => '<button type="button" data-v="'+v[0]+'" aria-pressed="'+(i === 0)+'">'+v[1]+'</button>').join("")+'</span>'+
    (cfg.eras ? '<span class="seg vw-era" role="group" aria-label="Which way">'+cfg.eras.map((e,i) => '<button type="button" data-e="'+e.id+'" aria-pressed="'+(i === 0)+'">'+e.t+'</button>').join("")+'</span>' : '')+'</div>'+
    '<div class="vw-b both" aria-live="polite"></div><div class="vw-n small" aria-live="polite"></div>'+(cfg.copy ? '<div class="btnrow vw-cp" hidden><button type="button" class="btn small ghost">Copy the code</button><span class="hint">For study: check today\'s documentation before you run it for real.</span></div>' : '')+'</div>');
  const all = host.querySelectorAll(".vw"), el = all[all.length-1], body = el.querySelector(".vw-b"), note = el.querySelector(".vw-n");
  let view = "both", era = cfg.eras ? cfg.eras[0].id : null, sel = -1;
  const api = {era:() => era, onEra:null, draw, showCopy:() => { const c = el.querySelector(".vw-cp"); if(c) c.hidden = false; }};
  function draw(){
    const L = cfg.lines(era); if(sel >= L.length) sel = -1;
    body.className = "vw-b "+view;
    if(view === "p"){ body.innerHTML = cfg.pic(era); note.innerHTML = ""; return; }
    body.innerHTML = L.length ? L.map((l,i) => '<button type="button" class="vw-r'+(l.fresh ? " fresh" : "")+(i === sel ? " sel" : "")+'" data-i="'+i+'" aria-pressed="'+(i === sel)+'">'+
      (view !== "c" ? '<span class="vw-w">'+l.w+'</span>' : '')+(view !== "w" ? '<span class="vw-c">'+esc(l.c)+'</span>' : '')+'</button>').join("") : '<p class="hint vw-0">Your set-up appears here as you choose.</p>';
    body.querySelectorAll(".vw-r").forEach(b => b.onclick = () => { sel = sel === +b.dataset.i ? -1 : +b.dataset.i; draw(); const x = body.querySelector('.vw-r[data-i="'+sel+'"]'); x && x.focus({preventScroll:true}); });
    const l = L[sel];
    note.innerHTML = l ? (view === "c" ? '<b>In plain words:</b> '+l.w+' ' : view === "w" ? '<b>In code:</b> <span class="cd">'+esc(l.c.split("\n")[0])+'</span> ' : '')+(l.n || "") : (L.length ? "Tap a line to see what it does." : "");
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { view = b.dataset.v; el.querySelectorAll("[data-v]").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  el.querySelectorAll("[data-e]").forEach(b => b.onclick = () => { era = b.dataset.e; el.querySelectorAll("[data-e]").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); api.onEra && api.onEra(era); });
  const cp = el.querySelector(".vw-cp button");
  if(cp) cp.onclick = () => { const t = cfg.lines(era).map(l => l.c).join("\n"); const ok = () => { cp.textContent = "Copied"; setTimeout(() => cp.textContent = "Copy the code", 1600); }, no = () => { cp.textContent = "Copying isn't allowed here"; };
    try{ navigator.clipboard.writeText(t).then(ok, no); }catch(e){ no(); } };
  draw();
  return api;
};

/* ---------- Set-up wizard: one question at a time; the set-up grows beside it in several views (v1.11) ----------
   cfg: {steps:[{id, name, q, code:true (options are code), opts:[{t, v, e, no:true}] or function(era)}], build(state, era) -> [{s (step id), w, c, n}],
         pic(state, era), eras, end(state, era) -> html} */
MS.wizard = function(host, cfg, onDone){
  host.insertAdjacentHTML("beforeend", '<div class="wz"><div class="wz-l"><ol class="wz-st">'+cfg.steps.map((s,i) => '<li data-i="'+i+'">'+(s.name || s.id)+'</li>').join("")+'</ol><div class="wz-q"></div></div><div class="wz-r"></div><div class="wz-end" aria-live="polite"></div></div>');
  const all = host.querySelectorAll(".wz"), el = all[all.length-1], q = el.querySelector(".wz-q");
  const st = {}; let k = 0, last = null, finished = false;
  const view = MS.views(el.querySelector(".wz-r"), {eras:cfg.eras, copy:true, pic:cfg.pic ? e => cfg.pic(st, e) : null,
    lines:e => cfg.build(st, e).filter(l => l.s in st).map(l => Object.assign({fresh:l.s === last}, l))});
  view.onEra = e => { if(k < cfg.steps.length) ask(); if(finished) el.querySelector(".wz-end").innerHTML = cfg.end(st, e); cfg.onEra && cfg.onEra(e, finished); };
  function ask(){
    el.querySelectorAll(".wz-st li").forEach((l,i) => { l.className = i < k ? "done" : i === k ? "now" : ""; });
    if(k >= cfg.steps.length){ q.innerHTML = '<p><b>That\'s the whole set-up.</b> Switch views, tap the lines, or start again to choose differently.</p><button type="button" class="btn small ghost wz-re">Start again</button>';
      q.querySelector(".wz-re").onclick = () => { Object.keys(st).forEach(x => delete st[x]); k = 0; last = null; view.draw(); ask(); };
      el.querySelector(".wz-end").innerHTML = cfg.end(st, view.era()); view.showCopy();
      if(!finished){ finished = true; MS.react(true, "Set up, start to finish!"); onDone && onDone(st); } return; }
    const s = cfg.steps[k], O = typeof s.opts === "function" ? s.opts(view.era()) : s.opts;
    q.innerHTML = '<p><b>'+(k+1)+'. '+s.q+'</b></p><div class="wz-o'+(s.code ? " code" : "")+'">'+O.map((o,i) => '<button type="button" class="btn small ghost" data-i="'+i+'">'+(s.code ? esc(o.t) : o.t)+'</button>').join("")+'</div><p class="wz-m" aria-live="polite"></p>';
    q.querySelectorAll(".wz-o button").forEach(b => b.onclick = () => {
      const o = O[+b.dataset.i], m = q.querySelector(".wz-m");
      if(o.no){ b.disabled = true; m.className = "wz-m no"; m.innerHTML = '✗ '+o.e; MS.mood("worry", 1500); return; }
      st[s.id] = o.v === undefined ? true : o.v; last = s.id; k++; view.draw(); MS.mood("happy");
      ask(); if(o.e){ const p = document.createElement("p"); p.className = "wz-m ok"; p.innerHTML = '✓ '+o.e; q.prepend(p); }
    });
  }
  ask();
  return view;
};
})();
