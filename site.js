(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function fill(sel, text) { all(sel).forEach(function (n) { n.textContent = text; }); }

  /* Name and place */
  fill("[data-top]", S.nameTop);
  fill("[data-bottom]", S.nameBottom);
  fill("[data-city]", S.city);
  fill("[data-phone]", S.phoneDisplay);
  document.title = S.nameTop + " " + S.nameBottom + " in " + S.city + ": boxing and MMA for ages 5 and up";
  $("#address").textContent = S.address;
  $("#hours").textContent = S.hours;

  /* Schedule */
  $("#schedule-note").textContent = S.scheduleNote;
  Object.keys(S.schedule).forEach(function (day) {
    var box = el("div", "day"), ul = el("ul");
    box.appendChild(el("h3", "", day));
    S.schedule[day].forEach(function (c) {
      var li = el("li");
      li.appendChild(el("time", "", c[0]));
      li.appendChild(el("b", "", c[1]));
      li.appendChild(el("small", "", c[2]));
      ul.appendChild(li);
    });
    box.appendChild(ul);
    $("#week").appendChild(box);
  });

  /* Plans */
  $("#plans-note").textContent = S.plansNote;
  S.plans.forEach(function (p) {
    var card = el("article", "plan" + (p.highlight ? " hot" : ""));
    var price = el("p", "price", p.price), ul = el("ul");
    price.appendChild(el("small", "", p.period));
    p.features.forEach(function (f) { ul.appendChild(el("li", "", f)); });
    var a = el("a", "btn " + (p.highlight ? "btn-gold" : "btn-line"), "Book a first class");
    a.dataset.sms = S.trialMessage + " I'm interested in the " + p.name + " plan.";
    if (p.badge) card.appendChild(el("span", "badge", p.badge));
    [el("h3", "", p.name), price, el("p", "", p.summary), ul, a].forEach(function (n) { card.appendChild(n); });
    $("#plans").appendChild(card);
  });

  /* Links */
  function external(a, url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  all("[data-sms]").forEach(function (a) {
    a.href = "sms:+" + S.phone + "?&body=" + encodeURIComponent(a.dataset.sms || S.trialMessage);
  });
  all("[data-call]").forEach(function (a) { a.href = "tel:+" + S.phone; });
  all("[data-maps]").forEach(function (a) {
    external(a, "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(S.mapsDestination));
  });
  all("[data-fb]").forEach(function (a) { external(a, "https://www.facebook.com/" + S.facebook); });

  /* Mobile menu and contact button */
  var menu = $("#menu"), menuBtn = $(".menu-btn"), contact = $(".contact");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
    document.documentElement.style.overflow = open ? "hidden" : "";
    contact.hidden = open;
  }
  menuBtn.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  window.matchMedia("(min-width:960px)").addEventListener("change", function () { setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
    contact.open = false;
  });
  document.addEventListener("click", function (e) { if (!contact.contains(e.target)) contact.open = false; });

  /* On phones the contact button waits until the main button scrolls away */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { contact.classList.toggle("tucked", e[0].isIntersecting); }).observe($(".hero .btn-big"));
  }

  /* Boxing mitt: six numbered punches, one for each side of the shield */
  var names = ["Jab", "Cross", "Lead hook", "Rear hook", "Lead uppercut", "Rear uppercut"];
  var left = all(".punches.left li"), right = all(".punches.right li"), sides = all("#sides path");
  var pad = $(".mitt"), art = $(".mitt svg"), count = $("#count"), call = $("#call");
  var calm = window.matchMedia("(prefers-reduced-motion:reduce)");
  var hits = 0;

  function shake(side, power) {
    if (calm.matches || !art.animate) return;
    var x = side * 16 * power, r = side * 7 * power;
    art.animate([
      { transform: "none" },
      { transform: "translate(" + x + "px," + 5 * power + "px) rotate(" + r + "deg) scale(" + (1 - 0.07 * power) + ")", offset: 0.16 },
      { transform: "translate(" + -x * 0.35 + "px,0) rotate(" + -r * 0.35 + "deg)", offset: 0.5 },
      { transform: "none" }
    ], { duration: 340, easing: "ease-out" });
  }

  pad.addEventListener("click", function () {
    if (hits === 6) {
      hits = 0;
      left.concat(right, sides).forEach(function (n) { n.classList.remove("on"); });
    }
    var limb = Math.floor(hits / 2), isLeft = hits % 2 === 0, name = names[hits];
    (isLeft ? left : right)[limb].classList.add("on");
    sides[hits].classList.add("on");
    hits++;
    count.textContent = hits;
    count.setAttribute("class", "num");
    call.textContent = hits === 6 ? "All six! Now try it for real." : hits + ". " + name + "!";
    shake(isLeft ? 1 : -1, limb === 2 ? 1.3 : 1);
    smack(limb);
  });
  setTimeout(function () { if (!hits) shake(1, 0.6); }, 1200);

  /* Sound: off until the visitor turns it on */
  var ctx = null, soundOn = false, soundBtn = $(".sound");
  soundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    soundBtn.textContent = soundOn ? "Turn sound off" : "Turn sound on";
    if (soundOn && !ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    smack(0);
  });
  function smack(limb) {
    if (!soundOn || !ctx) return;
    var t = ctx.currentTime, len = 0.12;
    var buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * len), ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 5);
    var noise = ctx.createBufferSource(), band = ctx.createBiquadFilter(), g = ctx.createGain();
    noise.buffer = buf; band.type = "lowpass"; band.frequency.value = 2600 - limb * 450; g.gain.value = 0.5;
    noise.connect(band).connect(g).connect(ctx.destination); noise.start(t);
    var o = ctx.createOscillator(), og = ctx.createGain();
    o.frequency.setValueAtTime(170 - limb * 20, t);
    o.frequency.exponentialRampToValueAtTime(50, t + 0.12);
    og.gain.setValueAtTime(0.45, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    o.connect(og).connect(ctx.destination); o.start(t); o.stop(t + 0.2);
  }
})();
