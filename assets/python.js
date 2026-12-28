/* Model School · live Python in the browser (Pyodide) · © 2026 Elizabeth Cecilia Barnes, CC BY-NC 4.0
   Load after engine.js. Python and its packages come from our own folder, assets/pyodide/ (Python about 10 MB, pandas about 10 MB more).
   Packages are checked against the fingerprints in assets/pyodide/pyodide-lock.json.
   Safety: never let the page's address, or anything else a visitor can change, decide where code is loaded from. */
(function(){
"use strict";
const MS = window.MS;
const VERSION = "0.27.7";
/* opened straight from a folder (file://), a browser may not read our own copy, so only then the CDN is used */
const BASE = location.protocol === "file:" ? "https://cdn.jsdelivr.net/pyodide/v"+VERSION+"/full/" : new URL("assets/pyodide/", location.href).href;
let pyPromise = null, pandasPromise = null, out = [];
const extraPromises = {};

const HELPER = [
"import ast as _ast",
"def _ms_run(src, ns):",
"    tree = _ast.parse(src)",
"    last = None",
"    if tree.body and isinstance(tree.body[-1], _ast.Expr):",
"        last = _ast.Expression(tree.body.pop().value)",
"    exec(compile(tree, '<cell>', 'exec'), ns)",
"    if last is not None:",
"        v = eval(compile(last, '<cell>', 'eval'), ns)",
"        if v is not None:",
"            return repr(v) if not hasattr(v, 'to_string') else v.to_string()",
"    return None"
].join("\n");

function loadScript(src){ return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("Couldn't load Python. Check your internet connection and try again.")); document.head.appendChild(s); }); }
/* a package that is missing, or that was changed (its fingerprint is wrong), is refused: say so */
const getPackage = (py, name) => py.loadPackage(name).then(() => { if(!py.loadedPackages[name]) throw new Error("Couldn't load "+name+". Check your internet connection and try again."); return py; });
/* Pyodide can wait for ever when one of its files is blocked. So look first whether they can be reached, and give up after 3 minutes. */
const reach = () => fetch(BASE+"pyodide-lock.json").then(r => { if(!r.ok) throw 0; }).catch(() => { throw new Error("Couldn't load Python here: this page can't reach Python's files. Check your internet connection and try again."); });
const patience = p => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error("Python is taking too long to load. Reload the page and try again.")), 180000); p.then(v => { clearTimeout(t); res(v); }, e => { clearTimeout(t); rej(e); }); });
MS.py = function(needPandas, extra){
  if(!pyPromise){
    pyPromise = patience(reach().then(() => loadScript(BASE+"pyodide.js")).then(() => window.loadPyodide({indexURL: BASE})).then(py => {
      py.setStdout({batched: s => out.push(s)}); py.setStderr({batched: s => out.push(s)});
      py.runPython(HELPER); return py;
    }));
    pyPromise.catch(() => { pyPromise = null; });
  }
  let p = pyPromise;
  if(needPandas){
    if(!pandasPromise){ pandasPromise = pyPromise.then(py => getPackage(py, "pandas")); pandasPromise.catch(() => { pandasPromise = null; }); }
    p = pandasPromise;
  }
  (extra || []).forEach(name => {
    if(!extraPromises[name]){ extraPromises[name] = pyPromise.then(py => getPackage(py, name)); extraPromises[name].catch(() => { delete extraPromises[name]; }); }
    const e = extraPromises[name]; p = p.then(() => e);
  });
  return p;
};
MS.pyNamespace = py => py.globals.get("dict")();

/* Runs code in a namespace; returns {text, value, error} */
MS.pyRun = function(py, code, ns){
  out = [];
  const run = py.globals.get("_ms_run");
  try { const v = run(code, ns); return {text: out.join("\n"), value: v === undefined ? null : v}; }
  catch(e){ return {text: out.join("\n"), error: plainError(String(e.message || e))}; }
  finally { run.destroy && run.destroy(); }
};

