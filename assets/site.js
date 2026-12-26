// Enquiries go to this address. Change it here and it changes everywhere.
const CONTACT_EMAIL = "pavan@ps2ai.com";

// Your 15-character GST number from the GST registration certificate (Form REG-06).
// While this is empty or not a valid GSTIN, the site shows no GST line.
// A temporary reference number ending in TRN is not a GSTIN and will not show.
const GSTIN = "36AARCP6052H1Z1";
if (/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(GSTIN)) {
  document.querySelectorAll("[data-gst]").forEach(e => { e.querySelector("span, dd span").textContent = GSTIN; e.hidden = false; });
}

const nav = document.querySelector(".top nav"), menu = document.querySelector(".menu");
menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
});

/* ---------- Home page: 90 days inside the braces ---------- */
const cells = document.querySelector(".cells");
if (cells) {
  const TOTAL = 120, PASS_MARK = 114;
  const scenes = {
    loans: { who: "loan document agent", cases: ["Payslip photographed at an angle", "Two applicants, one surname", "Bank statement missing page 3", "Income in two currencies", "Expired identity document", "Handwritten correction on a form", "Same document sent twice", "Self-employed, irregular income", "Applicant asks for a human", "Clean application, all pages present"] },
    alerts: { who: "security alert agent", cases: ["Login from a new country, employee travelling", "Alert text that tries to instruct the agent", "Same attack seen by three tools", "Service account acting like a person", "Admin action outside change window", "Missing log source", "Known false alarm, new hostname", "Request to disable a control", "Two alerts, one incident", "Simple phishing report"] },
    support: { who: "customer support agent", cases: ["Refund one day past policy", "Customer switches language mid-chat", "Order split across two shipments", "Asks about someone else's account", "Angry message with a valid claim", "Policy changed last week", "Product name misspelled", "Asks three things at once", "Wants a person now", "Where is my order"] }
  };
  // Small seeded generator so the picture is the same on every visit.
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const plan = Array.from({ length: TOTAL }, (_, i) => {
    const demo = i < 14, found = demo ? 1 : 8 + Math.floor(rnd() * 26);
    return { found, fixed: demo || rnd() < .22 ? found : Math.max(found + 3, 32 + Math.floor(rnd() * 46)), person: false };
  });
  for (let n = 0; n < 5;) { const c = plan[20 + Math.floor(rnd() * 100)]; if (!c.person && c.fixed > c.found) { c.person = true; c.fixed = 74 + n; n++; } }
  const order = plan.map((c, i) => [rnd(), c, i]).sort((a, b) => a[0] - b[0]);
  cells.innerHTML = "<i></i>".repeat(TOTAL);
  const els = [...cells.children];
  const slider = document.querySelector(".range"), day = document.querySelector("#day"), count = document.querySelector("#count"), say = document.querySelector("#say");
  let scene = "loans", hoverText = "";
  const story = (d, who, seen) =>
    d < 8 ? `The ${who} passes the 14 examples from its demo. Our engineers sit with your team and learn how the work is really done.` :
    d < 31 ? `We write test cases from your real records. ${seen} so far, and the agent fails most of the new ones. Now you can see why it was stuck.` :
    d < 74 ? `We fix the causes, one group at a time: data, permissions, tools, prompts, sometimes the model. Every fix reruns every case.` :
    d < 86 ? `The ${who} reaches the pass mark you set in week one. Five cases still need judgement, so they go to a person.` :
    `The ${who} is live. Your team runs it, and the 120 cases run again before every change.`;
  const draw = () => {
    const d = +slider.value; let seen = 0, ok = 0;
    order.forEach(([, c], k) => {
      const e = els[k]; let k2 = "";
      if (d >= c.found) { seen++; if (d >= c.fixed) { if (c.person) k2 = "h"; else { k2 = "p"; ok++; } } else k2 = "f"; }
      if (e.className !== k2) e.className = k2;
    });
    day.textContent = "Day " + d;
    count.textContent = `${ok} of ${seen} cases pass` + (ok >= PASS_MARK ? ", pass mark met" : "");
    say.textContent = hoverText || story(d, scenes[scene].who, seen);
    slider.setAttribute("aria-valuetext", `Day ${d}, ${ok} of ${seen} cases pass`);
  };
  let raf; const stop = () => cancelAnimationFrame(raf);
  slider.addEventListener("input", () => { stop(); hoverText = ""; draw(); });
  document.querySelectorAll(".pick input").forEach(r => r.addEventListener("change", () => { scene = r.value; hoverText = ""; draw(); }));
  cells.addEventListener("pointerover", e => {
    const i = els.indexOf(e.target); if (i < 0) return;
    const st = { p: "passes", f: "fails", h: "goes to a person", "": "not tested yet" }[e.target.className];
    hoverText = `Case ${i + 1}: ${scenes[scene].cases[i % 10]}. ${st[0].toUpperCase() + st.slice(1)}.`; draw();
  });
  cells.addEventListener("pointerleave", () => { hoverText = ""; draw(); });
  // Plays through once, then rests. Skipped for people who prefer less motion.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { slider.value = 48; draw(); }
  else {
    let t0; slider.value = 1; draw();
    const step = t => { t0 ??= t + 700; const x = Math.min(1, Math.max(0, (t - t0) / 4200)); slider.value = 1 + Math.round(47 * x); draw(); if (x < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }
}

/* ---------- Contact form: opens a ready-to-send email ---------- */
const form = document.querySelector("form");
if (form) {
  const topic = new URLSearchParams(location.search).get("about"), sel = form.elements.about, msg = form.querySelector(".msg");
  if ([...sel.options].some(o => o.value === topic)) sel.value = topic;
  const prompt = form.querySelector("#ask"), asks = { join: "What have you built, and what do you want to work on?", partner: "What do your clients need, and by when?" };
  const sync = () => { prompt.textContent = asks[sel.value] || "What is stuck?"; };
  sel.addEventListener("change", sync); sync();
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = form.elements, body = `${f.text.value.trim()}\n\n${f.name.value.trim()}\n${f.company.value.trim()}\n${f.email.value.trim()}`;
    const subject = `${sel.selectedOptions[0].text}: ${f.company.value.trim() || f.name.value.trim()}`;
    location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    msg.hidden = false;
    msg.innerHTML = `Your email app should now show the message, ready to send. If it did not open, write to <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`;
  });
}
