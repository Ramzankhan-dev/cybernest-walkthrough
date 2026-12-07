(function () {
  "use strict";
  var CHAPTERS = window.CHAPTERS || [];
  var GROUPS = [
    { name: "Introduction", from: 1, to: 1 },
    { name: "Super Admin", from: 2, to: 6 },
    { name: "Organization Admin", from: 7, to: 18 },
    { name: "Department Manager", from: 19, to: 21 },
    { name: "Employee App", from: 22, to: 23 }
  ];
  var STORE_KEY = "cybernest-walkthrough:last-chapter";

  var player = document.getElementById("player");
  var list = document.getElementById("chapter-list");
  var buttons = {};
  var current = -1;

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function fmt(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return h ? h + ":" + pad(m) + ":" + pad(s) : m + ":" + pad(s);
  }
  function groupOf(num) {
    for (var i = 0; i < GROUPS.length; i++) if (num >= GROUPS[i].from && num <= GROUPS[i].to) return GROUPS[i].name;
    return "";
  }
  function save(num) { try { localStorage.setItem(STORE_KEY, String(num)); } catch (e) { /* storage unavailable */ } }
  function saved() { try { return Number(localStorage.getItem(STORE_KEY)) || 0; } catch (e) { return 0; } }

  // Header meta line with the real total length.
  var total = CHAPTERS.reduce(function (a, c) { return a + c.seconds; }, 0);
  document.getElementById("meta").textContent =
    "English narration · English captions · " + CHAPTERS.length + " chapters · " + fmt(total) + " total · 1080p";

  // Chapter list, grouped by role.
  GROUPS.forEach(function (g) {
    var items = CHAPTERS.filter(function (c) { return c.num >= g.from && c.num <= g.to; });
    if (!items.length) return;
    var sec = document.createElement("div");
    sec.className = "group";
    var head = document.createElement("h3");
    head.className = "group-title";
    var range = g.from === g.to ? pad(g.from) : pad(g.from) + "–" + pad(g.to);
    head.innerHTML = "<span></span><span></span>";
    head.firstChild.textContent = g.name;
    head.lastChild.textContent = range;
    sec.appendChild(head);
    var ol = document.createElement("ol");
    items.forEach(function (c) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chapter";
      b.innerHTML = '<span class="n"></span><span class="t"></span><span class="d"></span>';
      b.querySelector(".n").textContent = pad(c.num);
      b.querySelector(".t").textContent = c.title;
      b.querySelector(".d").textContent = fmt(c.seconds);
      b.addEventListener("click", function () { load(CHAPTERS.indexOf(c), true); });
      buttons[c.num] = b;
      li.appendChild(b);
      ol.appendChild(li);
    });
    sec.appendChild(ol);
    list.appendChild(sec);
  });

  function setDownload(id, dir, name) {
    var a = document.getElementById(id);
    a.href = dir + name;
    a.setAttribute("download", name);
  }

  function load(index, autoplay) {
    if (index < 0 || index >= CHAPTERS.length) return;
    var c = CHAPTERS[index];
    current = index;

    // Replace sources and the caption track (track elements cannot be swapped in place reliably).
    while (player.firstChild) player.removeChild(player.firstChild);
    var src = document.createElement("source");
    src.src = "videos/" + c.file + ".mp4";
    src.type = "video/mp4";
    player.appendChild(src);
    var track = document.createElement("track");
    track.kind = "captions";
    track.label = "English";
    track.srclang = "en";
    track.src = "captions/" + c.file + ".vtt";
    track.default = true;
    player.appendChild(track);
    player.poster = "posters/" + c.file + ".jpg";
    player.load();
    // Captions on by default.
    track.addEventListener("load", function () { track.track.mode = "showing"; });
    if (track.track) track.track.mode = "showing";
    if (autoplay) { var p = player.play(); if (p && p.catch) p.catch(function () {}); }

    document.getElementById("now-num").textContent = "Chapter " + pad(c.num) + " of " + CHAPTERS.length;
    document.getElementById("now-title").textContent = c.title;
    document.getElementById("now-group").textContent = groupOf(c.num);
    document.getElementById("now-dur").textContent = fmt(c.seconds);
    // Real downloads with a proper file name (same-origin, so the download attribute is honoured).
    setDownload("script-link", "scripts/", c.file + "-script.md");
    setDownload("video-link", "videos/", c.file + ".mp4");
    setDownload("captions-link", "captions/", c.file + ".srt");
    document.title = "Chapter " + pad(c.num) + ": " + c.title + " — CyberNest Walkthrough";
    document.getElementById("prev").disabled = index === 0;
    document.getElementById("next").disabled = index === CHAPTERS.length - 1;

    Object.keys(buttons).forEach(function (k) { buttons[k].removeAttribute("aria-current"); });
    buttons[c.num].setAttribute("aria-current", "true");
    save(c.num);
    if (location.hash !== "#chapter-" + pad(c.num)) history.replaceState(null, "", "#chapter-" + pad(c.num));
  }

  document.getElementById("prev").addEventListener("click", function () { load(current - 1, true); });
  document.getElementById("next").addEventListener("click", function () { load(current + 1, true); });
  // Continue with the next chapter when one ends.
  player.addEventListener("ended", function () { if (current < CHAPTERS.length - 1) load(current + 1, true); });

  // Start: a #chapter-NN link wins, then the last chapter watched, then chapter 1.
  function indexOfNum(n) {
    for (var i = 0; i < CHAPTERS.length; i++) if (CHAPTERS[i].num === n) return i;
    return -1;
  }
  var fromHash = /^#chapter-(\d+)$/.exec(location.hash);
  var start = fromHash ? indexOfNum(Number(fromHash[1])) : -1;
  if (start < 0) start = indexOfNum(saved());
  load(start < 0 ? 0 : start, false);
})();