/* Python errors in plain words first, then Python's own message */
function plainError(msg){
  const lines = msg.trim().split("\n"), last = lines[lines.length-1] || msg;
  const m = last.match(/^(\w+Error|\w+Exception)/), kind = m ? m[1] : "";
  const nm = last.match(/name '([^']+)' is not defined/);
  const tips = {
    NameError: nm ? "Python doesn't know the name <b>"+nm[1]+"</b>. Check the spelling, and that it was made earlier." : "Python doesn't know one of the names. Check the spelling.",
    SyntaxError: "Python couldn't read a line. Look for a missing bracket, colon or quotation mark, or an unfinished line.",
    IndentationError: "The indentation (spaces at the start of a line) isn't right. Lines inside a loop, an if or a function need 4 spaces.",
    TypeError: "Two things that don't mix, such as text and a number. Check the types.",
    IndexError: "That list position doesn't exist. Lists count from 0, so the last of 24 is 23.",
    KeyError: "That key isn't in the dictionary (or column in the table). Check the spelling and the quotation marks.",
    ZeroDivisionError: "Dividing by zero isn't allowed.",
    AttributeError: "That thing doesn't have the part you asked for. Check the name after the dot."
  };
  const safe = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const hits = msg.match(/File "<cell>", line (\d+)/g) || [];
  const at = hits.length ? hits[hits.length-1].match(/(\d+)$/)[1] : null;
  return '<b>'+(tips[kind] || "Python stopped with an error.")+'</b>'+(at ? ' (line '+at+')' : '')+'<br><span class="pyraw">'+safe(last)+'</span>';
}

/* ---------- A code area with line numbers; Tab = 4 spaces; Ctrl-Enter runs ---------- */
MS.codeArea = function(host, code, onRun){
  host.insertAdjacentHTML("beforeend", '<div class="ed"><pre class="gut" aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Python code"></textarea></div>');
  const ta = host.querySelector(".ed:last-child textarea"), gut = host.querySelector(".ed:last-child .gut");
  const sync = () => { const n = ta.value.split("\n").length; let g = ""; for(let i=1;i<=n;i++) g += i+"\n"; gut.textContent = g; ta.style.height = Math.max(n*19.5 + 30, 60)+"px"; };
  ta.value = code; ta.addEventListener("input", sync);
  ta.addEventListener("keydown", e => {
    if(e.key === "Tab" && !e.shiftKey){ e.preventDefault(); const s = ta.selectionStart; ta.setRangeText("    ", s, ta.selectionEnd, "end"); sync(); }
    else if(e.key === "Enter" && (e.ctrlKey || e.metaKey) && onRun){ e.preventDefault(); onRun(); }
  });
  requestAnimationFrame(sync);
  return {get: () => ta.value, set: v => { ta.value = v; sync(); }, el: ta};
};

/* ---------- Live Python box with a goal ----------
   cfg: {code, setup, goal (Python expression, True when met), goalText, showMe, variants:[{from,to,goal}], pandas, packages (e.g. ["sqlite3"]), done (html), runOnly, loadMsg (text while loading),
         probe (Python expression giving JSON text) with onRun(data, result): called after every run, so a picture can follow the learner's code (v1.17)} */
