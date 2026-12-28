/* Model School · a crowd of little pictures, one per row of a table, that acts out a query (v1.12). Loads after engine.js.
   MS.crowd(host, cfg) -> {el, play(steps), reset(), rows}
   cfg: {items:[{id, ...}], home:item => group name (the starting layout), draw(ctx, item, size) (centred on 0,0), kind:item => sprite key,
         tip(item) -> html, icon(col, name, size) -> canvas or null (picture beside a group's name), label (for screen readers), cell:[wide, phone]}
   steps: [{sql, cap (html), keep:Set of ids}, {sql, cap, by:item => name, order:[names], values:{name:number}, count:true, only:[names]}] ; later steps keep what earlier ones set. */
(function(){
"use strict";
const MS = window.MS;
MS.crowd = function(host, cfg){
  const el = document.createElement("div"); el.className = "crw";
  el.innerHTML = '<ol class="crw-s" aria-hidden="true"></ol><div class="crw-w"><canvas role="img"></canvas></div><p class="crw-c" aria-live="polite"></p><div class="crw-t small" aria-live="polite"></div><div class="btnrow crw-b" hidden><button type="button" class="btn small ghost">↻ Play it again</button></div>';
  host.appendChild(el);
  const cv = el.querySelector("canvas"), ctx = cv.getContext("2d"), cap = el.querySelector(".crw-c"), chips = el.querySelector(".crw-s"), tip = el.querySelector(".crw-t"), again = el.querySelector(".crw-b");
  cv.setAttribute("aria-label", cfg.label);
  const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const P = cfg.items.map(it => ({it, x:0, y:0, s:0, a:1, fx:0, fy:0, fs:0, fa:1, tx:0, ty:0, ts:1, ta:1, d:0}));
  let W = 0, H = 0, dpr = 1, labels = [], state = {}, raf = 0, t0 = 0, dur = 0, after = null, run = 0, last = null, picked = null, sprites = {};
  const css = n => getComputedStyle(el).getPropertyValue(n).trim();
  function sprite(p, size){
    const k = cfg.kind(p.it)+"@"+Math.round(size*dpr); if(sprites[k]) return sprites[k];
    const c = document.createElement("canvas"), n = Math.ceil(size*dpr*1.15); c.width = c.height = n;
    const x = c.getContext("2d"); x.translate(n/2, n/2); x.scale(dpr, dpr); cfg.draw(x, p.it, size); return sprites[k] = c;
  }
  const phone = () => W < 520;
  /* where everybody stands: {pos: Map(id -> [x, y, size]), labels, h} */
  function layout(st){
    const pos = new Map(), labs = []; let y = 0;
    const keep = p => !st.keep || st.keep.has(p.it.id);
    if(!st.by){
      const c = cfg.cell[phone() ? 1 : 0], cols = Math.floor(W/c), g = {};
      P.forEach(p => { const n = cfg.home(p.it); (g[n] = g[n] || []).push(p); });
      Object.keys(g).sort((a,b) => g[b].length - g[a].length).forEach(n => {
        labs.push({t:n, x:2, y:y+15, a:1}); y += 22;
        g[n].forEach((p,i) => pos.set(p.it.id, [(i%cols+.5)*c, y+(Math.floor(i/cols)+.5)*c, c])); y += Math.ceil(g[n].length/cols)*c + 8; });
      return {pos, labs, h:y};
    }
    const g = {}; P.filter(keep).forEach(p => { const n = String(st.by(p.it)); (g[n] = g[n] || []).push(p); });
    let names = Object.keys(g).sort(); if(st.order) names = st.order.filter(n => g[n]).concat(names.filter(n => st.order.indexOf(n) < 0));
    if(st.only) names = names.filter(n => st.only.indexOf(n) >= 0);
    const most = Math.max(1, ...Object.values(g).map(a => a.length)), c = Math.min(cfg.cell[phone() ? 1 : 0], Math.max(phone() ? 8 : 10, Math.sqrt(W*(phone() ? 70 : 60)/most))), cols = Math.max(1, Math.floor(W/c)), lines = Math.ceil(most/cols);
    names.forEach(n => {
      labs.push({t:n, x:2, y:y+19, a:1, icon:st.col, v:st.count ? (st.values && n in st.values ? st.values[n] : g[n].length) : null}); y += 28;
      g[n].forEach((p,i) => pos.set(p.it.id, [(Math.floor(i/lines)+.5)*c, y+(i%lines+.5)*c, c])); y += Math.min(lines, g[n].length)*c + 10; }); /* v1.18: only the rows a group uses */
    return {pos, labs, h:Math.max(y, 60)};
  }
  function size(h){ H = h; cv.width = Math.round(W*dpr); cv.height = Math.round(h*dpr); cv.style.height = h+"px"; }
  function aim(st, ms){
    const L = layout(st), h2 = Math.max(H, L.h);
    if(h2 !== H) size(h2);
    const n = P.length;
    P.forEach((p,i) => { const q = L.pos.get(p.it.id), kept = !st.keep || st.keep.has(p.it.id);
      p.fx = p.x; p.fy = p.y; p.fs = p.s; p.fa = p.a;
      if(q){ p.tx = q[0]; p.ty = q[1]; p.ts = q[2]; p.ta = kept ? 1 : .1; } else { p.tx = p.x; p.ty = p.y; p.ts = p.s*.6; p.ta = 0; }
      p.d = ms ? (i/n)*.35 : 0; });
    /* names travel with their groups; new ones fade in */
    const old = {}; labels.forEach(l => { old[l.t] = l.y; }); L.labs.forEach(l => { l.nw = !(l.t in old); l.fy = l.nw ? l.y : old[l.t]; });
    labels = L.labs; dur = ms;
    return new Promise(res => { after = () => { size(L.h); paint(1); res(); }; t0 = performance.now(); cancelAnimationFrame(raf); if(!ms){ step(t0+1); } else raf = requestAnimationFrame(step); });
  }
  const ease = k => k < .5 ? 4*k*k*k : 1 - Math.pow(-2*k+2, 3)/2;
  function step(now){
    const k = dur ? Math.min(1, (now - t0)/dur) : 1;
    P.forEach(p => { const e = ease(Math.max(0, Math.min(1, (k - p.d)/.65))); p.x = p.fx+(p.tx-p.fx)*e; p.y = p.fy+(p.ty-p.fy)*e; p.s = p.fs+(p.ts-p.fs)*e; p.a = p.fa+(p.ta-p.fa)*e; });
    paint(k);
    if(k < 1) raf = requestAnimationFrame(step); else { const f = after; after = null; f && f(); }
  }
  function paint(k){
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    P.forEach(p => { if(p.a < .02 || p.s < .5) return; const sp = sprite(p, p.ts > 1 ? p.ts : p.s), w = p.s*1.15; ctx.globalAlpha = p.a; ctx.drawImage(sp, p.x-w/2, p.y-w/2, w, w); });
    if(picked && picked.a > .5){ ctx.globalAlpha = 1; ctx.strokeStyle = css("--gold"); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(picked.x, picked.y, picked.s*.8+2, 0, 7); ctx.stroke(); }
    labels.forEach(l => { let x = l.x; const y = l.fy === undefined ? l.y : l.fy + (l.y-l.fy)*ease(k); ctx.globalAlpha = l.nw && !l.grow ? Math.min(1, k*1.6) : 1; const ic = l.icon && cfg.icon && cfg.icon(l.icon, l.t, 22);
      if(ic){ ctx.drawImage(ic, x, y-18, 24, 24); x += 29; }
      ctx.font = "700 "+(phone() ? 14 : 15)+"px "+getComputedStyle(el).fontFamily; ctx.fillStyle = css("--ink"); ctx.fillText(l.t, x, y);
      if(l.v !== null && l.v !== undefined){ x += ctx.measureText(l.t).width + 10; const v = l.grow ? l.v*Math.min(1, k) : l.v; ctx.fillStyle = css("--brand"); ctx.font = "800 "+(phone() ? 17 : 19)+"px "+getComputedStyle(el).fontFamily; ctx.fillText(Number.isInteger(l.v) ? Math.round(v).toLocaleString("en-GB") : v.toFixed(1), x, y+1); } });
    ctx.globalAlpha = 1;
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const mark = (S, i) => { chips.innerHTML = S.map((s,j) => '<li class="'+(j < i ? "past" : j === i ? "on" : "")+'">'+s.sql+'</li>').join(""); };
  async function play(S){
    const me = ++run; last = S; tip.innerHTML = ""; picked = null; again.hidden = true;
    state = {}; mark(S, -1); await aim(state, still ? 0 : 500); if(me !== run) return;
    for(let i = 0; i < S.length; i++){
      const s = S[i]; if(!still || i === S.length-1){ mark(S, i); cap.innerHTML = s.cap; }
      state = Object.assign({}, state, s);
      if(still){ if(i === S.length-1) await aim(state, 0); continue; }
      if(s.count && s.grow){ const L = layout(state); labels = L.labs.map(l => Object.assign(l, {grow:true})); dur = 1100; P.forEach(p => { p.fx = p.tx = p.x; p.fy = p.ty = p.y; p.fs = p.ts = p.s; p.fa = p.ta = p.a; }); await new Promise(r => { after = r; t0 = performance.now(); raf = requestAnimationFrame(step); }); labels.forEach(l => l.grow = false); }
      else await aim(state, 1300);
      if(me !== run) return; await wait(i === S.length-1 ? 100 : 1000); if(me !== run) return;
    }
    again.hidden = false;
  }
  again.firstChild.onclick = () => last && play(last);
  cv.addEventListener("click", e => { const b = cv.getBoundingClientRect(), x = (e.clientX-b.left)*W/b.width, y = (e.clientY-b.top)*H/b.height; let best = null, bd = 400;
    P.forEach(p => { if(p.a < .5) return; const d = (p.x-x)*(p.x-x)+(p.y-y)*(p.y-y); if(d < bd){ bd = d; best = p; } });
    picked = best; tip.innerHTML = best ? cfg.tip(best.it) : ""; if(!after) paint(1); });
  function fit(){ const w = Math.floor(el.querySelector(".crw-w").clientWidth); if(!w || w === W) return; const first = !W; W = w; dpr = Math.min(2, window.devicePixelRatio || 1); sprites = {};
    if(first){ const L = layout(state); P.forEach(p => { const q = L.pos.get(p.it.id); p.x = q[0]; p.y = q[1]+6; p.s = 0; }); size(L.h); aim(state, still ? 0 : 1400); }
    else if(!after) aim(state, 0); else { run++; aim(state, 0); again.hidden = !last; } }
  if("ResizeObserver" in window) new ResizeObserver(fit).observe(el.querySelector(".crw-w")); else setTimeout(fit, 50);
  return {el, play, say:h => { cap.innerHTML = h; }, reset:() => { run++; chips.innerHTML = ""; again.hidden = true; state = {}; return aim(state, still ? 0 : 700); }};
};
})();
