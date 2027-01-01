// ============================================================
// National Test Practice – English 3 – app logic
// You normally only need to edit data.js.
// ============================================================

const STORE = "np-eng3-v1";
const LETTERS = ["A", "B", "C", "D", "E", "F"];
// Letters used in the word list, as in the real test (no J, Q, V, Z)
const WORD_LETTERS = "ABCDEFGHIKLMNOPRSTUWXY".split("");

// ---------- storage ----------
function loadScores() {
  try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
}
function saveScore(id, score, max) {
  const s = loadScores();
  const prev = s[id];
  s[id] = { best: prev ? Math.max(prev.best, score) : score, last: score, max };
  try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) {}
}
function resetAllScores() {
  try { localStorage.removeItem(STORE); } catch (e) {}
}

// ---------- helpers ----------
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function norm(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[‘’ʼ`]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/^[\s.,!?;:"]+|[\s.,!?;:"]+$/g, "")
    .trim();
}
function sameWord(input, answers) {
  const n = norm(input);
  return n !== "" && answers.some(a => norm(a) === n);
}
function matchesAny(input, patterns) {
  const n = norm(input);
  if (n.length < 2) return false;
  return patterns.some(p => new RegExp(p, "i").test(n));
}
function paras(arr) {
  return arr.map(p => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
}
function $(sel, root = document) { return root.querySelector(sel); }
function $all(sel, root = document) { return [...root.querySelectorAll(sel)]; }

// ---------- routing ----------
const app = document.getElementById("app");
window.addEventListener("hashchange", route);
document.addEventListener("DOMContentLoaded", route);

function route() {
  if (window.__cleanup) { try { window.__cleanup(); } catch (e) {} window.__cleanup = null; }
  const id = location.hash.replace("#", "");
  const ex = DATA.exercises.find(e => e.id === id);
  if (ex) renderExercise(ex); else renderHome();
  window.scrollTo(0, 0);
}

// ---------- home page ----------
function renderHome() {
  const scores = loadScores();
  let html = `
    <section class="intro card">
      <h2>Welcome!</h2>
      <p>Here you can practise for the course test in English 3. The tasks look like the ones in the real test.</p>
      <ul>
        <li>Choose a task below.</li>
        <li>Answer all the questions. Then click <b>Check my answers</b>.</li>
        <li>Your best score is saved in this browser.</li>
      </ul>
      <div class="gradekey">
        <b>What the colours mean</b>
        <div class="keyrow">
          <span class="badge lv0">Under 35 %</span>
          <span class="badge lv1">35 % ≈ E</span>
          <span class="badge lv2">50 % ≈ D</span>
          <span class="badge lv3">65 % ≈ C</span>
          <span class="badge lv4">80 % ≈ B</span>
          <span class="badge lv5">90 % ≈ A</span>
        </div>
        <p>The colours show roughly what grade your result would give on the real test. The grade limits vary from test to test, so this is only a rough guide.</p>
      </div>
    </section>`;

  for (const cat of DATA.categories) {
    html += `<section class="category"><h2>${esc(cat.title)} <span class="sv">${esc(cat.sv)}</span></h2>`;
    for (const t of cat.types) {
      const exs = DATA.exercises.filter(e => e.type === t.id);
      if (!exs.length) continue;
      html += `<div class="type"><h3>${esc(t.title)}</h3><p class="desc">${esc(t.desc)}</p><div class="grid">`;
      for (const ex of exs) {
        const sc = scores[ex.id];
        const badge = sc
          ? `<span class="badge ${level(sc.best, sc.max)}" title="${roughGrade(sc.best, sc.max)}">Best: ${sc.best} / ${sc.max}</span>`
          : `<span class="badge new">Not tried</span>`;
        html += `<a class="excard" href="#${ex.id}"><span class="extitle">${esc(ex.title)}</span>${badge}</a>`;
      }
      html += `</div></div>`;
    }
    html += `</section>`;
  }
  html += `<p class="reset-row"><button class="link" id="resetAll">Clear all my saved scores</button></p>`;
  app.innerHTML = html;
  $("#resetAll").onclick = () => {
    if (confirmReset()) { resetAllScores(); renderHome(); }
  };
}
function confirmReset() {
  // simple inline confirm without browser dialogs
  const btn = $("#resetAll");
  if (btn.dataset.armed) return true;
  btn.dataset.armed = "1";
  btn.textContent = "Click again to clear all scores";
  return false;
}

// ---------- exercise page ----------
function renderExercise(ex) {
  const type = DATA.categories.flatMap(c => c.types.map(t => ({ ...t, cat: c }))).find(t => t.id === ex.type);
  app.innerHTML = `
    <a class="back" href="#">&larr; All tasks</a>
    <div class="exhead">
      <span class="crumb">${esc(type.cat.title)} &middot; ${esc(type.title)}</span>
      <h2>${esc(ex.title)}</h2>
      <p class="instr">${esc(ex.instructions)}</p>
    </div>
    <div id="exbody"></div>
    <div class="actions">
      <button class="primary" id="checkBtn">Check my answers</button>
      <button id="showBtn" hidden>Show correct answers</button>
      <button id="retryBtn" hidden>Try again</button>
    </div>
    <div id="result" class="result" hidden></div>`;

  const body = $("#exbody");
  const r = RENDER[ex.type](ex, body);

  const state = { checked: false };
  function updateResult() {
    const { score, max } = r.score();
    const pct = Math.round((score / max) * 100);
    const res = $("#result");
    res.hidden = false;
    res.innerHTML = `<div class="big ${level(score, max)}">${score} / ${max}</div><div class="rough">${roughGrade(score, max)}</div><div>${message(pct)}</div>`;
    saveScore(ex.id, score, max);
  }
  r.onChange = () => { if (state.checked) updateResult(); };

  $("#checkBtn").onclick = () => {
    state.checked = true;
    r.check();
    updateResult();
    $("#checkBtn").hidden = true;
    $("#showBtn").hidden = false;
    $("#retryBtn").hidden = false;
    $("#result").scrollIntoView({ behavior: "smooth", block: "center" });
  };
  $("#showBtn").onclick = () => { r.reveal(); $("#showBtn").hidden = true; };
  $("#retryBtn").onclick = () => renderExercise(ex);
}

// Colour level based on the usual national test grade limits:
// under 35 % = not passed, 35 % = E, 50 % = D, 65 % = C, 80 % = B, 90 % = A
function level(score, max) {
  const pct = max ? (score / max) * 100 : 0;
  if (pct >= 90) return "lv5";
  if (pct >= 80) return "lv4";
  if (pct >= 65) return "lv3";
  if (pct >= 50) return "lv2";
  if (pct >= 35) return "lv1";
  return "lv0";
}

// A careful hint, e.g. "62 % – roughly D level". Grade limits vary between real tests.
function roughGrade(score, max) {
  const pct = max ? Math.round((score / max) * 100) : 0;
  const g = ["below E level", "roughly E level", "roughly D level", "roughly C level", "roughly B level", "roughly A level"][+level(score, max).slice(2)];
  return `${pct} % – ${g}`;
}

function message(pct) {
  if (pct === 100) return "Excellent! Everything is correct.";
  if (pct >= 80) return "Very good! Look at the questions marked in red.";
  if (pct >= 60) return "Good work. Read the text again and look at what you missed.";
  return "Keep practising. Look at the correct answers and try again later.";
}

// ---------- shared question builders ----------
let qCounter = 0;

function shuffled(n) {
  const a = [...Array(n).keys()];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// Options are shown in a new random order every time, so the right answer is not always in the same place.
function mcHTML(q, num) {
  const name = "q" + (++qCounter);
  const order = shuffled(q.options.length);
  return `<div class="q mc" data-answer="${q.answer}">
    <div class="qtext"><span class="num">${num}</span>${esc(q.q)}</div>
    <div class="opts">${order.map((orig, pos) => `
      <label class="opt"><input type="radio" name="${name}" value="${orig}"><span class="letter">${LETTERS[pos]}</span><span>${esc(q.options[orig])}</span></label>`).join("")}
    </div>
    <div class="fb"></div>
  </div>`;
}
function checkMC(el) {
  const ans = +el.dataset.answer;
  const chosen = $("input:checked", el);
  const ok = chosen && +chosen.value === ans;
  el.classList.add(ok ? "correct" : "wrong");
  $all("input", el).forEach(i => (i.disabled = true));
  return ok ? 1 : 0;
}
function revealMC(el) {
  const ans = +el.dataset.answer;
  const inp = $(`input[value="${ans}"]`, el);
  if (inp) inp.closest(".opt").classList.add("right-answer");
}

// short answer: keyword check + model answer + "count it" override
function shortHTML(q, num) {
  if (q.kind === "pair") {
    return `<div class="q short pair">
      <div class="qtext"><span class="num">${num}</span>${esc(q.q)} <span class="pts">(1 point – both parts needed)</span></div>
      <label class="pairlabel">${esc(q.labels[0])}</label>
      <input type="text" class="sa" autocomplete="off" spellcheck="false">
      <label class="pairlabel">${esc(q.labels[1])}</label>
      <input type="text" class="sa" autocomplete="off" spellcheck="false">
      <div class="fb"></div>
    </div>`;
  }
  if (q.kind === "short2") {
    const n = q.count || 2;   // number of answer lines = number of points
    const lines = Array.from({ length: n }, (_, k) =>
      `<input type="text" class="sa" autocomplete="off" spellcheck="false" placeholder="${esc(q.labels ? q.labels[k] : "Example " + (k + 1))}">`).join("\n      ");
    return `<div class="q short two">
      <div class="qtext"><span class="num">${num}</span>${esc(q.q)} <span class="pts">(${n} points)</span></div>
      ${lines}
      <div class="fb"></div>
    </div>`;
  }
  return `<div class="q short">
    <div class="qtext"><span class="num">${num}</span>${esc(q.q)}</div>
    <input type="text" class="sa" autocomplete="off" spellcheck="false" placeholder="Write a few words">
    <div class="fb"></div>
  </div>`;
}
function checkShort(el, q, onChange) {
  const inputs = $all("input.sa", el);
  inputs.forEach(i => (i.disabled = true));
  let pts = 0, max = 1;
  if (q.kind === "pair") {
    const ok = inputs.map((inp, k) => matchesAny(inp.value, q.parts[k]));
    ok.forEach((o, k) => inputs[k].classList.add(o ? "ok" : "bad"));
    pts = ok.every(Boolean) ? 1 : 0;
  } else if (q.kind === "short2") {
    max = q.count || 2;
    const used = new Set();
    for (const inp of inputs) {
      const idx = q.parts.findIndex((p, k) => !used.has(k) && matchesAny(inp.value, p));
      if (idx >= 0) { used.add(idx); pts++; inp.classList.add("ok"); } else inp.classList.add("bad");
    }
  } else {
    pts = matchesAny(inputs[0].value, q.accept) ? 1 : 0;
  }
  el.dataset.pts = pts;
  el.dataset.max = max;
  setShortState(el, pts, max);
  const model = q.kind === "pair"
    ? q.labels.map((l, k) => `${l} ${q.model[k]}`).join(" — ")
    : Array.isArray(q.model) ? q.model.join(" / ") : q.model;
  const fb = $(".fb", el);
  fb.innerHTML = `<div class="model"><b>Example of a correct answer:</b> ${esc(model)}</div>`;
  if (pts < max) {
    const b = document.createElement("button");
    b.className = "small";
    b.textContent = "My answer means the same – count it";
    b.onclick = () => {
      el.dataset.pts = max;
      setShortState(el, max, max);
      inputs.forEach(i => { i.classList.remove("bad"); i.classList.add("ok"); });
      b.remove();
      onChange && onChange();
    };
    fb.appendChild(b);
  }
}
function setShortState(el, pts, max) {
  el.classList.remove("correct", "wrong", "partly");
  el.classList.add(pts === max ? "correct" : pts > 0 ? "partly" : "wrong");
}

// ---------- renderers per task type ----------
const RENDER = {

  // Short news texts with MC questions
  news(ex, body) {
    qCounter = 0;
    let n = 0, html = "";
    for (const it of ex.items) {
      html += `<article class="card news"><h3>${esc(it.title)}</h3><div class="text">${paras(it.text)}</div>
        <div class="qs">${it.questions.map(q => mcHTML(q, ++n)).join("")}</div></article>`;
    }
    body.innerHTML = html;
    const r = {
      score() {
        const qs = $all(".q.mc", body);
        return { score: qs.filter(q => q.classList.contains("correct")).length, max: qs.length };
      },
      check() { $all(".q.mc", body).forEach(checkMC); },
      reveal() { $all(".q.mc", body).forEach(revealMC); }
    };
    return r;
  },

  // Longer text in parts, mixed MC and short answers
  long(ex, body) {
    qCounter = 0;
    let n = 0, html = "";
    const qList = [];
    for (const part of ex.parts) {
      html += `<section class="card part"><h3>${esc(part.title)}</h3>`;
      if (part.intro) html += `<p class="partintro">${esc(part.intro)}</p>`;
      if (part.text.length) html += `<div class="text long">${paras(part.text)}</div>`;
      html += `<div class="qs">`;
      for (const q of part.questions) {
        n++;
        qList.push(q);
        html += q.kind === "mc" ? mcHTML(q, n) : shortHTML(q, n);
      }
      html += `</div></section>`;
    }
    body.innerHTML = html;
    const els = () => $all(".q", body);
    const r = {
      score() {
        let s = 0, m = 0;
        els().forEach((el, i) => {
          const q = qList[i];
          if (q.kind === "mc") { m += 1; s += el.classList.contains("correct") ? 1 : 0; }
          else { m += q.kind === "short2" ? (q.count || 2) : 1; s += +(el.dataset.pts || 0); }
        });
        return { score: s, max: m };
      },
      check() {
        els().forEach((el, i) => {
          const q = qList[i];
          if (q.kind === "mc") checkMC(el); else checkShort(el, q, () => r.onChange());
        });
      },
      reveal() {
        els().forEach((el, i) => { if (qList[i].kind === "mc") revealMC(el); });
      }
    };
    return r;
  },

  // Listening – an embedded official player plus questions in parts
  lecture(ex, body) {
    const v = ex.video || {};
    // YouTube with end times per part = test mode: the page controls playback
    if (v.type === "youtube" && ex.parts.some(p => p.end != null)) return listeningTestMode(ex, body);
    let player = "";
    // YouTube with start times per part = one player per part; otherwise one player for the whole recording
    const perPart = v.type === "youtube" && ex.parts.some(p => p.start != null);
    if (v.type === "ted") {
      player = `<div class="player"><iframe src="https://embed.ted.com/talks/${encodeURIComponent(v.slug)}" title="${esc(ex.title)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen loading="lazy"></iframe></div>`;
    } else if (v.type === "youtube" && !perPart) {
      player = `<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?rel=0&cc_load_policy=0" title="${esc(ex.title)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen loading="lazy"></iframe></div>`;
    }
    body.innerHTML = `<div class="card listen${player ? " sticky" : ""}">
        ${player}
        <p class="credit">${esc(ex.credit || "")}${ex.sourceUrl ? ` · <a href="${esc(ex.sourceUrl)}" target="_blank" rel="noopener">Open the recording in a new tab</a> if the player does not load.` : ""}</p>
      </div><div class="lq"></div>`;
    const inner = $(".lq", body);
    const parts = ex.parts.map(p => ({ title: p.title, intro: p.cue ? "▶ " + p.cue : "", text: [], questions: p.questions }));
    const r = RENDER.long({ ...ex, parts }, inner);
    if (perPart) {
      // one player per part that starts and stops automatically
      $all("section.part", inner).forEach((sec, i) => {
        const p = ex.parts[i];
        if (p.start == null) return;
        const div = document.createElement("div");
        div.className = "player";
        div.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?start=${p.start}${p.end ? "&end=" + p.end : ""}&rel=0&cc_load_policy=0" title="${esc(ex.title)} – ${esc(p.title)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen loading="lazy"></iframe>`;
        sec.insertBefore(div, $(".qs", sec));
      });
    }
    return r;
  },

  // What's the topic? – short clips read by the computer, matched to topics
  // With a recorded file (ex.audio) the topic task uses the plain audio player; otherwise the browser's voices
  topic(ex, body) { return ex.audio ? audioMode({ ...ex, items: ex.clips.map(c => c.answer) }, body) : topicTestMode(ex, body); },
  // Recorded tests with the pauses built into the audio file
  audio(ex, body) { return audioMode(ex, body); },
  match(ex, body) { return audioMode(ex, body); },

  // Articles use the same renderer as longer texts
  articles(ex, body) { return RENDER.long(ex, body); },

  // Mini-texts and "What's the context?" use the same renderer as news texts
  mini(ex, body) { return RENDER.news(ex, body); },
  context(ex, body) { return RENDER.news(ex, body); },

  // Rephrase – 3 to 5 words, must include the given word
  rephrase(ex, body) {
    const ex1 = (ex.examples || []).map(e => `
      <div class="example"><div>${esc(e.sentence)}</div><div class="key">${esc(e.key)}</div>
      <div>${esc(e.before)} <u><i>${esc(e.answer)}</i></u> ${esc(e.after)}</div></div>`).join("");
    body.innerHTML = (ex1 ? `<div class="card examples"><h3>Example</h3>${ex1}</div>` : "") +
      `<div class="card">${ex.items.map((it, i) => `
        <div class="q reph" data-i="${i}">
          <div class="qtext"><span class="num">${i + 1}</span>${esc(it.sentence)}</div>
          <div class="key">${esc(it.key)}</div>
          <div class="sent">${esc(it.before)} <input type="text" class="gap wide" autocomplete="off" spellcheck="false" autocapitalize="off"> ${esc(it.after)}</div>
          <div class="fb"></div>
        </div>`).join("")}</div>`;
    const els = () => $all(".q.reph", body);
    const r = {
      score() { return { score: els().filter(e => e.classList.contains("correct")).length, max: els().length }; },
      check() {
        els().forEach(el => {
          const it = ex.items[+el.dataset.i];
          const inp = $("input", el);
          const val = norm(inp.value);
          const words = val ? val.split(" ") : [];
          const count = words.length + words.filter(w => /'(s|d|ll|re|ve|m)$|n't$/.test(w)).length;
          const hasKey = words.some(w => w.replace(/[^a-z']/g, "").replace(/n't$|'(s|d|ll|re|ve|m)$/, "") === it.key.toLowerCase());
          const ok = it.answers.some(a => norm(a) === val);
          inp.disabled = true;
          inp.classList.add(ok ? "ok" : "bad");
          el.classList.add(ok ? "correct" : "wrong");
          const fb = $(".fb", el);
          let msg = "";
          if (!ok) {
            if (!val) msg = "";
            else if (!hasKey) msg = `You must use the word <b>${esc(it.key)}</b> without changing it. `;
            else if (count < 3 || count > 5) msg = `Use between three and five words (you used ${count}). `;
          }
          fb.innerHTML = `${msg ? `<div>${msg}</div>` : ""}<div class="model"><b>Example of a correct answer:</b> ${esc(it.before)} <u>${esc(it.answers[0])}</u> ${esc(it.after)}</div>`;
          if (!ok && val && hasKey && count >= 3 && count <= 5) {
            const b = document.createElement("button");
            b.className = "small";
            b.textContent = "My answer means the same – count it";
            b.onclick = () => {
              el.classList.remove("wrong"); el.classList.add("correct");
              inp.classList.remove("bad"); inp.classList.add("ok");
              b.remove(); r.onChange && r.onChange();
            };
            fb.appendChild(b);
          }
        });
      },
      reveal() {
        els().forEach(el => {
          const it = ex.items[+el.dataset.i];
          if (el.classList.contains("wrong") || it.answers.length > 1) {
            const m = $(".model", el);
            if (m) m.innerHTML = `<b>Accepted answers:</b> ${it.answers.map(esc).join(" / ")}`;
          }
        });
      }
    };
    return r;
  },

  // Word explanations – choose the word from a lettered list
  words(ex, body) {
    const list = ex.words.map((w, i) => ({ letter: WORD_LETTERS[i], word: w }));
    const opts = `<option value="">–</option>` + list.map(l => `<option value="${esc(l.word)}">${l.letter}&nbsp;&nbsp;${esc(l.word)}</option>`).join("");
    body.innerHTML = `
      <div class="wordsLayout">
        <div class="card wordlist"><h3>Words</h3><ul>${list.map(l => `<li><b>${l.letter}</b> ${esc(l.word)}</li>`).join("")}</ul></div>
        <div class="card defs">${ex.items.map((it, i) => `
          <div class="q def" data-answer="${esc(it.answer)}">
            <div class="qtext"><span class="num">${i + 1}</span>${esc(it.def)}</div>
            <select>${opts}</select>
            <div class="fb"></div>
          </div>`).join("")}
        </div>
      </div>`;
    const els = () => $all(".q.def", body);
    return {
      score() { return { score: els().filter(e => e.classList.contains("correct")).length, max: els().length }; },
      check() {
        els().forEach(el => {
          const sel = $("select", el);
          const ok = sel.value === el.dataset.answer;
          el.classList.add(ok ? "correct" : "wrong");
          sel.disabled = true;
        });
      },
      reveal() {
        els().forEach(el => {
          if (el.classList.contains("wrong")) {
            const l = list.find(x => x.word === el.dataset.answer);
            $(".fb", el).innerHTML = `Correct answer: <b>${l.letter} ${esc(l.word)}</b>`;
          }
        });
      }
    };
  },

  // One-word gaps in separate sentences
  owg(ex, body) {
    body.innerHTML = `<div class="card">${ex.items.map((it, i) => {
      const [a, b] = it.text.split("___");
      return `<div class="q gapq" data-i="${i}">
        <div class="qtext"><span class="num">${i + 1}</span><span class="sent">${esc(a).replace(/\n/g, "<br>")}<input type="text" class="gap" autocomplete="off" spellcheck="false" autocapitalize="off">${esc(b || "").replace(/\n/g, "<br>")}</span></div>
        <div class="fb"></div>
      </div>`;
    }).join("")}</div>`;
    const els = () => $all(".q.gapq", body);
    return {
      score() { return { score: els().filter(e => e.classList.contains("correct")).length, max: els().length }; },
      check() {
        els().forEach(el => {
          const it = ex.items[+el.dataset.i];
          const inp = $("input", el);
          const ok = sameWord(inp.value, it.answers);
          el.classList.add(ok ? "correct" : "wrong");
          inp.classList.add(ok ? "ok" : "bad");
          inp.disabled = true;
        });
      },
      reveal() {
        els().forEach(el => {
          const it = ex.items[+el.dataset.i];
          const label = it.answers.length > 1 ? "Possible answers" : "Correct answer";
          $(".fb", el).innerHTML = `${label}: <b>${it.answers.map(esc).join(" / ")}</b>`;
        });
      }
    };
  },

  // Text with gaps – write one word
  cloze(ex, body) {
    const html = ex.text.map(p => `<p>${esc(p).replace(/\[(\d+)\]/g, (m, n) =>
      `<span class="gapwrap" data-n="${n}"><span class="gapnum">${n}</span><input type="text" class="gap" autocomplete="off" spellcheck="false" autocapitalize="off"></span>`)}</p>`).join("");
    body.innerHTML = `<div class="card text cloze">${html}</div><div class="card keylist" id="key" hidden></div>`;
    const gaps = () => $all(".gapwrap", body);
    const r = {
      score() { return { score: gaps().filter(g => g.classList.contains("ok")).length, max: gaps().length }; },
      check() {
        gaps().forEach(g => {
          const inp = $("input", g);
          const ok = sameWord(inp.value, ex.answers[g.dataset.n]);
          g.classList.add(ok ? "ok" : "bad");
          inp.disabled = true;
        });
      },
      reveal() {
        gaps().forEach(g => {
          if (g.classList.contains("bad")) {
            const s = document.createElement("span");
            s.className = "correction";
            s.textContent = ex.answers[g.dataset.n][0];
            g.appendChild(s);
          }
        });
        const key = $("#key");
        key.hidden = false;
        key.innerHTML = `<h3>All accepted answers</h3><ol>${Object.keys(ex.answers).map(n =>
          `<li value="${n}">${ex.answers[n].map(esc).join(" / ")}</li>`).join("")}</ol>`;
      }
    };
    return r;
  },

  // Text with gaps – choose A, B, C or D
  mccloze(ex, body) {
    const html = ex.text.map(p => `<p>${esc(p).replace(/\[(\d+)\]/g, (m, n) => {
      const g = ex.gaps[n];
      return `<span class="gapwrap" data-n="${n}"><span class="gapnum">${n}</span><select class="gapsel"><option value="">…</option>${
        g.options.map((o, i) => `<option value="${i}">${LETTERS[i]}&nbsp; ${esc(o)}</option>`).join("")}</select></span>`;
    })}</p>`).join("");
    body.innerHTML = `<div class="card text cloze">${html}</div>`;
    const gaps = () => $all(".gapwrap", body);
    return {
      score() { return { score: gaps().filter(g => g.classList.contains("ok")).length, max: gaps().length }; },
      check() {
        gaps().forEach(g => {
          const sel = $("select", g);
          const ok = sel.value !== "" && +sel.value === ex.gaps[g.dataset.n].answer;
          g.classList.add(ok ? "ok" : "bad");
          sel.disabled = true;
        });
      },
      reveal() {
        gaps().forEach(g => {
          if (g.classList.contains("bad")) {
            const gap = ex.gaps[g.dataset.n];
            const s = document.createElement("span");
            s.className = "correction";
            s.textContent = LETTERS[gap.answer] + " " + gap.options[gap.answer];
            g.appendChild(s);
          }
        });
      }
    };
  }
};


// ============================================================
// LISTENING TEST MODE
// Works like the national test: reading time, the recording plays and
// stops automatically, answer time, next part. Students cannot pause or skip
// in the recording (the YouTube controls are hidden).
// Part settings in data: end (seconds, where the part stops – leave out on
// the last part), read (reading time in seconds), answer (answer time).
// A part with noAudio: true only has questions (e.g. "After listening").
// ============================================================
function loadYouTubeApi() {
  return new Promise((resolve, reject) => {
    if (window.YT && window.YT.Player) return resolve();
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(); };
    if (!document.getElementById("yt-api")) {
      const sc = document.createElement("script");
      sc.id = "yt-api";
      sc.src = "https://www.youtube.com/iframe_api";
      sc.onerror = reject;
      document.head.appendChild(sc);
    }
    setTimeout(() => reject(new Error("timeout")), 12000);
  });
}

function fmt(sec) {
  sec = Math.max(0, Math.round(sec));
  return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
}

function listeningTestMode(ex, body) {
  const v = ex.video;
  body.innerHTML = `
    <aside class="lpanel vpanel">
      <div class="player locked"><div id="ytp"></div><div class="shield" title="The recording is controlled by the page"></div></div>
      <div class="lstatus">
        <div class="phase">Press <b>Start</b> when you are ready.</div>
        <div class="timer"></div>
        <div class="bar"><span></span></div>
        <div class="lbtns">
          <button class="primary" id="lstart">Start</button>
          <button id="lskip" hidden>I’m ready – continue</button>
        </div>
      </div>
      <p class="credit">${esc(ex.credit || "")}</p>
    </aside>
    <div class="lq"></div>`;
  const inner = $(".lq", body);
  const parts = ex.parts.map(p => ({ title: p.title, intro: "", text: [], questions: p.questions }));
  const r = RENDER.long({ ...ex, parts }, inner);
  document.body.classList.add("has-lpanel", "has-vpanel");

  // question numbers per part, for the labels
  let n = 0;
  const ranges = ex.parts.map(p => { const a = n + 1; n += p.questions.length; return a === n ? `question ${a}` : `questions ${a}–${n}`; });
  const sections = $all("section.part", inner);

  // build the sequence of steps: read → play → pause (answer + read ahead) → play → … → final pause
  const pause = ex.pause || 60;
  const audio = ex.parts.map((p, i) => ({ p, i })).filter(x => !x.p.noAudio);
  const after = ex.parts.map((p, i) => ({ p, i })).filter(x => x.p.noAudio);
  const steps = [];
  let from = 0;
  audio.forEach((x, k) => {
    if (k === 0) steps.push({ kind: "pause", i: x.i, secs: ex.readTime || 60, label: `Read through ${ranges[x.i]}.` });   // reading time before the recording starts
    steps.push({ kind: "play", i: x.i, from, to: x.p.end != null ? x.p.end : null });
    if (x.p.end != null) from = x.p.end;
    const nxt = audio[k + 1];
    if (nxt) {
      steps.push({ kind: "pause", i: nxt.i, secs: pause, label: `Now answer ${ranges[x.i]} and read through ${ranges[nxt.i]}.` });
    } else {
      const extra = after.length ? ` and ${after.map(a => ranges[a.i]).join(" and ")}` : "";
      steps.push({ kind: "pause", i: -1, secs: pause, label: `Now answer ${ranges[x.i]}${extra}, and check all your answers.` });
    }
  });

  const phase = $(".phase", body), timer = $(".timer", body), bar = $(".bar span", body);
  const startBtn = $("#lstart", body), skipBtn = $("#lskip", body);
  let player = null, ready = false, stepIdx = -1, tick = null, stopped = false;
  let ytState = -1, priming = false, watchdog = null;
  // No subtitles, as in the real test. YouTube has no official "off" setting for embeds
  // (it follows each viewer's own preference), so the captions module is unloaded
  // every time playback starts.
  function noSubtitles() {
    try { player.unloadModule("captions"); } catch (e) {}
    try { player.unloadModule("cc"); } catch (e) {}
  }
  const playerBox = $(".player", body);
  // Phones only allow playback that started from a tap. If a clip does not start,
  // the shield is lifted so the student can tap the video itself.
  function needTap(msg) {
    playerBox.classList.remove("locked");
    playerBox.classList.add("tapme");
    phase.innerHTML = msg;
    // on phones the video may have been scrolled away – bring it back so it can be tapped
    if (window.innerWidth <= 1000) playerBox.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function relock() {
    playerBox.classList.add("locked");
    playerBox.classList.remove("tapme");
  }
  function watch(msg) {
    clearTimeout(watchdog);
    watchdog = setTimeout(() => { if (!stopped && ytState !== 1 && ytState !== 3) needTap(msg); }, 2500);
  }

  function setActive(i) {
    sections.forEach((s, k) => s.classList.toggle("active", k === i));
  }
  function clear() { if (tick) { clearInterval(tick); tick = null; } }
  function countdown(secs, label, done) {
    const t0 = Date.now();
    phase.innerHTML = label;
    skipBtn.hidden = false;
    const upd = () => {
      const left = secs - (Date.now() - t0) / 1000;
      timer.textContent = fmt(left);
      bar.style.width = Math.min(100, (1 - left / secs) * 100) + "%";
      if (left <= 0) { clear(); done(); }
    };
    upd(); tick = setInterval(upd, 250);
    skipBtn.onclick = () => { clear(); done(); };
  }
  function next() {
    if (stopped) return;
    clear(); clearTimeout(watchdog);
    stepIdx++;
    const st = steps[stepIdx];
    if (!st) return finish();
    if (st.kind === "pause") {
      setActive(st.i);
      if (st.i >= 0) sections[st.i].scrollIntoView({ behavior: "smooth", block: "start" });
      $(".lstatus", body).classList.remove("playing");
      countdown(st.secs, st.label, next);
    } else if (st.kind === "play") {
      setActive(st.i);
      skipBtn.hidden = true;
      $(".lstatus", body).classList.add("playing");
      phase.innerHTML = `<b>${esc(ex.parts[st.i].title)}</b> – listen.`;
      timer.textContent = "";
      watch(`<b>${esc(ex.parts[st.i].title)}</b> – <b>tap the video</b> to start the recording.`);
      player.seekTo(st.from, true);
      player.playVideo();
      tick = setInterval(() => {
        const t = player.getCurrentTime ? player.getCurrentTime() : 0;
        if (st.to != null && t >= st.to) { player.pauseVideo(); next(); }
      }, 200);
    }
  }
  function finish() {
    clear();
    $(".lstatus", body).classList.remove("playing");
    skipBtn.hidden = true;
    phase.innerHTML = "<b>Time is up.</b> Click <b>Check my answers</b> below.";
    timer.textContent = "";
    bar.style.width = "100%";
    setActive(-1);
    const cb = $("#checkBtn"); if (cb) cb.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  startBtn.disabled = true;
  startBtn.textContent = "Loading…";
  loadYouTubeApi().then(() => {
    if (stopped) return;
    player = new YT.Player("ytp", {
      host: "https://www.youtube-nocookie.com",
      videoId: v.id,
      playerVars: { controls: 0, disablekb: 1, rel: 0, modestbranding: 1, playsinline: 1, cc_load_policy: 0, cc_lang_pref: "en", hl: "en", iv_load_policy: 3, fs: 0 },
      events: {
        onReady: () => { noSubtitles(); ready = true; startBtn.disabled = false; startBtn.textContent = "Start"; },
        onStateChange: e => {
          ytState = e.data;
          if (e.data === 1) noSubtitles();
          if (e.data === 1) {
            clearTimeout(watchdog);
            if (playerBox.classList.contains("tapme")) relock();
            if (priming) {           // the player has been unlocked by the Start tap – stop and begin
              priming = false;
              player.pauseVideo(); player.seekTo(0, true); player.unMute();
              phase.innerHTML = "";
              next();
              return;
            }
            const cur = steps[stepIdx];
            if (cur && cur.kind === "play") phase.innerHTML = `<b>${esc(ex.parts[cur.i].title)}</b> – listen.`;
          }
          const st = steps[stepIdx];
          if (e.data === 0 && st && st.kind === "play") next(); // recording ended
        }
      }
    });
  }).catch(() => {
    phase.innerHTML = `The player could not be loaded here. ${ex.sourceUrl ? `<a href="${esc(ex.sourceUrl)}" target="_blank" rel="noopener">Open the recording</a> and listen to it from start to finish.` : ""}`;
    startBtn.hidden = true;
  });
  startBtn.onclick = () => {
    if (!ready) return;
    startBtn.hidden = true;
    priming = true;
    phase.innerHTML = "Starting the player…";
    watch("Your browser needs one tap: <b>tap the video</b> to start the player. It will stop straight away.");
    try { player.mute(); player.playVideo(); } catch (e) {}
  };

  window.__cleanup = () => {
    stopped = true; clear(); clearTimeout(watchdog);
    document.body.classList.remove("has-lpanel", "has-vpanel");
    try { if (player && player.destroy) player.destroy(); } catch (e) {}
  };
  return r;
}


// ============================================================
// RECORDED TESTS – an audio file with the pauses built in.
// The student presses Start once; there is no pause or seek, as in the test.
// ex.audio: file path. ex.topics + ex.items: matching task; otherwise ex.parts.
// ============================================================
function audioMode(ex, body) {
  body.innerHTML = `
    <aside class="lpanel apanel">
      <div class="aplayer">
        <div class="aicon">🎧</div>
        <div class="atime"><span class="cur">0:00</span> / <span class="dur">–:––</span></div>
        <div class="abar"><span></span></div>
      </div>
      <div class="lstatus">
        <div class="phase">Turn up the sound and press <b>Start</b>. The pauses are in the recording – do not stop it.</div>
        <div class="lbtns">
          <button class="primary" id="astart">Start</button>
          <button id="aagain" hidden>Listen again from the start</button>
        </div>
      </div>
      <p class="credit">${esc(ex.credit || "")}</p>
    </aside>
    <div class="lq"></div>`;
  document.body.classList.add("has-lpanel", "has-apanel");
  const audio = new Audio(ex.audio);
  audio.preload = "metadata";
  const cur = $(".cur", body), dur = $(".dur", body), bar = $(".abar span", body), phase = $(".phase", body);
  const startBtn = $("#astart", body), againBtn = $("#aagain", body);
  audio.addEventListener("loadedmetadata", () => { dur.textContent = fmt(audio.duration); });
  audio.addEventListener("timeupdate", () => {
    cur.textContent = fmt(audio.currentTime);
    if (audio.duration) bar.style.width = (audio.currentTime / audio.duration * 100) + "%";
  });
  audio.addEventListener("ended", () => {
    phase.innerHTML = "<b>The recording has finished.</b> Click <b>Check my answers</b> below.";
    againBtn.hidden = false;
    const cb = $("#checkBtn"); if (cb) cb.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  function play(fromStart) {
    if (fromStart) audio.currentTime = 0;
    audio.play().then(() => {
      startBtn.hidden = true; againBtn.hidden = true;
      phase.innerHTML = "<b>Listening…</b> Follow the instructions in the recording.";
    }).catch(() => {
      phase.innerHTML = "The recording could not start. Press <b>Start</b> again.";
      startBtn.hidden = false;
    });
  }
  startBtn.onclick = () => play(false);
  againBtn.onclick = () => play(true);
  window.__cleanup = () => { try { audio.pause(); audio.src = ""; } catch (e) {} document.body.classList.remove("has-lpanel", "has-apanel"); };

  const inner = $(".lq", body);
  if (!ex.topics) {
    const parts = ex.parts.map(p => ({ title: p.title, intro: p.intro || "", text: [], questions: p.questions }));
    return RENDER.long({ ...ex, parts }, inner);
  }
  // matching task: each letter once, more letters than items
  const letters = Object.keys(ex.topics);
  const opts = () => `<option value="">–</option>` + letters.map(l => `<option value="${l}">${l} ${esc(ex.topics[l])}</option>`).join("");
  inner.innerHTML = `
    <div class="card topics"><h3>${esc(ex.listTitle || "Topics")}</h3>
      <ul>${letters.map(l => `<li><b>${l}</b> ${esc(ex.topics[l])}</li>`).join("")}</ul>
    </div>
    <div class="card">
      ${ex.example ? `<div class="q example"><div class="qtext"><span class="num">Ex</span>Example: <b>${ex.example}</b> – ${esc(ex.topics[ex.example])}</div></div>` : ""}
      <div class="tgrid">${ex.items.map((a, i) => `
        <div class="q topicq" data-i="${i}">
          <div class="qtext"><span class="num">${i + 1}</span></div>
          <select>${opts()}</select>
          <div class="fb"></div>
        </div>`).join("")}</div>
    </div>`;
  const sels = $all(".topicq select", inner);
  const refresh = () => {
    const used = new Set(sels.map(s => s.value).filter(Boolean));
    if (ex.example) used.add(ex.example);
    sels.forEach(s => [...s.options].forEach(o => { if (o.value) o.disabled = used.has(o.value) && s.value !== o.value; }));
  };
  sels.forEach(s => s.addEventListener("change", refresh));
  refresh();
  const els = () => $all(".q.topicq", inner);
  return {
    score() { return { score: els().filter(e => e.classList.contains("correct")).length, max: els().length }; },
    check() {
      els().forEach(el => {
        const sel = $("select", el);
        el.classList.add(sel.value === ex.items[+el.dataset.i] ? "correct" : "wrong");
        sel.disabled = true;
      });
    },
    reveal() {
      els().forEach(el => {
        const a = ex.items[+el.dataset.i];
        if (el.classList.contains("wrong")) $(".fb", el).innerHTML = `Correct answer: <b>${a} ${esc(ex.topics[a])}</b>`;
      });
    }
  };
}

// ============================================================
// WHAT'S THE TOPIC? – clips read aloud with the browser's speech synthesis
// ============================================================
function getVoices() {
  return new Promise(resolve => {
    const synth = window.speechSynthesis;
    if (!synth) return resolve([]);
    let v = synth.getVoices();
    if (v.length) return resolve(v);
    const done = () => resolve(synth.getVoices());
    synth.onvoiceschanged = done;
    setTimeout(done, 1500);
  });
}
function pickVoice(voices, lang) {
  const en = voices.filter(v => /^en[-_]/i.test(v.lang));
  const good = v => /natural|neural|premium|enhanced|google|daniel|karen|moira|samantha|serena|tessa|arthur|martha/i.test(v.name);
  const same = en.filter(v => v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase());
  return same.find(good) || same[0] || en.find(good) || en[0] || null;
}
function speakText(text, voice) {
  // split into sentences – long single utterances get cut off in some browsers
  const parts = text.match(/[^.!?]+[.!?]+["”’]?\s*|[^.!?]+$/g) || [text];
  return new Promise(resolve => {
    const synth = window.speechSynthesis;
    let i = 0;
    const next = () => {
      if (i >= parts.length || window.__topicStopped) return resolve();
      const u = new SpeechSynthesisUtterance(parts[i++].trim());
      if (voice) { try { u.voice = voice; } catch (e) {} u.lang = voice.lang; }
      u.rate = 0.95;
      u.onend = next; u.onerror = next;
      synth.speak(u);
    };
    next();
  });
}
function playAudioFile(src) {
  return new Promise(resolve => {
    const a = new Audio(src);
    a.onended = resolve; a.onerror = resolve;
    a.play().catch(resolve);
    window.__topicAudio = a;
  });
}

function topicTestMode(ex, body) {
  const letters = Object.keys(ex.topics);
  const opts = (used) => `<option value="">–</option>` + letters.map(l => `<option value="${l}">${l}&nbsp;&nbsp;${esc(ex.topics[l])}</option>`).join("");
  body.innerHTML = `
    <aside class="lpanel vpanel">
      <div class="lstatus">
        <div class="phase">Press <b>Start</b> when you are ready.</div>
        <div class="timer"></div>
        <div class="bar"><span></span></div>
        <div class="lbtns">
          <button class="primary" id="lstart">Start</button>
          <button id="lskip" hidden>I’m ready – continue</button>
        </div>
      </div>
      <p class="credit">The clips are read by your computer’s built-in voices.</p>
    </aside>
    <div class="card topics"><h3>What’s the topic?</h3>
      <ul>${letters.map(l => `<li><b>${l}</b> ${esc(ex.topics[l])}</li>`).join("")}</ul>
    </div>
    <div class="card">
      <div class="tgrid">${ex.clips.map((c, i) => `
        <div class="q topicq" data-i="${i}">
          <div class="qtext"><span class="num">${i + 1}</span></div>
          <select>${opts()}</select>
          <div class="fb"></div>
        </div>`).join("")}</div>
    </div>`;
  document.body.classList.add("has-lpanel", "has-vpanel");

  const sels = $all(".topicq select", body);
  function refreshDisabled() {
    const used = new Set(sels.map(s => s.value).filter(Boolean));
    sels.forEach(s => [...s.options].forEach(o => { if (o.value) o.disabled = used.has(o.value) && s.value !== o.value; }));
  }
  sels.forEach(s => s.addEventListener("change", refreshDisabled));
  refreshDisabled();

  const phase = $(".phase", body), timer = $(".timer", body), bar = $(".bar span", body);
  const startBtn = $("#lstart", body), skipBtn = $("#lskip", body);
  const status = $(".lstatus", body);
  let tick = null, stopped = false, voices = [];
  window.__topicStopped = false;

  function clear() { if (tick) { clearInterval(tick); tick = null; } }
  function countdown(secs, label) {
    return new Promise(resolve => {
      status.classList.remove("playing");
      const t0 = Date.now();
      phase.innerHTML = label;
      skipBtn.hidden = false;
      const fin = () => { clear(); skipBtn.hidden = true; resolve(); };
      const upd = () => {
        const left = secs - (Date.now() - t0) / 1000;
        timer.textContent = fmt(left);
        bar.style.width = Math.min(100, (1 - left / secs) * 100) + "%";
        if (left <= 0) fin();
      };
      upd(); tick = setInterval(upd, 250);
      skipBtn.onclick = fin;
    });
  }
  async function play(label, clip, announce) {
    status.classList.add("playing");
    phase.innerHTML = label;
    if (announce) await speakText(announce, pickVoice(voices, "en-GB"));
    if (stopped) return;
    if (clip.audio) await playAudioFile(clip.audio);
    else await speakText(clip.text, pickVoice(voices, clip.lang || "en-GB"));
  }
  function highlight(i) { $all(".q", body).forEach((q, k) => q.classList.toggle("now", k === i)); }

  async function run() {
    await countdown(ex.readTime || 40, "Read through the list of topics. Remember: you can only use each letter once.");
    if (stopped) return;
    const words = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
    for (let i = 0; i < ex.clips.length; i++) {
      if (stopped) return;
      highlight(i);
      await play(`Speaker ${i + 1} – listen.`, ex.clips[i], `Number ${words[i] || i + 1}.`);
      if (stopped) return;
      await countdown(ex.gap || 20, `Choose the topic for speaker ${i + 1}.`);
    }
    highlight(-1);
    await countdown(ex.checkTime || 60, "Check all your answers.");
    if (stopped) return;
    status.classList.remove("playing");
    phase.innerHTML = "<b>Time is up.</b> Click <b>Check my answers</b> below.";
    timer.textContent = ""; bar.style.width = "100%";
    const cb = $("#checkBtn"); if (cb) cb.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  if (!window.speechSynthesis) {
    phase.innerHTML = "Your browser cannot read text aloud. Try Chrome, Edge or Safari.";
    startBtn.hidden = true;
  } else {
    startBtn.disabled = true; startBtn.textContent = "Loading voices…";
    getVoices().then(v => { voices = v; startBtn.disabled = false; startBtn.textContent = "Start"; });
  }
  startBtn.onclick = () => {
    startBtn.hidden = true;
    // a short silent utterance inside the click unlocks speech on some browsers
    try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } catch (e) {}
    run();
  };

  window.__cleanup = () => {
    stopped = true; window.__topicStopped = true; clear();
    try { speechSynthesis.cancel(); } catch (e) {}
    try { if (window.__topicAudio) window.__topicAudio.pause(); } catch (e) {}
    document.body.classList.remove("has-lpanel", "has-vpanel");
  };

  const els = () => $all(".q.topicq", body);
  return {
    score() { return { score: els().filter(e => e.classList.contains("correct")).length, max: els().length }; },
    check() {
      els().forEach(el => {
        const sel = $("select", el);
        const ok = sel.value === ex.clips[+el.dataset.i].answer;
        el.classList.add(ok ? "correct" : "wrong");
        sel.disabled = true;
      });
    },
    reveal() {
      els().forEach(el => {
        const c = ex.clips[+el.dataset.i];
        $(".fb", el).innerHTML = `${el.classList.contains("wrong") ? `Correct answer: <b>${c.answer} ${esc(ex.topics[c.answer])}</b><br>` : ""}<details><summary>Show what the speaker said</summary><p>${esc(c.text)}</p></details>`;
      });
    }
  };
}