MS.pybox = function(host, cfg, onDone){
  host.insertAdjacentHTML("beforeend", '<div class="pybox">'+
    (cfg.goalText ? '<p class="pygoal"><b>Goal:</b> '+cfg.goalText+'</p>' : '')+
    '<div class="pyed"></div>'+
    '<div class="btnrow"><button class="btn small pyrun">▶ Run</button><button class="btn small ghost pyreset">Reset</button><button class="btn small ghost pyshow" hidden>Show me</button><span class="hint">Ctrl-Enter runs too.</span></div>'+
    '<div class="pyout" aria-live="polite" hidden></div><div class="pydone"></div></div>');
  const box = host.querySelector(".pybox:last-child");
  const ed = MS.codeArea(box.querySelector(".pyed"), cfg.code, () => run());
  const outEl = box.querySelector(".pyout"), runBtn = box.querySelector(".pyrun");
  let misses = 0, met = false;
  async function run(){
    runBtn.disabled = true; outEl.hidden = false; outEl.className = "pyout";
    const fresh = !pyPromise || (cfg.pandas && !pandasPromise) || (cfg.packages || []).some(n => !extraPromises[n]);
    outEl.innerHTML = '<span class="hint">'+(!fresh ? "Running…" : (cfg.loadMsg || (cfg.pandas ? "Loading Python and pandas… (about 25 MB, first time only)" : "Loading Python… (about 10 MB, first time only)")))+'</span>';
    let py;
    try { py = await MS.py(!!cfg.pandas, cfg.packages); }
    catch(e){ outEl.innerHTML = '<span class="pyerr">'+e.message+'</span>'; runBtn.disabled = false; return; }
    const ns = MS.pyNamespace(py);
    if(cfg.setup) MS.pyRun(py, cfg.setup, ns);
    const r = MS.pyRun(py, ed.get(), ns);
    let html = r.text ? '<pre>'+esc(r.text)+'</pre>' : '';
    if(r.value) html += '<pre class="pyval">'+esc(r.value)+'</pre>';
    if(r.error) html += '<div class="pyerr">'+r.error+'</div>';
    if(!html) html = '<span class="hint">(No output. Use print() to show something.)</span>';
    outEl.innerHTML = html;
    let ok = !r.error && (cfg.runOnly || check(py, ns, cfg.goal));
    if(ok && cfg.variants) cfg.variants.forEach(v => { if(!ok) return; const ns2 = MS.pyNamespace(py); if(cfg.setup) MS.pyRun(py, cfg.setup, ns2); const r2 = MS.pyRun(py, ed.get().split(v.from).join(v.to), ns2); ok = !r2.error && check(py, ns2, v.goal); ns2.destroy && ns2.destroy(); });
    if(cfg.probe && cfg.onRun){ let snap = null; try { const j = py.globals.get("eval")(cfg.probe, ns); snap = JSON.parse(j); } catch(e){} cfg.onRun(snap, r); }
    ns.destroy && ns.destroy();
    runBtn.disabled = false;
    if(ok){
      outEl.classList.add("ok");
      if(!met){ met = true; box.classList.add("met"); box.querySelector(".pydone").innerHTML = cfg.done ? MS.sayBox(cfg.done) : ""; MS.react(true, cfg.runOnly ? "It ran!" : "Goal met!"); onDone && onDone(); }
    } else if(!cfg.runOnly){
      misses++;
      if(!r.error) outEl.insertAdjacentHTML("beforeend", '<p class="pymiss">Not quite the goal yet. '+(cfg.goalText ? 'Check: '+cfg.goalText : '')+'</p>');
      if(misses >= 2 && cfg.showMe) box.querySelector(".pyshow").hidden = false;
      MS.mood("think", 2500);
    }
  }
  function check(py, ns, goal){ if(!goal) return true; try { const v = py.globals.get("eval")(goal, ns); const b = v === true || (v && v.toJs ? !!v.toJs() : !!v); v && v.destroy && v.destroy(); return b; } catch(e){ return false; } }
  runBtn.onclick = run;
  box.querySelector(".pyreset").onclick = () => { ed.set(cfg.code); };
  box.querySelector(".pyshow").onclick = () => { ed.set(cfg.showMe); MS.say("Here's one way to do it. Press Run.", "", 3500); };
  return {run, editor: ed};
};

/* ---------- Live SQL box (SQLite inside the in-browser Python) ----------
   cfg: {code, setup (Python that builds the tables in the sqlite3 connection `con`), goalText, showMe, runOnly, done (html),
         onResult(result, sql, ask, box) after every query that works, check(result) → true when the goal is met; result = {cols:[…], rows:[[…]]}} */
