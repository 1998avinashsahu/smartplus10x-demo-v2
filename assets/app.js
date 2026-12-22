/* SmartPlus10X preview v2: menu, English/Marathi switch, product search + filters, demo forms. */
(function () {
  "use strict";
  var btn = document.getElementById("menuBtn"), nav = document.getElementById("nav");
  if (btn && nav) btn.addEventListener("click", function () {
    var o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", String(o));
  });

  // ---- English / Marathi (draft translation of the main labels) ----
  var els = [].slice.call(document.querySelectorAll("[data-mr]"));
  els.forEach(function (e) { e.setAttribute("data-en", e.innerHTML); });
  var phs = [].slice.call(document.querySelectorAll("[data-mr-ph]"));
  phs.forEach(function (e) { e.setAttribute("data-en-ph", e.getAttribute("placeholder") || ""); });
  function setLang(l) {
    els.forEach(function (e) { e.innerHTML = l === "mr" ? e.getAttribute("data-mr") : e.getAttribute("data-en"); });
    phs.forEach(function (e) { e.setAttribute("placeholder", l === "mr" ? e.getAttribute("data-mr-ph") : e.getAttribute("data-en-ph")); });
    document.documentElement.lang = l === "mr" ? "mr-IN" : "en-IN";
    [].forEach.call(document.querySelectorAll(".lang button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.l === l)); });
    try { localStorage.setItem("sp10x-lang", l); } catch (x) {}
  }
  [].forEach.call(document.querySelectorAll(".lang button"), function (b) { b.addEventListener("click", function () { setLang(b.dataset.l); }); });
  var saved = null; try { saved = localStorage.getItem("sp10x-lang"); } catch (x) {}
  if (saved === "mr") setLang("mr");

  // ---- product search + filters ----
  var grid = document.getElementById("grid");
  if (grid) {
    var cards = [].slice.call(grid.querySelectorAll(".pcard")),
        chips = [].slice.call(document.querySelectorAll(".chip[data-f]")),
        countEl = document.getElementById("count"), emptyEl = document.getElementById("empty"),
        qEl = document.getElementById("q"), clearBtn = document.getElementById("clearF"),
        st = { cat: null, crop: null, q: "" };
    var params = new URLSearchParams(location.search);
    if (params.get("q")) { st.q = params.get("q").toLowerCase(); if (qEl) qEl.value = params.get("q"); }
    if (params.get("cat")) st.cat = params.get("cat");
    if (params.get("crop")) st.crop = params.get("crop");
    var ok = function (c) {
      if (st.cat && c.dataset.cat !== st.cat) return false;
      if (st.crop) { var cr = c.dataset.crops || ""; if (cr.indexOf("All crops") < 0 && cr.indexOf(st.crop) < 0) return false; }
      if (st.q && (c.dataset.name || "").toLowerCase().indexOf(st.q) < 0) return false;
      return true;
    };
    var apply = function () {
      var n = 0;
      cards.forEach(function (c) { var s = ok(c); c.style.display = s ? "" : "none"; if (s) n++; });
      chips.forEach(function (ch) { ch.setAttribute("aria-pressed", String(st[ch.dataset.f] === ch.dataset.v)); });
      emptyEl.style.display = n ? "none" : "block";
      countEl.textContent = "Showing " + n + " of " + cards.length + " products";
    };
    chips.forEach(function (ch) { ch.addEventListener("click", function () { st[ch.dataset.f] = st[ch.dataset.f] === ch.dataset.v ? null : ch.dataset.v; apply(); }); });
    if (qEl) qEl.addEventListener("input", function () { st.q = qEl.value.toLowerCase().trim(); apply(); });
    if (clearBtn) clearBtn.addEventListener("click", function () { st = { cat: null, crop: null, q: "" }; if (qEl) qEl.value = ""; apply(); });
    apply();
  }
})();

function demoSubmit(e) {
  e.preventDefault();
  var f = e.target, note = f.querySelector(".formnote");
  if (note) note.innerHTML = "<strong style='color:#1F4D33'>&#10003; In the real site this goes to your inbox and WhatsApp.</strong> Nothing was sent, this is a preview.";
  f.querySelector("button[type=submit]").textContent = "Enquiry received (preview)";
  return false;
}
