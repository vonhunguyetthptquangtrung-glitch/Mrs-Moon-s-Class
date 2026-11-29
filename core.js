/* App shell: routing (plain hash names), pages, dashboard, and start-up. */
(function () {
  var Hub = window.Hub;
  var UNITS = window.HUB_UNITS;
  var h = React.createElement;
  var useState = React.useState, useEffect = React.useEffect;

  var META = {
    listening: { en: "Listening", vi: "Nghe", desc: { en: "Audio with speed control, then comprehension questions.", vi: "Âm thanh có chọn tốc độ, rồi câu hỏi hiểu bài." } },
    speaking: { en: "Speaking", vi: "Nói", desc: { en: "Model talks and pronunciation practice with the microphone.", vi: "Bài nói mẫu và luyện phát âm bằng micro." } },
    reading: { en: "Reading", vi: "Đọc", desc: { en: "A short text, true/false, questions and key words.", vi: "Một đoạn văn ngắn, đúng/sai, câu hỏi và từ khóa." } },
    writing: { en: "Writing", vi: "Viết", desc: { en: "A guided paragraph with a checklist and a model.", vi: "Đoạn văn có khung gợi ý, bảng kiểm tra và bài mẫu." } },
    grammar: { en: "Grammar", vi: "Ngữ pháp", desc: { en: "Clear rules and practice with instant answers.", vi: "Quy tắc rõ ràng và luyện tập có đáp án ngay." } }
  };

  var PATHS = {
    listening: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="2"/><rect x="17" y="14" width="4" height="6" rx="2"/>',
    speaking: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    reading: '<path d="M4 5a2 2 0 0 1 2-2h5v16H6a2 2 0 0 0-2 2z"/><path d="M20 5a2 2 0 0 0-2-2h-5v16h5a2 2 0 0 1 2 2z"/>',
    writing: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    grammar: '<path d="M4 6h16M4 12h10M4 18h7"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/>',
    units: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  function Icon(name, size) {
    return h("svg", { width: size || 24, height: size || 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
      strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true",
      dangerouslySetInnerHTML: { __html: PATHS[name] || "" } });
  }

  // Simple flat illustration: three students with books. Decorative only.
  var HERO_SVG = '<svg viewBox="0 0 420 300" role="img" aria-label="Three students reading and studying together" style="width:100%;height:auto">' +
    '<rect width="420" height="300" rx="24" fill="#eef5ff"/>' +
    '<rect x="40" y="30" width="230" height="110" rx="14" fill="#ffffff" stroke="#c9dcfb" stroke-width="3"/>' +
    '<text x="155" y="78" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="22" fill="#1f5fd1">Hello! Xin chào</text>' +
    '<text x="155" y="108" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" fill="#5a6b8c">How was your day?</text>' +
    '<rect x="78" y="216" width="64" height="72" rx="24" fill="#1f5fd1"/>' +
    '<circle cx="110" cy="190" r="26" fill="#f3c9a5"/>' +
    '<path d="M84 186 q26 -40 52 0 q-10 -12 -26 -12 q-16 0 -26 12z" fill="#1d1d33"/>' +
    '<circle cx="100" cy="192" r="2.5" fill="#1d1d33"/><circle cx="120" cy="192" r="2.5" fill="#1d1d33"/>' +
    '<rect x="186" y="210" width="66" height="78" rx="24" fill="#ffffff" stroke="#1f5fd1" stroke-width="3"/>' +
    '<circle cx="219" cy="180" r="28" fill="#e7b48c"/>' +
    '<path d="M191 174 q28 -44 56 0 q-12 -14 -28 -14 q-16 0 -28 14z" fill="#22223b"/>' +
    '<rect x="196" y="236" width="46" height="34" rx="5" fill="#4f8ef0"/>' +
    '<rect x="318" y="222" width="56" height="66" rx="22" fill="#9cc1f7"/>' +
    '<circle cx="346" cy="196" r="24" fill="#f3c9a5"/>' +
    '<path d="M322 190 q24 -36 48 0 q-10 -10 -24 -10 q-14 0 -24 10z" fill="#1d1d33"/>' +
    '<rect x="326" y="236" width="40" height="8" rx="3" fill="#ffffff"/>' +
    '</svg>';

  /* ---------- shell ---------- */
  function Header(props) {
    var cur = props.route.split("-")[0];
    var links = [["home", "Home · Trang chủ"], ["units", "Units · Bài học"], ["dashboard", "My progress · Tiến độ"]];
    return h("header", { className: "hdr" },
      h("a", { className: "brand", href: "#home" }, h("span", { className: "logo" }, "GEH"), h("span", null, "GLOBAL ENGLISH HUB")),
      h("nav", { className: "nav", "aria-label": "Main" }, links.map(function (l) {
        var active = cur === l[0] || (l[0] === "units" && /^unit/.test(props.route));
        return h("a", { key: l[0], href: "#" + l[0], "aria-current": active ? "page" : undefined }, l[1]);
      })));
  }

  /* ---------- pages ---------- */
  function Home() {
    var pct = Hub.unitPct(1);
    return h("div", { className: "stack fade" },
      h("section", { className: "hero" },
        h("div", { className: "stack" },
          h("span", { className: "tag" }, "Grade 10 · Global Success · A2+ to B1"),
          h("h1", { style: { fontSize: "clamp(28px,5vw,42px)", fontWeight: 900, fontFamily: "Nunito, sans-serif" } }, "Practise English on your own, every day"),
          h("p", { className: "muted" }, "Listening, Speaking, Reading, Writing and Grammar, with instant feedback in English and Vietnamese. · Luyện nghe, nói, đọc, viết và ngữ pháp, có nhận xét ngay bằng tiếng Anh và tiếng Việt."),
          h("div", { className: "row" },
            h("a", { className: "btn", href: "#unit1" }, "Start Unit 1 · Bắt đầu Bài 1"),
            h("a", { className: "btn btn-ghost", href: "#dashboard" }, "See my progress · Xem tiến độ"))),
        h("div", { style: { maxWidth: 420, width: "100%", justifySelf: "center" }, dangerouslySetInnerHTML: { __html: HERO_SVG } })),
      h("div", { className: "grid-3" }, Hub.SKILLS.map(function (sk) {
        return h("a", { key: sk, href: "#unit1-" + sk, className: "card", style: { textDecoration: "none", color: "inherit", display: "block" } },
          h("div", { className: "badge" }, Icon(sk)),
          h("h2", { className: "mt-3", style: { fontSize: 18 } }, META[sk].en + " · " + META[sk].vi),
          h("p", { className: "muted text-sm mt-1" }, META[sk].desc.en),
          h("p", { className: "vi text-sm" }, META[sk].desc.vi));
      })),
      h("div", { className: "card-soft" },
        h("p", { className: "font-bold num" }, "Unit 1 · Family Life progress · Tiến độ Bài 1: " + pct + "%"),
        h("div", { className: "bar mt-3" }, h("span", { style: { width: pct + "%" } }))));
  }

  function UnitsView() {
    return h("div", { className: "stack fade" },
      h("div", null, h("h1", { style: { fontSize: 28 } }, "Units · Các bài học"),
        h("p", { className: "muted mt-1" }, "Ten units follow the Grade 10 Global Success programme. Unit 1 is ready now. · Mười bài theo chương trình Global Success lớp 10. Bài 1 đã sẵn sàng.")),
      h("div", { className: "grid-3" }, UNITS.map(function (u) {
        var inner = [
          h("div", { key: "t", className: "row" }, h("span", { className: "tag" }, "Unit " + u.id), u.available ? null : h("span", { className: "tag tag-lock" }, "Coming soon · Sắp ra mắt")),
          h("h2", { key: "h", className: "mt-3", style: { fontSize: 19 } }, u.available ? u.title : "Unit " + u.id),
          h("p", { key: "v", className: "vi text-sm" }, u.vi)
        ];
        if (u.available) {
          var pct = Hub.unitPct(u.id);
          inner.push(h("p", { key: "b", className: "muted text-sm mt-2" }, u.blurb.en));
          inner.push(h("div", { key: "p", className: "bar mt-3" }, h("span", { style: { width: pct + "%" } })));
          inner.push(h("p", { key: "n", className: "text-sm num mt-1" }, pct + "% complete · hoàn thành"));
          return h("a", { key: u.id, href: "#unit" + u.id, className: "card", style: { textDecoration: "none", color: "inherit", display: "block" } }, inner);
        }
        return h("div", { key: u.id, className: "card", style: { opacity: 0.6 }, "aria-disabled": "true" }, inner);
      })));
  }

  function UnitOverview(props) {
    var u = props.unit;
    var p = Hub.load();
    var pct = Hub.unitPct(u.id);
    var next = Hub.SKILLS.find(function (sk) { var s = p.skills["u" + u.id + "-" + sk]; return !(s && s.done); });
    return h("div", { className: "stack fade" },
      h("section", { className: "hero" },
        h("div", { className: "stack" },
          h("span", { className: "tag" }, "Unit " + u.id),
          h("h1", { style: { fontSize: "clamp(28px,5vw,40px)", fontFamily: "Nunito, sans-serif", fontWeight: 900 } }, u.title),
          h("p", { className: "vi" }, u.vi),
          h("p", { className: "muted" }, u.blurb.en),
          h("p", { className: "vi" }, u.blurb.vi)),
        h("div", { className: "card" },
          h("p", { className: "font-bold num" }, "Unit progress · Tiến độ bài: " + pct + "%"),
          h("div", { className: "bar mt-3" }, h("span", { style: { width: pct + "%" } })),
          next ? h("a", { className: "btn mt-4", href: "#unit" + u.id + "-" + next }, "Continue with " + META[next].en + " · Tiếp tục " + META[next].vi) : h("p", { className: "tag tag-ok mt-4" }, "All skills done · Đã hoàn thành"))),
      h("div", { className: "grid-2" }, Hub.SKILLS.map(function (sk) {
        var s = p.skills["u" + u.id + "-" + sk];
        return h("a", { key: sk, href: "#unit" + u.id + "-" + sk, className: "card", style: { textDecoration: "none", color: "inherit", display: "block" } },
          h("div", { className: "row" },
            h("div", { className: "badge" + (s && s.done ? " on" : "") }, Icon(sk)),
            h("div", { style: { flex: 1, minWidth: 0 } },
              h("h2", { style: { fontSize: 18 } }, META[sk].en + " · " + META[sk].vi),
              h("p", { className: "muted text-sm" }, u.skills[sk].title))),
          h("div", { className: "row mt-3" }, s && s.done
            ? h("span", { className: "tag tag-ok" }, "Best " + s.best + "% · Tốt nhất")
            : h("span", { className: "tag" }, "Not started · Chưa làm")));
      })));
  }

  function ReadingPanel(props) {
    var R = props.data;
    return h("div", { className: "stack" },
      h("div", { className: "card" }, h(Hub.Bi, R.goal)),
      h("article", { className: "card-soft" }, R.passage.map(function (p, i) {
        return h("p", { key: i, className: "mt-3", style: { fontSize: 16, lineHeight: 1.75 } }, p);
      })),
      h(Hub.ExerciseSet, { skillKey: "u1-reading", items: R.items }));
  }

  function GrammarPanel(props) {
    var G = props.data;
    return h("div", { className: "stack" },
      h("div", { className: "card-soft" },
        h("h2", { style: { fontSize: 18 } }, "Key points · Điểm cần nhớ"),
        h("div", { className: "stack mt-3" }, G.notes.map(function (n, i) { return h("div", { key: i }, h(Hub.Bi, n)); }))),
      h(Hub.ExerciseSet, { skillKey: "u1-grammar", items: G.items }));
  }

  function SkillView(props) {
    var u = props.unit, sk = props.sk;
    var data = u.skills[sk];
    var p = Hub.load();
    var s = p.skills["u" + u.id + "-" + sk];
    var panel;
    if (sk === "listening") panel = h(Hub.ListeningPanel, { data: data });
    else if (sk === "speaking") panel = h(Hub.SpeakingPanel, { data: data });
    else if (sk === "reading") panel = h(ReadingPanel, { data: data });
    else if (sk === "writing") panel = h(Hub.WritingPanel, { data: data });
    else panel = h(GrammarPanel, { data: data });
    return h("div", { className: "stack fade" },
      h("a", { className: "tag", href: "#unit" + u.id, style: { width: "fit-content" } }, "← Unit " + u.id + " · " + u.title),
      h("div", { className: "row" },
        h("div", { className: "badge on" }, Icon(sk)),
        h("div", { style: { minWidth: 0 } },
          h("h1", { style: { fontSize: 26 } }, META[sk].en + " · " + META[sk].vi),
          h("p", { className: "muted" }, data.title))),
      h("nav", { className: "tabs", "aria-label": "Skills in this unit" }, Hub.SKILLS.map(function (k) {
        return h("a", { key: k, className: "tab", href: "#unit" + u.id + "-" + k, "aria-current": k === sk ? "page" : undefined },
          Icon(k, 18), META[k].en);
      })),
      h("p", { className: "text-sm muted num" }, s && s.done ? "Best score so far: " + s.best + "% · Điểm tốt nhất: " + s.best + "%" : "Not started yet · Chưa làm"),
      panel);
  }

  function Dashboard() {
    var ask = useState(false), asking = ask[0], setAsking = ask[1];
    var p = Hub.load();
    var doneSkills = Hub.SKILLS.filter(function (sk) { var s = p.skills["u1-" + sk]; return s && s.done; });
    var avg = doneSkills.length ? Math.round(doneSkills.reduce(function (a, sk) { return a + p.skills["u1-" + sk].best; }, 0) / doneSkills.length) : 0;
    var earned = Hub.ACH.filter(function (a) { return p.ach[a.id]; }).length;
    function stat(label, vi, value) {
      return h("div", { className: "card" },
        h("p", { className: "muted text-sm font-semibold" }, label),
        h("p", { className: "vi text-sm" }, vi),
        h("p", { className: "num mt-2", style: { fontSize: 30, fontWeight: 900, fontFamily: "Nunito, sans-serif", color: "var(--blue-d)" } }, value));
    }
    return h("div", { className: "stack fade" },
      h("div", null, h("h1", { style: { fontSize: 28 } }, "My progress · Tiến độ của tôi"),
        h("p", { className: "muted mt-1" }, "Your scores are saved in this browser. · Điểm của bạn được lưu trong trình duyệt này.")),
      h("div", { className: "grid-3" },
        stat("Skills done · Kỹ năng đã xong", "Unit 1, out of 5", doneSkills.length + " / 5"),
        stat("Average best score · Điểm trung bình", "Unit 1 skills done", avg + "%"),
        stat("Achievements · Huy hiệu", "Unlocked, out of 7", earned + " / " + Hub.ACH.length)),
      h("section", { className: "card" },
        h("h2", { style: { fontSize: 18 } }, "Unit 1 skills · Kỹ năng Bài 1"),
        h("div", { className: "stack mt-4" }, Hub.SKILLS.map(function (sk) {
          var s = p.skills["u1-" + sk];
          return h("div", { key: sk, className: "row", style: { justifyContent: "space-between" } },
            h("div", null, h("p", { className: "font-semibold" }, META[sk].en + " · " + META[sk].vi),
              h("p", { className: "muted text-sm num" }, s ? "Best " + s.best + "% · attempts " + s.attempts + " · lần làm " + s.attempts : "Not started · Chưa làm")),
            h("a", { className: "btn btn-ghost btn-sm", href: "#unit1-" + sk }, s && s.done ? "Practise again · Luyện lại" : "Start · Bắt đầu"));
        }))),
      h("section", { className: "card" },
        h("h2", { style: { fontSize: 18 } }, "Units · Các bài học"),
        h("div", { className: "stack mt-4" }, UNITS.map(function (u) {
          var pct = u.available ? Hub.unitPct(u.id) : 0;
          return h("div", { key: u.id },
            h("div", { className: "row", style: { justifyContent: "space-between" } },
              h("p", { className: "font-semibold" }, "Unit " + u.id + (u.available ? " · " + u.title : "")),
              u.available ? h("span", { className: "num text-sm muted" }, pct + "%") : h("span", { className: "tag tag-lock" }, "Coming soon · Sắp ra mắt")),
            u.available ? h("div", { className: "bar mt-2" }, h("span", { style: { width: pct + "%" } })) : null);
        }))),
      h("section", { className: "card" },
        h("h2", { style: { fontSize: 18 } }, "Achievements · Huy hiệu"),
        h("div", { className: "grid-2 mt-4" }, Hub.ACH.map(function (a) {
          var on = !!p.ach[a.id];
          return h("div", { key: a.id, className: "row", style: { opacity: on ? 1 : 0.6, flexWrap: "nowrap" } },
            h("div", { className: "badge" + (on ? " on" : "") }, Icon(on ? "star" : "lock", 22)),
            h("div", { style: { minWidth: 0 } },
              h("p", { className: "font-semibold" }, a.en + " · " + a.vi),
              h("p", { className: "text-sm muted" }, a.desc.en),
              h("p", { className: "text-sm vi" }, a.desc.vi)));
        }))),
      h("section", { className: "card-soft" },
        h("p", { className: "font-semibold" }, "Reset progress · Xóa tiến độ"),
        h("p", { className: "text-sm muted mt-1" }, "This clears every score and achievement in this browser. · Thao tác này xóa mọi điểm và huy hiệu trong trình duyệt này."),
        h("div", { className: "row mt-3" }, !asking
          ? h("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: function () { setAsking(true); } }, "Reset all progress · Xóa toàn bộ")
          : [
              h("button", { key: "y", type: "button", className: "btn btn-sm", onClick: function () { Hub.reset(); setAsking(false); } }, "Yes, reset · Có, xóa"),
              h("button", { key: "n", type: "button", className: "btn btn-ghost btn-sm", onClick: function () { setAsking(false); } }, "Cancel · Hủy")
            ])));
  }

  function NotFound() {
    return h("div", { className: "card stack" },
      h("h1", { style: { fontSize: 24 } }, "Page not found · Không tìm thấy trang"),
      h("p", { className: "muted" }, "This lesson is not open yet, or the link is wrong. · Bài học này chưa mở hoặc liên kết không đúng."),
      h("div", null, h("a", { className: "btn", href: "#home" }, "Back to home · Về trang chủ")));
  }

  /* ---------- router ---------- */
  function renderRoute(route) {
    if (route === "home") return h(Home);
    if (route === "units") return h(UnitsView);
    if (route === "dashboard") return h(Dashboard);
    var m = route.match(/^unit(\d+)(?:-(listening|speaking|reading|writing|grammar))?$/);
    if (m) {
      var u = UNITS.find(function (x) { return x.id === Number(m[1]); });
      if (!u || !u.available) return h(NotFound);
      if (!m[2]) return h(UnitOverview, { unit: u });
      return h(SkillView, { unit: u, sk: m[2] });
    }
    return h(NotFound);
  }

  function parseRoute() {
    return (window.location.hash || "").replace(/^#/, "") || "home";
  }

  function App() {
    var rs = useState(parseRoute()), route = rs[0], setRoute = rs[1];
    useEffect(function () {
      function onHash() { setRoute(parseRoute()); window.scrollTo(0, 0); }
      window.addEventListener("hashchange", onHash);
      return function () { window.removeEventListener("hashchange", onHash); };
    }, []);
    var ts = useState(0), setTick = ts[1];
    useEffect(function () { return Hub.on("progress", function () { setTick(function (t) { return t + 1; }); }); }, []);
    return h("div", { id: "app" },
      h(Header, { route: route }),
      h("main", { key: route, className: "mt-6 fade", id: "main" }, renderRoute(route)));
  }

  Hub.initMic();
  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();