const SQLHELP = [
"import sqlite3 as _sq, json as _json",
"def _ms_sql(con, q):",
"    cur = con.execute(q)",
"    cols = [d[0] for d in cur.description] if cur.description else []",
"    rows = cur.fetchall()[:200]",
"    return _json.dumps({'cols': cols, 'rows': [list(r) for r in rows]})"
].join("\n");
let sqlCon = null;
MS.sqlbox = function(host, cfg, onDone){
  host.insertAdjacentHTML("beforeend", '<div class="pybox sqlbox">'+
    (cfg.goalText ? '<p class="pygoal"><b>Goal:</b> '+cfg.goalText+'</p>' : '')+
    '<div class="pyed"></div>'+
    '<div class="btnrow"><button class="btn small pyrun">▶ Run</button><button class="btn small ghost pyreset">Reset</button><button class="btn small ghost pyshow" hidden>Show me</button><span class="hint">Ctrl-Enter runs too.</span></div>'+
    '<div class="pyout" aria-live="polite" hidden></div><div class="pydone"></div></div>');
  const box = host.querySelector(".sqlbox:last-child");
  const ed = MS.codeArea(box.querySelector(".pyed"), cfg.code, () => run());
  ed.el.setAttribute("aria-label", "SQL query");
  const outEl = box.querySelector(".pyout"), runBtn = box.querySelector(".pyrun");
  let misses = 0, met = false;
  async function run(){
    runBtn.disabled = true; outEl.hidden = false; outEl.className = "pyout";
    outEl.innerHTML = '<span class="hint">'+(pyPromise ? "Running…" : "Loading Python and SQLite… (about 10 MB, first time only)")+'</span>';
    let py;
    try { py = await MS.py(false, ["sqlite3"]); }
    catch(e){ outEl.innerHTML = '<span class="pyerr">'+e.message+'</span>'; runBtn.disabled = false; return; }
    if(!sqlCon){ sqlCon = MS.pyNamespace(py); MS.pyRun(py, SQLHELP+"\ncon = _sq.connect(':memory:')\n"+(cfg.setup || ""), sqlCon); }
    else if(cfg.setup && !box.dataset.setupDone){ MS.pyRun(py, cfg.setup, sqlCon); }
    box.dataset.setupDone = 1;
    sqlCon.set("_q", ed.get());
    const r = MS.pyRun(py, "_r = _ms_sql(con, _q)", sqlCon);
    let res = null, html = "";
    if(r.error) html = '<div class="pyerr">'+sqlError(r.error)+'</div>';
    else {
      try { res = JSON.parse(sqlCon.get("_r")); } catch(e){ res = null; }
      html = res ? table(res) : '<span class="hint">(No rows.)</span>';
    }
    outEl.innerHTML = html;
    runBtn.disabled = false;
    /* lets a page act out the query: ask(sql) runs an extra one and gives {cols, rows} or null (v1.12) */
    if(res && cfg.onResult) cfg.onResult(res, ed.get(), sql => { sqlCon.set("_q2", sql); const x = MS.pyRun(py, "_r2 = _ms_sql(con, _q2)", sqlCon); if(x.error) return null; try{ return JSON.parse(sqlCon.get("_r2")); }catch(e){ return null; } }, box);
    const ok = !!res && (cfg.runOnly || (cfg.check ? cfg.check(res) : true));
    if(ok){
      outEl.classList.add("ok");
      if(!met){ met = true; box.classList.add("met"); box.querySelector(".pydone").innerHTML = cfg.done ? MS.sayBox(cfg.done) : ""; MS.react(true, cfg.runOnly ? "It ran!" : "Goal met!"); onDone && onDone(res); }
    } else if(!cfg.runOnly){
      misses++;
      if(res) outEl.insertAdjacentHTML("beforeend", '<p class="pymiss">Not quite the goal yet. '+(cfg.goalText ? 'Check: '+cfg.goalText : '')+'</p>');
      if(misses >= 2 && cfg.showMe) box.querySelector(".pyshow").hidden = false;
      MS.mood("think", 2500);
    }
  }
  function table(res){
    if(!res.cols.length) return '<span class="hint">(Done. No rows returned.)</span>';
    return '<div class="sqlres"><table><tr>'+res.cols.map(c => '<th>'+esc(c)+'</th>').join("")+'</tr>'+
      res.rows.map(r => '<tr>'+r.map(v => '<td>'+esc(v === null ? "NULL" : (typeof v === "number" && !Number.isInteger(v) ? v.toFixed(3) : v))+'</td>').join("")+'</tr>').join("")+
      '</table></div><p class="hint">'+res.rows.length+' row'+(res.rows.length === 1 ? "" : "s")+'</p>';
  }
  function sqlError(html){
    const raw = html.replace(/<[^>]+>/g, " ");
    const m = raw.match(/OperationalError:\s*(.*)$/m);
    const msg = m ? m[1].trim() : raw.split("\n").pop();
    let tip = "SQLite couldn't run the query.";
    if(/syntax error/.test(msg)) tip = "SQLite couldn't read the query. Check the commas, the brackets, and the order: SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT.";
    else if(/no such column/.test(msg)) tip = "That column isn't in the table. Check the spelling.";
    else if(/no such table/.test(msg)) tip = "That table doesn't exist here. Check the name after FROM.";
    return '<b>'+tip+'</b><br><span class="pyraw">'+esc(msg)+'</span>';
  }
  runBtn.onclick = run;
  box.querySelector(".pyreset").onclick = () => { ed.set(cfg.code); };
  box.querySelector(".pyshow").onclick = () => { ed.set(cfg.showMe); MS.say("Here's one way to write it. Press Run.", "", 3500); };
  return {run, editor: ed};
};
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

/* ---------- Mini notebook (P4a): cells, run counter, Ctrl/Shift/Alt-Enter, Shift-Tab, %%time, ! ----------
   onEvent(name) is called with: ctrl, shift, alt, star, doc, time, bang */
