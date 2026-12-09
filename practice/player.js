/* Lesson player. Content comes from events/<id>.js; this file only knows the step types:
   learn, mc, match, order, flip, tap, lightning, and quiz (always the last step). */
(function () {
  var P = window.Practice;
  var app = document.getElementById("app");
  var ev = P.events[new URLSearchParams(location.search).get("e")];
  var timers = [];

  if (!ev) {
    app.innerHTML = '<main class="gut"><div class="wrap"><h1>Lesson not found</h1>' +
      '<p class="say"><a href="index.html">Back to the Practice Hub</a></p></div></main>';
    return;
  }
  document.documentElement.style.setProperty("--ev", ev.color);
  document.title = ev.name + " practice · Dillard Drive Science Olympiad";

  var cur = { lesson: -1, step: 0, done: {} };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>"); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function pic(key) {
    if (!key) return "";
    if (ev.pics && ev.pics[key]) return '<div class="pic">' + ev.pics[key] + "</div>";
    return '<div class="pic emo" aria-hidden="true">' + esc(key) + "</div>";
  }
  function starsHTML(n) {
    var s = '<span class="stars" aria-label="' + n + ' of 3 stars">';
    for (var i = 0; i < 3; i++) s += '<i class="' + (i < n ? "on" : "") + '">★</i>';
    return s + "</span>";
  }
  function shake(el) { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
  function say(lines) {
    return [].concat(lines || []).map(function (t) { return '<p class="say">' + fmt(t) + "</p>"; }).join("");
  }
  function codeChip() {
    var c = P.code();
    return '<span class="code">' + (c ? "Code " + c : "No code") + "</span>";
  }

  /* ---------- event home: the lesson list ---------- */
  function home() {
    clearTimers();
    cur.lesson = -1;
    var list = ev.lessons.map(function (l, i) {
      var r = P.result(ev.id, i + 1);
      var stat = r ? starsHTML(P.stars(r.best, r.total)) + "<br>Best " + r.best + "/" + r.total : "Start";
      return '<button class="lcard' + (r ? " done" : "") + '" data-l="' + i + '"><span class="num">' + (i + 1) + "</span>" +
        '<span class="txt"><b>' + esc(l.title) + "</b><span>" + esc(l.blurb) + '</span></span><span class="stat">' + stat + "</span></button>";
    }).join("");
    var hint = P.code() ? "" :
      '<div class="note">No practice code on this device yet, so your stars save here only. <a href="index.html">Add your code on the Practice Hub</a> to send your scores to Coach Kate.</div>';
    app.innerHTML = '<header class="top gut"><a href="index.html">← Hub</a><div class="where"><b>' + esc(ev.icon + " " + ev.name) +
      "</b><span>Holiday practice</span></div>" + codeChip() + "</header>" +
      '<main class="gut"><div class="wrap"><h1>' + esc(ev.name) + '</h1><p class="say">' + fmt(ev.intro) + "</p>" +
      '<div class="lessons">' + list + "</div>" + hint + "</div></main>";
    $$(".lcard").forEach(function (b) { b.onclick = function () { open(+b.dataset.l, 0); }; });
    window.scrollTo(0, 0);
  }

  /* ---------- a lesson ---------- */
  function open(l, step) { cur.lesson = l; cur.step = step; cur.done = {}; render(); }

  function render() {
    clearTimers();
    var L = ev.lessons[cur.lesson], s = L.steps[cur.step];
    var dots = L.steps.map(function (_, i) {
      return '<i class="' + (i === cur.step ? "on" : i < cur.step ? "past" : "") + '"></i>';
    }).join("");
    var isQuiz = s.type === "quiz";
    app.innerHTML = '<header class="top gut"><button class="home" id="lessonsBtn">☰ Lessons</button><div class="where"><b>Lesson ' +
      (cur.lesson + 1) + ": " + esc(L.title) + "</b><span>" + esc(ev.name) + "</span></div>" + codeChip() + "</header>" +
      '<main class="gut"><div class="wrap" id="stage"></div></main>' +
      '<nav class="nav gut"><button class="back" id="back">‹ Back</button><div class="dots" aria-hidden="true">' + dots + "</div>" +
      (isQuiz ? "" : '<button class="next" id="next">Next ›</button>') + "</nav>";
    $("#lessonsBtn").onclick = home;
    $("#back").onclick = function () { if (cur.step > 0) { cur.step--; render(); } else home(); };
    if (!isQuiz) $("#next").onclick = function () { cur.step++; render(); };
    var stage = $("#stage");
    STEPS[s.type](s, stage, function () {
      cur.done[cur.step] = true;
      var n = $("#next"); if (n) n.classList.add("pulse");
    });
    window.scrollTo(0, 0);
  }

  function head(s, kicker) {
    return (kicker || s.kicker ? '<div class="kicker">' + esc(kicker || s.kicker) + "</div>" : "") +
      "<h1>" + esc(s.title) + "</h1>" + say(s.say);
  }
  function fbSet(el, kind, text) { el.className = "fb " + kind; el.innerHTML = fmt(text); }

  var STEPS = {
    learn: function (s, stage) {
      var right = pic(s.pic);
      stage.innerHTML = '<div class="learn' + (right ? "" : " one") + '"><div class="col">' + head(s) +
        (s.fact ? '<div class="fact">' + fmt(s.fact) + "</div>" : "") + "</div>" +
        (right ? '<div class="col">' + right + "</div>" : "") + "</div>";
    },

    // One question; keep trying until it's right. Not scored.
    mc: function (s, stage, done) {
      stage.innerHTML = head(s, s.kicker || "Try it") + pic(s.pic) + '<h2>' + fmt(s.q) + "</h2>" +
        '<div class="opts' + (s.cols ? " cols" : "") + '">' + s.opts.map(function (o, i) {
          return '<button class="opt" data-i="' + i + '">' + fmt(o) + "</button>";
        }).join("") + '</div><div class="fb" id="fb"></div>';
      var fb = $("#fb", stage);
      $$(".opt", stage).forEach(function (b) {
        b.onclick = function () {
          if (+b.dataset.i === s.ans) {
            b.classList.add("right");
            $$(".opt", stage).forEach(function (x) { x.disabled = true; });
            fbSet(fb, "good", "Yes! " + (s.why || ""));
            done();
          } else {
            b.classList.add("wrong"); b.disabled = true; shake(b);
            fbSet(fb, "try", "Not quite. " + (s.hint || "Try again!"));
          }
        };
      });
    },

    // Clue game: read a clue, tap where it belongs. Items come in a random order.
    match: function (s, stage, done) {
      var items = shuffle(s.items), i = 0;
      stage.innerHTML = head(s, s.kicker || "Game") +
        '<div class="row"><span class="count" id="count"></span></div><div class="meter"><i id="meter"></i></div>' +
        '<div class="clue" id="clue"></div><div class="opts chooser">' + s.choices.map(function (c, k) {
          return '<button class="opt" data-k="' + k + '">' + (c.e ? '<span class="e" aria-hidden="true">' + c.e + "</span>" : "") + esc(c.t) + "</button>";
        }).join("") + '</div><div class="fb" id="fb"></div>';
      var fb = $("#fb", stage), btns = $$(".opt", stage), busy = false;
      function show() {
        $("#count", stage).textContent = "Clue " + (i + 1) + " of " + items.length;
        $("#meter", stage).style.width = (i / items.length * 100) + "%";
        $("#clue", stage).textContent = items[i].t;
        btns.forEach(function (b) { b.className = "opt"; b.disabled = false; });
      }
      btns.forEach(function (b) {
        b.onclick = function () {
          if (busy) return;
          if (+b.dataset.k === items[i].a) {
            busy = true; b.classList.add("right");
            fbSet(fb, "good", "Yes! " + (items[i].why || ""));
            later(function () {
              busy = false; i++;
              if (i < items.length) { fb.innerHTML = ""; fb.className = "fb"; show(); return; }
              $("#meter", stage).style.width = "100%";
              $("#count", stage).textContent = "All " + items.length + " clues done!";
              $("#clue", stage).textContent = s.end || "You sorted every clue!";
              btns.forEach(function (x) { x.disabled = true; x.className = "opt"; });
              fb.innerHTML = ""; fb.className = "fb";
              done();
            }, items[i].why ? 1600 : 900);
          } else {
            b.classList.add("wrong"); b.disabled = true; shake(b);
            fbSet(fb, "try", items[i].hint || "Not that one. Read the clue again.");
          }
        };
      });
      show();
    },

    // Tap the cards in the right order.
    order: function (s, stage, done) {
      var next = 0;
      stage.innerHTML = head(s, s.kicker || "Put it in order") +
        '<div class="slots">' + s.items.map(function (_, k) { return '<div class="slot" data-s="' + k + '"><b>' + (k + 1) + "</b><span></span></div>"; }).join("") + "</div>" +
        '<div class="opts">' + shuffle(s.items.map(function (t, k) { return { t: t, k: k }; })).map(function (o) {
          return '<button class="opt" data-k="' + o.k + '">' + fmt(o.t) + "</button>";
        }).join("") + '</div><div class="fb" id="fb"></div>';
      var fb = $("#fb", stage);
      $$(".opt", stage).forEach(function (b) {
        b.onclick = function () {
          if (+b.dataset.k === next) {
            var slot = $('[data-s="' + next + '"]', stage);
            slot.classList.add("full"); $("span", slot).innerHTML = b.innerHTML;
            b.remove(); next++;
            if (next === s.items.length) { fbSet(fb, "good", s.end || "That's the right order!"); done(); }
            else { fb.innerHTML = ""; fb.className = "fb"; }
          } else {
            shake(b); fbSet(fb, "try", s.hint || "That one isn't next. Try another.");
          }
        };
      });
    },

    // Flashcards: tap to flip. Done once every card has been flipped.
    flip: function (s, stage, done) {
      var seen = {};
      stage.innerHTML = head(s, s.kicker || "Flashcards") + '<div class="flips">' + s.cards.map(function (c, k) {
        return '<button class="flip" data-k="' + k + '" aria-label="' + esc(c.front) + ', tap to flip"><span class="in">' +
          '<span class="f">' + (c.e ? '<span class="e" aria-hidden="true">' + c.e + "</span>" : "") + esc(c.front) + "<small>Tap to flip</small></span>" +
          '<span class="b">' + fmt(c.back) + "</span></span></button>";
      }).join("") + "</div>";
      $$(".flip", stage).forEach(function (b) {
        b.onclick = function () {
          b.classList.toggle("on"); seen[b.dataset.k] = 1;
          if (Object.keys(seen).length === s.cards.length) done();
        };
      });
    },

    // Tap the right part of a picture. Parts carry data-hit; labels carry data-label.
    tap: function (s, stage, done) {
      var i = 0;
      stage.innerHTML = head(s, s.kicker || "Tap the picture") + '<div class="ask" id="ask"></div>' +
        '<div class="tapwrap">' + ev.pics[s.pic] + '</div><div class="fb" id="fb"></div>';
      var fb = $("#fb", stage), ask = $("#ask", stage);
      $$("[data-label]", stage).forEach(function (l) { l.style.visibility = "hidden"; });
      function show() { ask.textContent = s.asks[i].q; }
      $$("[data-hit]", stage).forEach(function (el) {
        el.addEventListener("click", function () {
          if (i >= s.asks.length) return;
          var a = s.asks[i];
          if (el.getAttribute("data-hit") === a.hit) {
            $$('[data-hit="' + a.hit + '"]', stage).forEach(function (x) { x.classList.add("found"); });
            $$('[data-label="' + a.hit + '"]', stage).forEach(function (x) { x.style.visibility = "visible"; });
            fbSet(fb, "good", "Yes! " + (a.ok || ""));
            i++;
            if (i < s.asks.length) show();
            else { ask.textContent = s.end || "You found them all!"; done(); }
          } else {
            fbSet(fb, "try", a.hint || "Not there. Try again!");
          }
        });
      });
      show();
    },

    // Flash-to-boom game: watch the flash, count to the boom, divide by 5.
    lightning: function (s, stage, done) {
      var r = 0;
      stage.innerHTML = head(s, s.kicker || "Game") + '<div class="sky" id="sky"></div><div id="answer"></div><div class="fb" id="fb"></div>';
      var sky = $("#sky", stage), answer = $("#answer", stage), fb = $("#fb", stage);
      function ready() {
        answer.innerHTML = ""; fb.innerHTML = ""; fb.className = "fb";
        sky.innerHTML = '<div><div class="big" aria-hidden="true">⛈️</div><small>Storm ' + (r + 1) + " of " + s.rounds.length +
          '</small><p><button class="btn pri" id="watch">Watch for lightning</button></p></div>';
        $("#watch", stage).onclick = go;
      }
      function go() {
        var n = s.rounds[r], t = 0;
        sky.classList.remove("flash"); void sky.offsetWidth; sky.classList.add("flash");
        sky.innerHTML = '<div><div class="big" id="tick">⚡</div><small>Count the seconds out loud!</small></div>';
        (function tick() {
          later(function () {
            t++;
            if (t < n) { $("#tick", stage).textContent = t; tick(); return; }
            sky.innerHTML = '<div><div class="big boom">BOOM!</div><small>' + n + " seconds from flash to boom</small></div>";
            answer.innerHTML = '<h2>How many miles away is the storm?</h2><div class="numrow"><input class="num" id="miles" inputmode="numeric" aria-label="Miles away">' +
              '<span class="unit">miles</span><button class="btn pri" id="check">Check</button></div>';
            var input = $("#miles", stage);
            input.focus();
            function check() {
              var v = Number(input.value);
              if (input.value.trim() !== "" && v === n / 5) {
                fbSet(fb, "good", "Yes! " + n + " ÷ 5 = " + (n / 5) + (n / 5 === 1 ? " mile" : " miles") + ". " + (s.say5 || "Close enough to be dangerous. Go indoors!"));
                answer.innerHTML = r + 1 < s.rounds.length ? '<button class="btn pri" id="again">Next storm</button>' : "";
                r++;
                if (r < s.rounds.length) $("#again", stage).onclick = ready;
                else done();
              } else {
                shake(input); fbSet(fb, "try", "Divide the seconds by 5. What is " + n + " ÷ 5?");
              }
            }
            $("#check", stage).onclick = check;
            input.onkeydown = function (e) { if (e.key === "Enter") check(); };
          }, 1000);
        })();
      }
      ready();
    },

    // The scored quiz: one question at a time, the first answer counts.
    quiz: function (s, stage) {
      var i = 0, score = 0, missed = [];
      function show() {
        var q = s.qs[i];
        stage.innerHTML = '<div class="kicker">Quiz · Question ' + (i + 1) + " of " + s.qs.length + '</div><div class="meter"><i style="width:' +
          (i / s.qs.length * 100) + '%"></i></div>' + pic(q.pic) + "<h1>" + fmt(q.q) + "</h1>" +
          (q.num
            ? '<div class="numrow"><input class="num" id="num" inputmode="numeric" aria-label="Your answer"><span class="unit">' + esc(q.unit || "") +
              '</span><button class="btn pri" id="check">Check</button></div>'
            : '<div class="opts' + (q.cols ? " cols" : "") + '">' + q.opts.map(function (o, k) { return '<button class="opt" data-k="' + k + '">' + fmt(o) + "</button>"; }).join("") + "</div>") +
          '<div class="fb" id="fb"></div><div class="row" id="go"></div>';
        var fb = $("#fb", stage);
        function answered(right, rightText) {
          if (right) { score++; fbSet(fb, "good", "Correct! " + (q.why || "")); }
          else { missed.push({ q: q.q, a: rightText }); fbSet(fb, "try", "The answer is **" + rightText + "**. " + (q.why || "")); }
          var last = i + 1 === s.qs.length;
          $("#go", stage).innerHTML = '<button class="btn pri" id="nextq">' + (last ? "See my score" : "Next question") + "</button>";
          $("#nextq", stage).onclick = function () { i++; if (last) finish(score, s.qs.length, missed); else show(); };
          $("#nextq", stage).focus();
        }
        if (q.num) {
          var input = $("#num", stage);
          var check = function () {
            if (input.value.trim() === "") { shake(input); return; }
            input.disabled = true; $("#check", stage).disabled = true;
            answered(Number(input.value) === q.ans, q.ans + (q.unit ? " " + q.unit : ""));
          };
          $("#check", stage).onclick = check;
          input.onkeydown = function (e) { if (e.key === "Enter") check(); };
        } else {
          $$(".opt", stage).forEach(function (b) {
            b.onclick = function () {
              var k = +b.dataset.k;
              $$(".opt", stage).forEach(function (x) { x.disabled = true; });
              $('[data-k="' + q.ans + '"]', stage).classList.add("right");
              if (k !== q.ans) b.classList.add("wrong");
              answered(k === q.ans, q.opts[q.ans].replace(/\*\*/g, ""));
            };
          });
        }
        window.scrollTo(0, 0);
      }
      show();
    }
  };

  /* ---------- results ---------- */
  function finish(score, total, missed) {
    var lesson = cur.lesson + 1, L = ev.lessons[cur.lesson];
    P.record(ev.id, lesson, score, total);
    var n = P.stars(score, total);
    var cheer = n === 3 ? "Perfect score! You're a real storm chaser." : n === 2 ? "Great job! Play again to try for 3 stars." : "Good try! Look back at the lesson, then play again.";
    var sync;
    if (!P.code()) sync = "Saved on this device. Add your practice code on the Practice Hub to send your scores to Coach Kate.";
    else if (!P.sheetReady()) sync = "Saved on this device. (Coach Kate's score sheet isn't connected yet.)";
    else if (!navigator.onLine) sync = "Saved! It will go to Coach Kate under code " + P.code() + " when you're back online.";
    else sync = "Saved and sent to Coach Kate under code " + P.code() + ".";
    var review = missed.length ? '<div class="review"><h2>Look back at these</h2>' + missed.map(function (m) {
      return '<div class="miss"><b>' + fmt(m.q) + "</b>Answer: " + esc(m.a) + "</div>";
    }).join("") + "</div>" : "";
    var hasNext = cur.lesson + 1 < ev.lessons.length;
    $("#stage").innerHTML = '<div class="wrap result"><div class="medal" aria-hidden="true">' + (n === 3 ? "🏆" : n === 2 ? "🌟" : "💪") + "</div>" +
      "<h1>Lesson " + lesson + " done!</h1>" + starsHTML(n) + '<div class="score">' + score + " out of " + total + "</div>" +
      '<p class="say">' + esc(cheer) + '</p><p class="sync">' + esc(sync) + "</p>" +
      '<div class="row" style="justify-content:center">' +
      '<button class="btn" id="again">Play again</button>' +
      (hasNext ? '<button class="btn pri" id="nextl">Next: ' + esc(ev.lessons[cur.lesson + 1].title) + "</button>" : '<button class="btn pri" id="all">All lessons</button>') +
      "</div>" + review + "</div>";
    $(".nav").style.display = "none";
    $("#again").onclick = function () { open(cur.lesson, 0); };
    if (hasNext) $("#nextl").onclick = function () { open(cur.lesson + 1, 0); };
    else $("#all").onclick = home;
    window.scrollTo(0, 0);
  }

  document.addEventListener("keydown", function (e) {
    if (cur.lesson < 0 || /INPUT|BUTTON/.test(document.activeElement.tagName)) return;
    if (e.key === "ArrowRight" && $("#next")) $("#next").click();
    if (e.key === "ArrowLeft" && $("#back")) $("#back").click();
  });

  home();
})();
