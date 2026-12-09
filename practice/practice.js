/* Holiday Practice Hub: shared progress and sync.

   Progress lives in this browser (localStorage), so lessons work offline.
   When a practice code is set and PRACTICE_SHEET_URL is filled in, each
   finished quiz is also sent to the coach's Google Sheet. Sends that fail
   (offline, sheet not set up yet) wait in an outbox and retry later. */
(function () {
  var STORE = "ddmes-practice-v1";

  function load() {
    var blank = { code: "", results: {}, outbox: [] };
    try { return Object.assign(blank, JSON.parse(localStorage.getItem(STORE) || "{}")); }
    catch (e) { return blank; }
  }

  var state = load();
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }

  var Practice = {
    events: {},
    order: [],

    register: function (ev) {
      if (!this.events[ev.id]) this.order.push(ev.id);
      this.events[ev.id] = ev;
    },

    code: function () { return state.code; },
    setCode: function (c) { state.code = /^\d{4}$/.test(c) ? c : ""; save(); this.flush(); },

    result: function (eventId, lesson) { return state.results[eventId + "/" + lesson] || null; },

    doneCount: function (eventId) {
      var ev = this.events[eventId], n = 0;
      if (!ev) return 0;
      ev.lessons.forEach(function (l, i) { if (state.results[eventId + "/" + (i + 1)]) n++; });
      return n;
    },

    stars: function (score, total) {
      if (!total) return 0;
      var p = score / total;
      return p === 1 ? 3 : p >= 0.6 ? 2 : 1;
    },

    record: function (eventId, lesson, score, total) {
      var key = eventId + "/" + lesson;
      var prev = state.results[key];
      state.results[key] = {
        best: prev ? Math.max(prev.best, score) : score,
        last: score,
        total: total,
        tries: prev ? prev.tries + 1 : 1,
        at: new Date().toISOString()
      };
      if (state.code) {
        state.outbox.push({ code: state.code, event: eventId, lesson: lesson, score: score, total: total });
      }
      save();
      this.flush();
    },

    sheetReady: function () { return !!(window.PRACTICE_SHEET_URL || "").trim(); },
    pending: function () { return state.outbox.length; },

    flush: function () {
      var url = (window.PRACTICE_SHEET_URL || "").trim();
      if (!url || !state.outbox.length || Practice._sending || !navigator.onLine) return;
      Practice._sending = true;
      var row = state.outbox[0];
      // text/plain + no-cors avoids a CORS preflight, which Apps Script can't answer.
      fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(row) })
        .then(function () {
          state.outbox.shift(); save();
          Practice._sending = false;
          Practice.flush();
        })
        .catch(function () { Practice._sending = false; });
    }
  };

  window.Practice = Practice;
  window.addEventListener("online", function () { Practice.flush(); });
  window.addEventListener("load", function () { Practice.flush(); });
})();
