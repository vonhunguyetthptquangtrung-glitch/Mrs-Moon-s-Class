/* Shared core: progress store, events, microphone, speech, and the exercise engine. */
(function () {
  var h = React.createElement;
  var useState = React.useState, useEffect = React.useEffect;
  var KEY = "global-english-hub-v1";
  var Hub = window.Hub = {};

  Hub.ACH = [
    { id: "first", en: "First Step", vi: "Bước đầu tiên", desc: { en: "Finish your first practice set.", vi: "Hoàn thành bài luyện tập đầu tiên." } },
    { id: "listener", en: "Good Listener", vi: "Người nghe giỏi", desc: { en: "Score 80% or more in Listening.", vi: "Đạt từ 80% trở lên ở phần Nghe." } },
    { id: "chatterbox", en: "Chatterbox", vi: "Người hay nói", desc: { en: "Finish all three speaking tasks.", vi: "Hoàn thành cả ba bài nói." } },
    { id: "bookworm", en: "Bookworm", vi: "Mọt sách", desc: { en: "Score 80% or more in Reading.", vi: "Đạt từ 80% trở lên ở phần Đọc." } },
    { id: "writer", en: "Writer", vi: "Cây bút", desc: { en: "Pass at least 4 of 5 writing checks.", vi: "Đạt ít nhất 4/5 tiêu chí viết." } },
    { id: "grammar", en: "Grammar Guru", vi: "Bậc thầy ngữ pháp", desc: { en: "Score 80% or more in Grammar.", vi: "Đạt từ 80% trở lên ở phần Ngữ pháp." } },
    { id: "champion", en: "Unit Champion", vi: "Quán quân bài học", desc: { en: "Complete all five skills in one unit.", vi: "Hoàn thành cả năm kỹ năng trong một bài." } }
  ];
  Hub.SKILLS = ["listening", "speaking", "reading", "writing", "grammar"];

  /* ---------- progress (per viewer, browser storage) ---------- */
  Hub.load = function () {
    try {
      var raw = localStorage.getItem(KEY);
      var p = raw ? JSON.parse(raw) : null;
      return p && p.skills ? p : { skills: {}, ach: {} };
    } catch (e) { return { skills: {}, ach: {} }; }
  };
  Hub.save = function (p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} };
  Hub.reset = function () { Hub.save({ skills: {}, ach: {} }); Hub.emit("progress"); };

  // key looks like "u1-listening". extra = achievement ids to grant too.
  Hub.record = function (key, pct, extra) {
    var p = Hub.load();
    var s = p.skills[key] || { best: 0, attempts: 0, done: false };
    s.best = Math.max(s.best || 0, pct);
    s.last = pct;
    s.attempts = (s.attempts || 0) + 1;
    s.done = true;
    p.skills[key] = s;
    var earned = [];
    function grant(id) { if (!p.ach[id]) { p.ach[id] = true; earned.push(id); } }
    grant("first");
    if (key.indexOf("listening") > -1 && pct >= 80) grant("listener");
    if (key.indexOf("reading") > -1 && pct >= 80) grant("bookworm");
    if (key.indexOf("grammar") > -1 && pct >= 80) grant("grammar");
    if (key.indexOf("writing") > -1 && pct >= 80) grant("writer");
    (extra || []).forEach(grant);
    var unit = key.split("-")[0];
    var all = Hub.SKILLS.every(function (sk) { return p.skills[unit + "-" + sk] && p.skills[unit + "-" + sk].done; });
    if (all) grant("champion");
    Hub.save(p);
    Hub.emit("progress");
    return earned;
  };

  Hub.unitPct = function (unitId) {
    var p = Hub.load();
    var sum = Hub.SKILLS.reduce(function (a, sk) {
      var s = p.skills["u" + unitId + "-" + sk];
      return a + (s ? s.best : 0);
    }, 0);
    return Math.round(sum / Hub.SKILLS.length);
  };

  /* ---------- tiny event bus ---------- */
  var ls = {};
  Hub.on = function (n, f) {
    (ls[n] = ls[n] || []).push(f);
    return function () { ls[n] = (ls[n] || []).filter(function (x) { return x !== f; }); };
  };
  Hub.emit = function (n, d) { (ls[n] || []).slice().forEach(function (f) { f(d); }); };

  /* ---------- text helpers ---------- */
  Hub.norm = function (s) {
    return String(s || "").toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ").trim().replace(/[.!?]+$/, "");
  };
  Hub.words = function (s) {
    return String(s || "").toLowerCase().replace(/[’]/g, "'").match(/[a-z']+/g) || [];
  };
  // Word-by-word comparison, in order. Returns which target words were heard.
  Hub.compare = function (target, said) {
    var t = Hub.words(target), s = Hub.words(said), j = 0;
    var hit = t.map(function (w) {
      var k = s.indexOf(w, j);
      if (k >= 0) { j = k + 1; return true; }
      return false;
    });
    var n = hit.filter(Boolean).length;
    return { hit: hit, pct: t.length ? Math.round(n / t.length * 100) : 0, said: said };
  };

  Hub.errText = function (code) {
    var map = {
      not_granted: { en: "Microphone access was not allowed. You can type or self-check instead.", vi: "Chưa được cấp quyền micro. Bạn có thể tự đánh giá." },
      dismissed: { en: "The permission question was closed. Press the mic button to try again.", vi: "Hãy nhấn nút micro để thử lại." },
      unavailable: { en: "Voice input is not available in this browser or view.", vi: "Trình duyệt hoặc khung xem này không hỗ trợ nhập bằng giọng nói." },
      rate_limited: { en: "Too many requests right now. Please wait a moment and try again.", vi: "Đang có quá nhiều yêu cầu. Hãy đợi một chút rồi thử lại." },
      upstream_error: { en: "The microphone or speech service failed. Please try again.", vi: "Micro hoặc dịch vụ nhận giọng nói gặp lỗi. Hãy thử lại." }
    };
    return map[code] || { en: "Recording stopped. Please try again.", vi: "Đã dừng ghi âm. Hãy thử lại." };
  };

  /* ---------- microphone (dictation capability, optional) ---------- */
  Hub.dict = null;
  Hub.mic = "checking";
  Hub.initMic = function () {
    function done(state, d) { Hub.mic = state; Hub.dict = d || null; Hub.emit("mic", state); }
    try {
      if (!window.claude || typeof window.claude.use !== "function") return done("none");
      Promise.resolve(window.claude.use("dictation")).then(function (d) {
        if (!d) return done("none");
        d.onPartial(function (e) { Hub.emit("partial", (e && e.text) || ""); });
        d.onFinal(function (e) { Hub.emit("final", (e && e.text) || ""); });
        d.onState(function (e) { Hub.emit("dstate", e); });
        done("ready", d);
      }).catch(function () { done("none"); });
    } catch (err) { done("none"); }
  };
  // Must be called straight from a click: the platform requires it.
  Hub.startDictation = function () {
    if (!Hub.dict) return Promise.reject({ code: "unavailable" });
    return Hub.dict.start({ language: "en" });
  };
  Hub.stopDictation = function () { if (Hub.dict) Hub.dict.stop().catch(function () {}); };

  /* ---------- speech synthesis (listening audio) ---------- */
  Hub.speak = function (items, rate, onDone) {
    if (!("speechSynthesis" in window)) return false;
    speechSynthesis.cancel();
    var voices = speechSynthesis.getVoices() || [];
    var en = voices.filter(function (v) { return /^en/i.test(v.lang); });
    var pick = en.find(function (v) { return /en[-_]GB/i.test(v.lang); }) || en[0] || null;
    items.forEach(function (it, i) {
      var u = new SpeechSynthesisUtterance(it.t);
      u.lang = "en-GB";
      u.rate = rate;
      u.pitch = it.p || 1;
      if (pick) u.voice = pick;
      if (i === items.length - 1) { u.onend = function () { onDone && onDone(); }; }
      u.onerror = function () { onDone && onDone(); };
      speechSynthesis.speak(u);
    });
    return true;
  };
  Hub.stopSpeech = function () { if ("speechSynthesis" in window) speechSynthesis.cancel(); };

  /* ---------- small view helpers ---------- */
  Hub.Bi = function (p) {
    return h("div", { className: "space-y-1" },
      h("p", null, p.en),
      p.vi ? h("p", { className: "vi" }, p.vi) : null);
  };

  function judge(it, v) {
    if (it.type === "gap" || it.type === "transform") {
      var g = Hub.norm(v);
      return it.answer.some(function (a) { return Hub.norm(a) === g; });
    }
    return v === it.answer;
  }
  function shownAnswer(it) {
    return Array.isArray(it.answer) ? it.answer[0] : it.answer;
  }

  /* ---------- the exercise engine: immediate feedback on every item ---------- */
  function ExerciseSet(props) {
    var items = props.items, skillKey = props.skillKey, total = items.length;
    var sv = useState({}), vals = sv[0], setVals = sv[1];
    var sr = useState({}), res = sr[0], setRes = sr[1];
    var sn = useState([]), news = sn[0], setNews = sn[1];

    var keys = Object.keys(res);
    var answered = keys.length;
    var correct = keys.filter(function (k) { return res[k].ok; }).length;
    var pct = total ? Math.round(correct / total * 100) : 0;
    var done = total > 0 && answered === total;

    useEffect(function () {
      if (done) {
        var earned = Hub.record(skillKey, pct);
        if (earned.length) setNews(earned);
      }
    }, [done, correct]);

    function setVal(id, v) { setVals(function (o) { var n = Object.assign({}, o); n[id] = v; return n; }); }
    function check(it) {
      var v = vals[it.id];
      if (v === undefined || String(v).trim() === "") return;
      var ok = judge(it, v);
      setRes(function (o) { var n = Object.assign({}, o); n[it.id] = { ok: ok, given: v }; return n; });
    }
    function retry(it) {
      setRes(function (o) { var n = Object.assign({}, o); delete n[it.id]; return n; });
      setVals(function (o) { var n = Object.assign({}, o); delete n[it.id]; return n; });
    }
    function resetAll() { setRes({}); setVals({}); setNews([]); }

    function renderItem(it, i) {
      var r = res[it.id];
      var body;
      if (it.type === "mcq" || it.type === "tf") {
        body = h("div", { className: "grid gap-2 mt-3" }, it.options.map(function (o) {
          var cls = "chip";
          if (r) { if (o === it.answer) cls += " ok"; else if (r.given === o) cls += " bad"; }
          return h("button", {
            key: o, type: "button", className: cls, disabled: !!r,
            "aria-pressed": vals[it.id] === o,
            onClick: function () { setVal(it.id, o); }
          }, o);
        }));
      } else {
        body = h("input", {
          id: "in-" + it.id, type: "text", className: "field mt-3" + (r ? (r.ok ? " ok" : " bad") : ""),
          value: vals[it.id] || "", disabled: !!r, placeholder: "Type your answer · Gõ đáp án",
          "aria-label": it.prompt, autoComplete: "off", spellCheck: false,
          onChange: function (e) { setVal(it.id, e.target.value); },
          onKeyDown: function (e) { if (e.key === "Enter") check(it); }
        });
      }
      var empty = vals[it.id] === undefined || String(vals[it.id]).trim() === "";
      var actions = h("div", { className: "row mt-3" },
        !r ? h("button", { type: "button", className: "btn btn-sm", disabled: empty, onClick: function () { check(it); } }, "Check answer · Kiểm tra")
           : h("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: function () { retry(it); } }, "Try again · Thử lại"));
      var fb = r ? h("div", { className: "fb fade " + (r.ok ? "ok" : "bad"), role: "status" },
        h("p", { className: "font-bold" }, r.ok ? "Correct! ✓  ·  Chính xác!" : "Not quite.  ·  Chưa đúng."),
        !r.ok ? h("p", null, h("span", null, "Correct answer / Đáp án đúng: "), h("strong", null, shownAnswer(it))) : null,
        h("p", { className: "mt-2" }, it.exp.en),
        h("p", { className: "vi" }, it.exp.vi)) : null;
      return h("div", { key: it.id, className: "card fade" },
        h("p", { className: "muted text-sm font-semibold" }, "Question " + (i + 1) + " of " + total),
        h("p", { className: "font-semibold mt-1" }, it.prompt),
        body, actions, fb);
    }

    var topBar = h("div", { className: "card-soft" },
      h("div", { className: "row" },
        h("p", { className: "font-bold num" }, "Score: " + correct + " / " + total),
        h("p", { className: "muted num" }, "· " + answered + " of " + total + " answered")),
      h("div", { className: "bar mt-3" }, h("span", { style: { width: (answered / total * 100) + "%" } })),
      h("div", { className: "row mt-3" },
        h("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: resetAll }, "Reset set · Làm lại từ đầu")));

    var achToast = news.length ? h("div", { className: "toast fade", role: "status" },
      "New achievement unlocked · Huy hiệu mới: " + news.map(function (id) {
        var a = Hub.ACH.find(function (x) { return x.id === id; });
        return a ? a.en + " (" + a.vi + ")" : id;
      }).join(", ")) : null;

    var summary = done ? h("div", { className: "card-soft fade" },
      h("p", { className: "font-bold" }, "You scored " + correct + " out of " + total + " (" + pct + "%)."),
      h("p", { className: "vi" }, "Bạn đạt " + correct + "/" + total + " câu đúng."),
      h("p", { className: "mt-2" }, pct >= 80 ? "Excellent! Move on to the next skill." : "Good effort. Retry the questions you missed and read each explanation."),
      h("p", { className: "vi" }, pct >= 80 ? "Xuất sắc! Hãy chuyển sang kỹ năng tiếp theo." : "Cố gắng tốt. Hãy làm lại câu sai và đọc kỹ giải thích.")) : null;

    return h("div", { className: "stack" },
      topBar, achToast,
      items.map(renderItem),
      summary);
  }
  Hub.ExerciseSet = ExerciseSet;

  /* ---------- Listening: audio, speed control, transcript, then questions ---------- */
  function ListeningPanel(props) {
    var L = props.data;
    var sr = useState(0.8), rate = sr[0], setRate = sr[1];
    var sp = useState(false), playing = sp[0], setPlaying = sp[1];
    var st = useState(false), showT = st[0], setShowT = st[1];
    var sa = useState(!("speechSynthesis" in window)), noAudio = sa[0], setNoAudio = sa[1];

    useEffect(function () { return function () { Hub.stopSpeech(); }; }, []);

    function toggle() {
      if (playing) { Hub.stopSpeech(); setPlaying(false); return; }
      var items = L.lines.map(function (l) { return { t: l[1], p: l[0] === "Linh" ? 1.15 : 0.95 }; });
      var ok = Hub.speak(items, rate, function () { setPlaying(false); });
      if (!ok) { setNoAudio(true); return; }
      setPlaying(true);
    }

    var speeds = [{ v: 0.6, en: "Slow 0.6×", vi: "Chậm" }, { v: 0.8, en: "Medium 0.8×", vi: "Vừa" }, { v: 1, en: "Normal 1×", vi: "Bình thường" }];

    return h("div", { className: "stack" },
      h("div", { className: "card" },
        h(Hub.Bi, L.goal),
        h("div", { className: "row mt-4" },
          h("button", { type: "button", className: "btn", onClick: toggle }, playing ? "■ Stop · Dừng" : "▶ Play · Phát"),
          h("button", { type: "button", className: "btn btn-ghost", onClick: function () { setShowT(!showT); } },
            showT ? "Hide transcript · Ẩn bài" : "Show transcript · Xem bài")),
        h("div", { className: "mt-4" },
          h("p", { className: "text-sm font-semibold muted" }, "Speed · Tốc độ (applies on next Play)"),
          h("div", { className: "row mt-2", role: "group", "aria-label": "Playback speed" }, speeds.map(function (s) {
            return h("button", { key: s.v, type: "button", className: "tab", "aria-pressed": rate === s.v,
              "aria-current": rate === s.v ? "true" : undefined, onClick: function () { setRate(s.v); } }, s.en + " · " + s.vi);
          })))),
      noAudio ? h("div", { className: "fb bad", role: "status" },
        "Audio is not available in this browser. Read the transcript instead. · Trình duyệt này chưa hỗ trợ âm thanh. Hãy đọc bài nghe.") : null,
      showT ? h("div", { className: "card-soft fade" },
        L.lines.map(function (l, i) {
          return h("p", { key: i, className: "mt-2" }, h("strong", null, l[0] + ": "), l[1]);
        })) : null,
      h(ExerciseSet, { skillKey: "u1-listening", items: L.items }));
  }
  Hub.ListeningPanel = ListeningPanel;
})();
