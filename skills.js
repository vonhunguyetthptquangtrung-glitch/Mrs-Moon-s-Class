/* Speaking (model talks + pronunciation) and Writing (guided paragraph with checklist feedback). */
(function () {
  var Hub = window.Hub;
  var h = React.createElement;
  var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;
  var DKEY = "global-english-hub-v1-draft-u1-writing";

  /* ---------- Speaking ---------- */
  function SpeakingPanel(props) {
    var S = props.data;
    var st = useState("talk"), tab = st[0], setTab = st[1];
    var sm = useState({}), marks = sm[0], setMarks = sm[1];
    var sd = useState({}), doneP = sd[0], setDoneP = sd[1];
    var sh = useState({}), showM = sh[0], setShowM = sh[1];
    var sk = useState(Hub.mic), mic = sk[0], setMic = sk[1];
    var sr = useState(null), rec = sr[0], setRec = sr[1];
    var sl = useState(""), live = sl[0], setLive = sl[1];
    var sp = useState({}), pres = sp[0], setPres = sp[1];
    var sf = useState({}), selfR = sf[0], setSelfR = sf[1];
    var se = useState(""), err = se[0], setErr = se[1];
    var accRef = useRef(""), recRef = useRef(null);

    var totalMust = S.prompts.reduce(function (a, p) { return a + p.must.length; }, 0);
    var checkedCount = Object.keys(marks).reduce(function (a, pid) {
      return a + Object.keys(marks[pid]).filter(function (k) { return marks[pid][k]; }).length;
    }, 0);
    var doneCount = Object.keys(doneP).length;

    useEffect(function () {
      if (doneCount === S.prompts.length) {
        Hub.record("u1-speaking", Math.round(checkedCount / totalMust * 100), ["chatterbox"]);
      }
    }, [doneCount]);

    function finishRec(reason) {
      var pid = recRef.current;
      recRef.current = null;
      setRec(null);
      if (!pid) return;
      var said = accRef.current.trim();
      if (!said) {
        if (reason === "stopped" || reason === "viewer_stopped" || reason === "hidden" || !reason) {
          setErr("We did not hear any words. Speak closer to the microphone and try again. · Không nghe thấy từ nào. Hãy nói gần micro hơn.");
        } else {
          var m = Hub.errText(reason); setErr(m.en + " " + m.vi);
        }
        return;
      }
      var item = S.pron.find(function (p) { return p.id === pid; });
      setPres(function (o) { var n = Object.assign({}, o); n[pid] = Hub.compare(item.text, said); return n; });
    }

    useEffect(function () {
      var offs = [];
      offs.push(Hub.on("mic", function (s) { setMic(s); }));
      offs.push(Hub.on("partial", function (t) { setLive((accRef.current + " " + t).trim()); }));
      offs.push(Hub.on("final", function (t) { accRef.current = (accRef.current + t).replace(/^\s+/, ""); setLive(accRef.current); }));
      offs.push(Hub.on("dstate", function (e) { if (e && e.state === "idle") finishRec(e.reason); }));
      return function () { offs.forEach(function (f) { f(); }); };
    }, []);

    function startRec(pid) {
      setErr(""); accRef.current = ""; setLive("");
      recRef.current = pid; setRec(pid);
      var p;
      try { p = Hub.startDictation(); } catch (e) { p = Promise.reject(e); }
      p.catch(function (e) {
        recRef.current = null; setRec(null);
        if (e && e.code === "stopped") return;
        var m = Hub.errText(e && e.code); setErr(m.en + " " + m.vi);
      });
    }

    function toggleMark(pid, k) {
      setMarks(function (o) {
        var n = Object.assign({}, o); n[pid] = Object.assign({}, n[pid]); n[pid][k] = !n[pid][k]; return n;
      });
    }
    function markDone(pid) { setDoneP(function (o) { var n = Object.assign({}, o); n[pid] = true; return n; }); }
    function toggleModel(pid) { setShowM(function (o) { var n = Object.assign({}, o); n[pid] = !n[pid]; return n; }); }
    function setSelf(pid, v) { setSelfR(function (o) { var n = Object.assign({}, o); n[pid] = v; return n; }); }

    var tabs = h("div", { className: "tabs" },
      h("button", { type: "button", className: "tab", "aria-current": tab === "talk" ? "page" : undefined, onClick: function () { setTab("talk"); } }, "Speaking tasks · Bài nói"),
      h("button", { type: "button", className: "tab", "aria-current": tab === "pron" ? "page" : undefined, onClick: function () { setTab("pron"); } }, "Pronunciation · Phát âm"));

    function talkCard(p, i) {
      var on = !!showM[p.id];
      return h("div", { key: p.id, className: "card fade" },
        h("p", { className: "muted text-sm font-semibold" }, "Task " + (i + 1) + " · Bài " + (i + 1)),
        h("p", { className: "font-semibold mt-1" }, p.q),
        h("p", { className: "text-sm muted mt-3" }, "Include · Hãy nói về (tick when you have covered it):"),
        h("div", { className: "grid gap-2 mt-2" }, p.must.map(function (m, k) {
          var v = !!(marks[p.id] && marks[p.id][k]);
          return h("button", { key: k, type: "button", className: "chip", "aria-pressed": v, onClick: function () { toggleMark(p.id, k); } },
            (v ? "☑  " : "☐  ") + m);
        })),
        h("div", { className: "row mt-3" },
          h("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: function () { toggleModel(p.id); } },
            on ? "Hide model · Ẩn bài mẫu" : "Show model answer · Xem bài mẫu"),
          h("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: function () { Hub.speak([{ t: p.model, p: 1 }], 0.9, function () {}); } }, "Listen to model · Nghe mẫu"),
          h("button", { type: "button", className: "btn btn-sm", disabled: !!doneP[p.id], onClick: function () { markDone(p.id); } },
            doneP[p.id] ? "Practised ✓ · Đã luyện" : "Mark as practised · Đánh dấu đã luyện")),
        on ? h("div", { className: "card-soft fade mt-3" }, h("p", null, p.model)) : null);
    }

    function pronCard(p, i) {
      var r = pres[p.id];
      var me = rec === p.id;
      var tokens = p.text.split(/\s+/);
      var sentence = h("p", { className: "mt-3", style: { fontFamily: "Nunito, Inter, sans-serif", fontWeight: 800, fontSize: "20px", lineHeight: 1.5 } },
        tokens.map(function (w, k) {
          var st2 = {};
          if (r) st2 = { color: r.hit[k] ? "var(--ok)" : "var(--bad)", textDecoration: r.hit[k] ? "none" : "underline" };
          return h("span", { key: k, style: st2 }, w + " ");
        }));
      var pct = r ? r.pct : null;
      var band = pct === null ? null : (pct >= 90
        ? { cls: "ok", en: "Excellent! You said every word clearly.", vi: "Xuất sắc! Bạn nói rõ mọi từ." }
        : pct >= 60
          ? { cls: "ok", en: "Good. Practise the words marked in red.", vi: "Tốt. Hãy luyện các từ bị gạch đỏ." }
          : { cls: "bad", en: "Listen to the model, then try again more slowly.", vi: "Nghe mẫu rồi thử lại chậm hơn." });
      var control;
      if (mic === "ready") {
        control = me
          ? h("button", { type: "button", className: "btn pulse", onClick: function () { Hub.stopDictation(); } }, "■ Stop · Dừng")
          : h("button", { type: "button", className: "btn", disabled: rec !== null, onClick: function () { startRec(p.id); } }, "● Record · Ghi âm");
      } else if (mic === "none") {
        control = h("div", { className: "row" },
          h("button", { type: "button", className: "chip", style: { width: "auto" }, "aria-pressed": selfR[p.id] === "clear", onClick: function () { setSelf(p.id, "clear"); } }, "I said it clearly · Tôi nói rõ"),
          h("button", { type: "button", className: "chip", style: { width: "auto" }, "aria-pressed": selfR[p.id] === "practice", onClick: function () { setSelf(p.id, "practice"); } }, "I need more practice · Cần luyện thêm"));
      } else {
        control = h("button", { type: "button", className: "btn", disabled: true }, "Checking microphone… · Đang kiểm tra micro");
      }
      return h("div", { key: p.id, className: "card fade" },
        h("p", { className: "muted text-sm font-semibold" }, "Sentence " + (i + 1) + " · Câu " + (i + 1)),
        sentence,
        h("div", { className: "mt-2 text-sm" },
          h("p", null, "Tip: " + p.tip.en),
          h("p", { className: "vi" }, "Mẹo: " + p.tip.vi)),
        h("div", { className: "row mt-3" },
          h("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: function () { Hub.speak([{ t: p.text, p: 1 }], 0.8, function () {}); } }, "▶ Listen · Nghe"),
          control),
        me ? h("p", { className: "vi mt-2", role: "status" }, live || "Listening… speak now · Đang nghe… hãy nói") : null,
        band ? h("div", { className: "fb fade " + band.cls, role: "status" },
          h("p", { className: "font-bold" }, pct + "% of words matched"),
          h("p", null, band.en),
          h("p", { className: "vi" }, band.vi)) : null,
        mic === "none" && selfR[p.id] ? h("div", { className: "fb " + (selfR[p.id] === "clear" ? "ok" : "bad") },
          h("p", null, selfR[p.id] === "clear" ? "Great. Keep this sentence in your daily practice." : "Practise it three times a day, slowly, then at normal speed.")) : null);
    }

    var pronNote = mic === "ready"
      ? "Press Record and say the sentence. The recogniser checks the words, not your accent or stress. Use the tips to check those yourself. · Nhấn Ghi âm rồi đọc câu. Công cụ chỉ kiểm tra từ, không kiểm tra giọng."
      : mic === "none"
        ? "Voice recording is not available in this view. You can still listen to each sentence and self-check. · Không ghi âm được trong khung xem này. Bạn vẫn có thể nghe mẫu và tự đánh giá."
        : "Checking whether voice recording is available here… · Đang kiểm tra micro…";

    return h("div", { className: "stack" },
      tabs,
      tab === "talk"
        ? h("div", { className: "stack" },
            h("div", { className: "card-soft" },
              h(Hub.Bi, S.goal),
              h("p", { className: "text-sm mt-3 num" }, "Checklist: " + checkedCount + " of " + totalMust + " ideas ticked · Đã đánh dấu " + checkedCount + "/" + totalMust + " ý. Tasks practised: " + doneCount + " of " + S.prompts.length + ".")),
            S.prompts.map(talkCard))
        : h("div", { className: "stack" },
            h("div", { className: "card-soft" }, h("p", { className: "text-sm" }, pronNote)),
            err ? h("div", { className: "fb bad", role: "alert" }, err) : null,
            S.pron.map(pronCard)));
  }
  Hub.SpeakingPanel = SpeakingPanel;

  /* ---------- Writing ---------- */
  var FAM = ["mom", "mother", "dad", "father", "parents", "sister", "brother", "grandmother", "grandfather", "grandma", "grandpa", "aunt", "uncle", "cousin", "son", "daughter"];
  var ADJ = ["kind", "caring", "supportive", "generous", "responsible", "patient", "funny", "humorous", "loyal", "strict", "helpful", "hard-working", "close", "friendly"];
  function countWords(t) { return t.trim() ? t.trim().split(/\s+/).length : 0; }
  function hasWord(lower, w) { return new RegExp("\\b" + w + "\\b").test(lower); }

  var WRULES = [
    { id: "w1", en: "Length: 70 to 130 words", vi: "Độ dài: 70 đến 130 từ",
      test: function (lower, n) { return n >= 70 && n <= 130; },
      tip: function (lower, n) { return n < 70
        ? { en: "Too short. Add a sentence about a routine or a family value.", vi: "Quá ngắn. Thêm một câu về thói quen hoặc giá trị gia đình." }
        : { en: "Too long. Shorten some sentences.", vi: "Quá dài. Hãy rút gọn một số câu." }; } },
    { id: "w2", en: "Names at least two family members", vi: "Nhắc đến ít nhất hai người thân",
      test: function (lower) { return FAM.filter(function (m) { return hasWord(lower, m); }).length >= 2; },
      tip: function () { return { en: "Name two people, for example my mom, my sister or my grandmother.", vi: "Nhắc đến hai người, ví dụ my mom, my sister hoặc my grandmother." }; } },
    { id: "w3", en: "Uses at least two linking words", vi: "Dùng ít nhất hai từ nối",
      test: function (lower) { return (lower.match(/\b(and|but|because|so|also|however|then|when|while)\b/g) || []).length >= 2; },
      tip: function () { return { en: "Connect ideas with and, but, because, so or also.", vi: "Nối các ý bằng and, but, because, so hoặc also." }; } },
    { id: "w4", en: "Describes a routine with a frequency word", vi: "Mô tả thói quen với từ chỉ tần suất",
      test: function (lower) { return /\b(always|usually|often|sometimes|every|never|on weekends|on saturdays|on sundays)\b/.test(lower); },
      tip: function () { return { en: "Use always, usually, often, every or on weekends.", vi: "Dùng always, usually, often, every hoặc on weekends." }; } },
    { id: "w5", en: "Uses a family-value adjective", vi: "Dùng một tính từ về phẩm chất",
      test: function (lower) { return ADJ.some(function (a) { return hasWord(lower, a); }); },
      tip: function () { return { en: "Describe someone with caring, funny, patient or generous.", vi: "Mô tả ai đó bằng caring, funny, patient hoặc generous." }; } }
  ];

  function runChecks(text) {
    var lower = text.toLowerCase();
    var n = countWords(text);
    return WRULES.map(function (r) {
      var ok = r.test(lower, n);
      return { id: r.id, en: r.en, vi: r.vi, ok: ok, tip: ok ? null : r.tip(lower, n) };
    });
  }

  function WritingPanel(props) {
    var W = props.data;
    var sd = useState(function () { try { return localStorage.getItem(DKEY) || ""; } catch (e) { return ""; } }), text = sd[0], setText = sd[1];
    var sr = useState(null), results = sr[0], setResults = sr[1];
    var sm = useState(false), showModel = sm[0], setShowModel = sm[1];
    var sn = useState([]), news = sn[0], setNews = sn[1];
    var n = countWords(text);

    function onChange(v) {
      setText(v); setResults(null);
      try { localStorage.setItem(DKEY, v); } catch (e) {}
    }
    function submit() {
      var r = runChecks(text);
      setResults(r);
      var passed = r.filter(function (x) { return x.ok; }).length;
      setNews(Hub.record("u1-writing", Math.round(passed / WRULES.length * 100), []));
    }
    var passedNow = results ? results.filter(function (x) { return x.ok; }).length : 0;

    return h("div", { className: "stack" },
      h("div", { className: "card-soft" },
        h(Hub.Bi, W.task),
        h("div", { className: "stack mt-4" }, W.frame.map(function (f, i) {
          return h("div", { key: i, className: "card" },
            h("p", { className: "text-sm muted font-semibold" }, "Step " + (i + 1)),
            h("p", { className: "mt-1" }, f.en),
            h("p", { className: "vi" }, f.vi));
        }))),
      h("div", { className: "card" },
        h("label", { htmlFor: "writing-u1", className: "font-semibold" }, "Your paragraph · Đoạn văn của bạn"),
        h("textarea", { id: "writing-u1", className: "field mt-2", rows: 9, value: text, placeholder: "I live with my parents and my little sister...",
          onChange: function (e) { onChange(e.target.value); } }),
        h("div", { className: "row mt-3" },
          h("p", { className: "muted num text-sm" }, n + " words · " + n + " từ"),
          h("button", { type: "button", className: "btn btn-sm", disabled: n < 5, onClick: submit }, "Check my paragraph · Kiểm tra bài viết"),
          h("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: function () { setShowModel(!showModel); } },
            showModel ? "Hide model · Ẩn bài mẫu" : "Show model paragraph · Xem bài mẫu"))),
      news.length ? h("div", { className: "toast fade", role: "status" },
        "New achievement unlocked · Huy hiệu mới: " + news.map(function (id) {
          var a = Hub.ACH.find(function (x) { return x.id === id; }); return a ? a.en : id;
        }).join(", ")) : null,
      results ? h("div", { className: "card fade" },
        h("p", { className: "font-bold" }, "Checklist: " + passedNow + " of " + WRULES.length + " passed · " + passedNow + "/" + WRULES.length + " tiêu chí đạt"),
        h("p", { className: "text-sm muted mt-1" }, "This is automatic feedback on structure and vocabulary. It does not check every grammar point, so also read your paragraph aloud. · Đây là nhận xét tự động về cấu trúc và từ vựng, không kiểm tra hết ngữ pháp."),
        h("div", { className: "grid gap-3 mt-4" }, results.map(function (r) {
          return h("div", { key: r.id, className: "fb " + (r.ok ? "ok" : "bad"), role: "status" },
            h("p", { className: "font-semibold" }, (r.ok ? "✓  " : "✗  ") + r.en),
            h("p", { className: "vi" }, r.vi),
            !r.ok ? h("div", { className: "mt-2" }, h("p", null, r.tip.en), h("p", { className: "vi" }, r.tip.vi)) : null);
        }))) : null,
      showModel ? h("div", { className: "card-soft fade" }, h("p", null, W.model)) : null);
  }
  Hub.WritingPanel = WritingPanel;
})();
