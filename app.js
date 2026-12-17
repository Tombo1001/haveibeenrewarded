(() => {
  "use strict";

  const cards = window.CARDS;
  const N = cards.length;
  const FAN = 1.5; // degrees each sleeve lifts above the one under it
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const STATUS = {
    taken: "ACCESSED",
    maybe: "“MAY HAVE BEEN”",
    kept: "SAFE, THEY SAY",
  };

  // A card has its own address, such as /tesco/, so a shared link opens on it.
  const path = location.pathname.replace(/index\.html$/, "").split("/").filter(Boolean);
  const startAt = cards.findIndex((c) => c.id === path[path.length - 1]);
  const siteRoot = new URL(startAt < 0 ? "./" : "../", location.href).pathname;

  let index = Math.max(startAt, 0);

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const link = (s) => `<a href="${esc(s.url)}" rel="noopener">${esc(s.label)}</a>`;

  /* ---------- markup for a card and its receipt ---------- */

  function cardHTML(c) {
    return `
      <div class="cardbox">
        <div class="card theme-${c.id}">
          <div class="card__brand">${esc(c.name)}</div>
          <div class="card__scheme">${esc(c.scheme)}</div>
          <div class="card__sticker">${esc(c.sticker)}<small>${esc(c.stickerDate)}</small></div>
          <div class="card__number">${esc(c.number)}</div>
          <div class="card__holder">A. Customer</div>
          <div class="card__slogan">${esc(c.slogan)}</div>
          <div class="card__barcode"></div>
        </div>
      </div>`;
  }

  function receiptHTML(c) {
    const r = c.receipt;
    const rows = r.rows
      .map(
        (row) =>
          `<li class="receipt__row"><span>${esc(row.item)}</span><span class="status--${row.status}">${STATUS[row.status]}</span></li>`
      )
      .join("");
    return `
      <div class="receiptbox">
        <div class="receipt">
          <div class="receipt__store">${esc(r.store)}</div>
          <div class="receipt__where">${esc(r.where)}</div>
          <div class="receipt__meta"><span>${esc(r.via)}</span><span>${esc(r.date)}</span></div>
          <hr class="receipt__rule">
          <ul class="receipt__rows">${rows}</ul>
          <hr class="receipt__rule">
          <div class="receipt__row"><span>CUSTOMERS AFFECTED</span><span>${esc(r.count)}</span></div>
          <div class="receipt__foot">THANK YOU FOR SHARING WITH US</div>
        </div>
      </div>`;
  }

  /* ---------- desktop flick-book ----------
     N cards need N+1 sleeves. Sleeve j carries card j on its back, seen when
     it lies on the left, and the receipt for card j-1 on its front, seen when
     it lies on the right. So an open spread is always one company. */

  const wallet = $("wallet");
  const body = $("walletBody");
  const stage = document.createElement("div");
  stage.className = "wallet__stage";
  wallet.insertBefore(stage, body);
  stage.appendChild(body);

  const leaves = [];
  for (let j = 0; j <= N; j++) {
    const leaf = document.createElement("div");
    leaf.className = "leaf";
    leaf.innerHTML =
      `<div class="face face--front">${j > 0 ? receiptHTML(cards[j - 1]) : ""}</div>` +
      `<div class="face face--back">${j < N ? cardHTML(cards[j]) : ""}</div>`;
    body.appendChild(leaf);
    leaves.push(leaf);
  }

  const restAngle = (j, at) => (j <= at ? -180 + j * FAN : -(N - j) * FAN);

  function layout(from) {
    leaves.forEach((leaf, j) => {
      let delay = 0;
      if (from !== undefined && !reducedMotion) {
        if (index > from && j > from && j <= index) delay = (j - from - 1) * 110;
        if (index < from && j <= from && j > index) delay = (from - j) * 110;
      }
      leaf.classList.remove("is-held");
      leaf.style.transitionDelay = delay + "ms";
      leaf.style.transform = `rotateY(${restAngle(j, index)}deg)`;
    });
  }

  /* ---------- phone: slots and the pulled card ---------- */

  const slots = $("slots");
  slots.innerHTML =
    `<div class="slots__rail">` +
    cards
      .map(
        (c, i) => `
      <button class="slot" type="button" data-i="${i}" aria-pressed="false">
        <span class="slot__card theme-${c.id}">
          <span class="slot__name">${esc(c.name)}</span>
          <span class="slot__scheme">${esc(c.scheme)}</span>
        </span>
      </button>`
      )
      .join("") +
    `</div>`;
  const slotEls = [...slots.querySelectorAll(".slot")];

  // Five pockets show. With more cards than that the stack rolls round, so the
  // chosen card always sits in the middle pocket and there is no first or last.
  const SHOWN = 5;
  const SLOT_H = 46; // matches .slot height in the stylesheet
  const loopSlots = N > SHOWN;
  const slotAt = new Array(N).fill(null);
  if (loopSlots) slots.firstElementChild.classList.add("is-loop");

  function layoutSlots() {
    const half = (SHOWN - 1) / 2;
    slotEls.forEach((s, i) => {
      s.setAttribute("aria-pressed", String(i === index));
      if (!loopSlots) return;
      let d = (((i - index) % N) + N) % N;
      if (d > N / 2) d -= N;
      const away = Math.abs(d) > half;
      // a card going round the back must not be seen sliding across the front
      const jumps = slotAt[i] === null || Math.abs(d - slotAt[i]) > N / 2;
      if (jumps) s.style.transition = "none";
      s.style.transform = `translateY(${(d + half) * SLOT_H}px)`;
      s.style.zIndex = String(d + N);
      s.classList.toggle("is-away", away);
      s.inert = away;
      if (jumps) {
        void s.offsetHeight;
        s.style.transition = "";
      }
      slotAt[i] = d;
    });
  }
  slots.addEventListener("click", (e) => {
    const b = e.target.closest(".slot");
    if (b) go(Number(b.dataset.i));
  });

  const pulled = $("pulled");

  /* ---------- tabs ---------- */

  const tabs = $("tabs");
  tabs.innerHTML = cards
    .map((c, i) => `<button class="tab" type="button" data-i="${i}">${esc(c.name)}</button>`)
    .join("");
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest(".tab");
    if (b) go(Number(b.dataset.i));
  });

  // The strip shows about six names. Keep the current one in the middle of it.
  function centreTab(instant) {
    const t = tabs.children[index];
    if (!t || !tabs.clientWidth) return;
    const left = t.offsetLeft - (tabs.clientWidth - t.offsetWidth) / 2;
    tabs.scrollTo({ left, behavior: instant || reducedMotion ? "auto" : "smooth" });
  }
  function tabEdges() {
    const max = tabs.scrollWidth - tabs.clientWidth;
    tabs.classList.toggle("more-start", tabs.scrollLeft > 2);
    tabs.classList.toggle("more-end", tabs.scrollLeft < max - 2);
  }
  tabs.addEventListener("scroll", tabEdges, { passive: true });
  tabs.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; // sideways scrolling already works
      const max = tabs.scrollWidth - tabs.clientWidth;
      const next = Math.max(0, Math.min(max, tabs.scrollLeft + e.deltaY));
      if (next === tabs.scrollLeft) return; // at the end, let the page scroll
      e.preventDefault();
      tabs.scrollLeft = next;
    },
    { passive: false }
  );
  window.addEventListener("resize", () => {
    centreTab(true);
    tabEdges();
  });
  $("prevBtn").addEventListener("click", () => go(index - 1));
  $("nextBtn").addEventListener("click", () => go(index + 1));

  /* ---------- till display ---------- */

  const vfd1 = $("vfd1");
  const vfd2 = $("vfd2");
  let scrambleTimer = 0;

  function showMoney(m) {
    $("vfd").setAttribute("aria-label", `${m.line1}: ${m.line2}`);
    vfd1.textContent = m.line1;
    clearInterval(scrambleTimer);
    if (reducedMotion) {
      vfd2.textContent = m.line2;
    } else {
      // the display rattles through digits before it settles
      const glyphs = "0123456789";
      let ticks = 0;
      scrambleTimer = setInterval(() => {
        ticks++;
        if (ticks > 7) {
          clearInterval(scrambleTimer);
          vfd2.textContent = m.line2;
          return;
        }
        vfd2.textContent = m.line2.replace(/[0-9A-Z]/g, () => glyphs[(Math.random() * 10) | 0]);
      }, 45);
    }
    $("moneyCaption").textContent = m.caption;
    $("moneyAside").textContent = m.aside || "";
    $("moneySource").innerHTML = `Source: ${link(m.source)}`;
  }

  function showStory(c) {
    const s = c.story;
    const earlier = s.earlier.length
      ? `<h3>Not the first time</h3><ul>${s.earlier
          .map((e) => `<li><strong>${esc(e.when)}.</strong> ${esc(e.what)} ${link(e.source)}</li>`)
          .join("")}</ul>`
      : "";
    $("story").innerHTML =
      `<h2>${esc(s.title)}</h2>` +
      s.body.map((p) => `<p>${esc(p)}</p>`).join("") +
      earlier +
      `<p class="sources">Sources: ${s.sources.map(link).join(", ")}</p>`;
  }

  /* ---------- state ---------- */

  function render(from) {
    const c = cards[index];
    layout(from);

    [...tabs.children].forEach((t, i) => {
      if (i === index) t.setAttribute("aria-current", "true");
      else t.removeAttribute("aria-current");
    });
    centreTab(from === undefined);
    tabEdges();

    layoutSlots();
    pulled.innerHTML = `<div class="pulled__inner">${cardHTML(c)}${receiptHTML(c)}</div>`;

    showMoney(c.money);
    showStory(c);
  }

  function go(to) {
    to = ((to % N) + N) % N; // past the last card comes the first
    if (to === index) {
      layout();
      return;
    }
    const from = index;
    index = to;
    render(from);
    // Keep the address bar on the card in view, so copying it shares that card.
    try {
      history.replaceState(null, "", siteRoot + cards[index].id + "/");
    } catch (e) {
      /* opened from a file, where the address can't change */
    }
  }

  /* ---------- input: keys, side-scroll, drag ---------- */

  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight") go(index + 1);
    else if (e.key === "ArrowLeft") go(index - 1);
  });

  let wheelSum = 0;
  let wheelLock = 0;
  wallet.addEventListener(
    "wheel",
    (e) => {
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (Math.abs(dx) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return; // leave vertical scrolling alone
      e.preventDefault();
      const now = Date.now();
      if (now < wheelLock) return;
      wheelSum += dx;
      if (Math.abs(wheelSum) > 60) {
        go(index + (wheelSum > 0 ? 1 : -1));
        wheelSum = 0;
        wheelLock = now + 500;
      }
    },
    { passive: false }
  );

  // Drag a sleeve and it follows the pointer. Let go past a third and it turns.
  let drag = null;

  wallet.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, id: e.pointerId, leaf: null, dir: 0, progress: 0, moved: false };
  });

  wallet.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      wallet.setPointerCapture(drag.id);
      wallet.classList.add("is-dragging");
    }
    const dir = dx < 0 ? 1 : -1;
    const j = dir === 1 ? index + 1 : index; // the sleeve that would turn
    const allowed = dir === 1 ? index < N - 1 : index > 0;
    if (drag.leaf && drag.leaf !== leaves[j]) {
      drag.leaf.classList.remove("is-held");
      drag.leaf.style.transform = `rotateY(${restAngle(leaves.indexOf(drag.leaf), index)}deg)`;
    }
    drag.dir = dir;
    drag.leaf = leaves[j];
    const half = wallet.clientWidth / 2;
    // at the ends the sleeve only gives a little, so the edge is felt
    const raw = Math.min(1, Math.abs(dx) / (half * 0.95));
    drag.progress = allowed ? raw : raw * 0.07;
    const a0 = restAngle(j, index);
    const a1 = restAngle(j, index + dir);
    const target = allowed ? a1 : dir === 1 ? -180 : 0;
    drag.leaf.classList.add("is-held");
    drag.leaf.style.transitionDelay = "0ms";
    drag.leaf.style.transform = `rotateY(${a0 + (target - a0) * drag.progress}deg)`;
    drag.allowed = allowed;
  });

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    wallet.classList.remove("is-dragging");
    if (!d.moved) {
      // a plain click turns towards the side that was clicked
      if (e.type === "pointerup") {
        const r = wallet.getBoundingClientRect();
        go(index + (e.clientX > r.left + r.width / 2 ? 1 : -1));
      }
      return;
    }
    if (d.allowed && d.progress > 0.3 && e.type === "pointerup") go(index + d.dir);
    else layout();
  }
  wallet.addEventListener("pointerup", endDrag);
  wallet.addEventListener("pointercancel", endDrag);

  // Phone: swipe the pulled card sideways.
  let swipe = null;
  pulled.addEventListener("pointerdown", (e) => {
    swipe = { x: e.clientX, y: e.clientY };
  });
  pulled.addEventListener("pointerup", (e) => {
    if (!swipe) return;
    const dx = e.clientX - swipe.x;
    const dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1));
  });
  pulled.addEventListener("pointercancel", () => (swipe = null));

  $("checkedOn").textContent = window.CHECKED_ON;
  const WORDS = ["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  $("cardCount").textContent = WORDS[N] || String(N);
  render();
})();