MS.notebook = function(host, cells, onEvent){
  host.insertAdjacentHTML("beforeend", '<div class="nb"></div><p class="hint" style="margin-top:6px">Click a cell to select it. Shortcuts work while you type in a cell.</p>');
  const nb = host.querySelector(".nb");
  let count = 0, nsP = null;
  const getNs = async () => { const py = await MS.py(false); if(!nsP) nsP = MS.pyNamespace(py); return {py, ns:nsP}; };
  function addCell(code, after){
    const c = document.createElement("div"); c.className = "nbcell";
    c.innerHTML = '<div class="nbin"><span class="nbp">[ ]:</span><div class="nbed"></div></div><div class="nbout" hidden></div>';
    if(after && after.nextSibling) nb.insertBefore(c, after.nextSibling); else nb.appendChild(c);
    const ed = MS.codeArea(c.querySelector(".nbed"), code || "", null);
    c.ed = ed;
    ed.el.addEventListener("focus", () => select(c));
    ed.el.addEventListener("keydown", e => {
      if(e.key === "Enter" && (e.ctrlKey || e.metaKey)){ e.preventDefault(); runCell(c).then(() => onEvent("ctrl")); }
      else if(e.key === "Enter" && e.shiftKey){ e.preventDefault(); runCell(c).then(() => { let n = c.nextElementSibling; if(!n) n = addCell("", c); n.ed.el.focus(); onEvent("shift"); }); }
      else if(e.key === "Enter" && e.altKey){ e.preventDefault(); runCell(c).then(() => { const n = addCell("", c); n.ed.el.focus(); onEvent("alt"); }); }
      else if(e.key === "Tab" && e.shiftKey){ e.preventDefault(); showDoc(c); }
    });
    const o = c.querySelector(".nbout");
    o.addEventListener("click", () => o.classList.toggle("scroll"));
    o.addEventListener("dblclick", () => o.classList.toggle("collapsed"));
    return c;
  }
  function select(c){ nb.querySelectorAll(".nbcell").forEach(x => x.classList.toggle("sel", x === c)); }
  async function runCell(c){
    const p = c.querySelector(".nbp"), o = c.querySelector(".nbout");
    p.textContent = "[*]:"; onEvent("star");
    let src = c.ed.get(), timed = false, bang = null, slow = /time\.sleep|# slow/.test(src);
    if(/^%%time\s*\n?/.test(src)){ timed = true; src = src.replace(/^%%time\s*\n?/, ""); }
    const bm = src.match(/^!(.*)$/m); if(bm){ bang = bm[1].trim(); src = src.replace(/^!.*$/mg, ""); }
    await new Promise(r => setTimeout(r, slow ? 1200 : 250));
    const {py, ns} = await getNs();
    const t0 = performance.now();
    const r = MS.pyRun(py, src.replace(/time\.sleep\([^)]*\)/g, "pass"), ns);
    const ms = Math.max(1, Math.round(performance.now() - t0 + (slow ? 1000 : 0)));
    count++; p.textContent = "["+count+"]:";
    let html = "";
    if(bang !== null){ html += '<pre>'+esc(fakeShell(bang))+'</pre>'; onEvent("bang"); }
    if(r.text) html += '<pre>'+esc(r.text)+'</pre>';
    if(r.value) html += '<pre class="pyval">'+esc(r.value)+'</pre>';
    if(r.error) html += '<div class="pyerr">'+r.error+'</div>';
    if(timed){ html += '<pre class="pytime">CPU times: total: '+ms+' ms\nWall time: '+ms+' ms</pre>'; onEvent("time"); }
    o.hidden = !html; o.innerHTML = html;
  }
  async function showDoc(c){
    const ta = c.ed.el, before = ta.value.slice(0, ta.selectionStart);
    const m = before.match(/([A-Za-z_][\w.]*)\(\s*[^()]*$/) || before.match(/([A-Za-z_][\w.]*)\s*$/);
    let doc = "Put the cursor just after a function name and its opening bracket, like max(, then press Shift-Tab.";
    if(m){ const {py, ns} = await getNs(); try { const d = py.globals.get("eval")("("+m[1]+").__doc__ or ''", ns); doc = (m[1]+"\n\n"+String(d).split("\n\n")[0]).slice(0, 400); onEvent("doc"); } catch(e){ doc = "No documentation found for "+m[1]+"."; } }
    let pop = c.querySelector(".nbdoc"); if(!pop){ pop = document.createElement("pre"); pop.className = "nbdoc"; c.querySelector(".nbin").appendChild(pop); }
    pop.textContent = doc; clearTimeout(pop._t); pop._t = setTimeout(() => pop.remove(), 7000);
  }
  function fakeShell(cmd){
    if(/^ls\b/.test(cmd)) return "demand.csv\nnotebook.ipynb\nweather.csv";
    if(/^pip\b/.test(cmd)) return "Requirement already satisfied: "+(cmd.split(" ").pop());
    if(/^pwd\b/.test(cmd)) return "/home/molenwatt";
    return "(Simulated) ran: "+cmd;
  }
  cells.forEach(code => addCell(code));
  select(nb.firstElementChild);
};
})();
