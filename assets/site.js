/* जन संघर्ष मोर्चा — shared page script. Content lives in data.js. */
{
const D = window.JSM;
const $ = id => document.getElementById(id);
const en = () => document.body.classList.contains("en");
const B = (hi, e) => `<span class="hi">${hi}</span><span class="en">${e}</span>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const T = (o, k) => B(esc(o.hi[k]), esc(o.en[k]));
const byDate = (a, b) => b.date.localeCompare(a.date);

const AREAS = {all:["सभी मुद्दे","All issues"],corr:["भ्रष्टाचार / जवाबदेही","Accountability"],welfare:["कल्याणकारी हक़","Welfare"],labour:["श्रम व रोज़गार","Labour"],edu:["शिक्षा व स्वास्थ्य","Education & health"],land:["भूमि व ढाँचा","Land & infrastructure"],uk:["उत्तराखंड के मुद्दे","State issues"]};
const STATUS = {all:["हर स्थिति","Any status"],done:["कार्रवाई हुई","Action taken"],on:["अभियान जारी","Ongoing"],memo:["ज्ञापन सौंपा","Memorandum submitted"],closed:["समाप्त","Closed"]};
const CAMPS = D.CAMPAIGNS.slice().sort(byDate);

/* ---------- home: results ---------- */
const NUMS = [
  [["₹35,000","₹35,000"], ["अतिथि शिक्षकों का मानदेय, पहले ₹25,000","Guest teachers' monthly honorarium, up from ₹25,000"], ["दिसंबर 2026","Dec 2026"]],
  [["₹2,000","₹2,000"], ["दिव्यांग पेंशन, पहले ₹800","Disability pension, up from ₹800"], ["2016","2016"]],
  [["समान वेतन","Equal pay"], ["UPNL कर्मियों के लिए UPCL का आदेश","UPCL order for UPNL staff"], ["अक्टूबर 2026","Oct 2026"]],
  [["26 थाने","26 stations"], ["उन्नयन का प्रस्ताव गृह विभाग को","Upgrade proposal sent to the Home Department"], ["2022–23","2022–23"]]
];
if ($("nums")) $("nums").innerHTML = NUMS.map(n => `<div><b>${B(...n[0])}</b><span class="t">${B(...n[1])}</span><i>${B(...n[2])}</i></div>`).join("");

/* ---------- gas case ---------- */
const ROAD = [
  ['<path d="M12 3c2 3 5 5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 1.5 1 2.5 2 2.5-1-3 0-5 1-7z"/>', "हादसा", "The accident", "गैस सिलेंडर फटा, परिवारों पर संकट आया", "A gas cylinder exploded and families were left in crisis"],
  ['<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6"/>', "मुआवज़े की माँग", "Demand for compensation", "मोर्चा ने पीड़ितों के लिए मुआवज़ा माँगा", "The Morcha demanded compensation for the victims"],
  ['<rect x="5" y="4" width="14" height="16" rx="1"/><path d="M9 4v16M12 4v16M15 4v16"/>', "जेल", "Jail", "आंदोलन के दौरान नेगी जी को जेल भेजा गया", "Negi was jailed during the agitation"],
  ['<circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><path d="M3 20c0-3 2.5-5 5-5s5 2 5 5M11 20c0-3 2.5-5 5-5s5 2 5 5"/>', "जन आंदोलन और स्वागत", "Public protest and welcome", "जनता ने आंदोलन किया; रिहाई पर हज़ारों ने स्वागत किया", "People protested; thousands welcomed him on release"],
  ['<path d="M5 12.5l4.5 4.5L19 7"/>', "जीत", "Victory", "जिस माँग के लिए जेल गए, वह पूरी हुई", "The demand he was jailed for was met"]
];
if ($("road")) $("road").innerHTML = ROAD.map(r => `<div><span class="n"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${r[0]}</svg></span><span><h4>${B(r[1], r[2])}</h4><p>${B(r[3], r[4])}</p></span></div>`).join("");

/* ---------- about ---------- */
const VALS = [["जवाबदेही","Accountability"],["पारदर्शिता","Transparency"],["कल्याण","Welfare"],["श्रम की गरिमा","Dignity of work"],["उत्तराखंड का हित","Uttarakhand first"]];
if ($("vals")) $("vals").innerHTML = VALS.map(v => `<span>${B(v[0], v[1])}</span>`).join("");
const ICON = {
  memo:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7"/>', rti:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  press:'<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6"/>', protest:'<path d="M5 21V4h12l-2 4 2 4H5"/>',
  court:'<path d="M12 4v16M6 8h12M4 14l2-6 2 6a2 2 0 0 1-4 0zM16 14l2-6 2 6a2 2 0 0 1-4 0zM8 20h8"/>'
};
const STEPS = [["memo","ज्ञापन","Memorandum","अधिकारियों को लिखित माँग","A written demand to officials"],["rti","सूचना का अधिकार","RTI","तथ्य और दस्तावेज़ निकालना","Getting facts and documents"],["press","पत्रकार-वार्ता","Press conference","मुद्दे को सार्वजनिक करना","Making the issue public"],["protest","धरना / प्रदर्शन","Protest","तहसील घेराव या धरना","Tehsil gherao or sit-in"],["court","कानूनी रास्ता","Legal route","ज़रूरत पड़ने पर अदालत","The courts, when needed"]];
if ($("steps")) $("steps").innerHTML = STEPS.map(s => `<div class="step"><span class="dot"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[s[0]]}</svg></span><div><h4>${B(s[1], s[2])}</h4><p>${B(s[3], s[4])}</p></div></div>`).join("");

/* ---------- campaigns ---------- */
const card = c => `<article class="card${c.hot ? " hot" : ""}"><div class="top"><span>${T(c, "when")} · ${T(c, "place")}</span><span class="tag ${c.status}">${B(...STATUS[c.status])}</span></div><h3>${T(c, "title")}</h3><p>${T(c, "text")}</p></article>`;
const fArea = $("fArea"), fStatus = $("fStatus");
function opts(){
  const E = en();
  if (fArea) {
    const a = fArea.value || "all", s = fStatus.value || "all";
    fArea.innerHTML = Object.entries(AREAS).map(([k, v]) => `<option value="${k}">${E ? v[1] : v[0]}</option>`).join("");
    fStatus.innerHTML = Object.entries(STATUS).map(([k, v]) => `<option value="${k}">${E ? v[1] : v[0]}</option>`).join("");
    fArea.value = a; fStatus.value = s;
  }
  const ra = $("r-area");
  if (ra) { const v = ra.value; ra.innerHTML = Object.entries(AREAS).slice(1).map(([k, x]) => `<option value="${k}">${E ? x[1] : x[0]}</option>`).join("") + `<option value="other">${E ? "Other" : "अन्य"}</option>`; if (v) ra.value = v; }
  const jj = $("j-job");
  if (jj) { const v = jj.value; jj.innerHTML = [["मज़दूर / कर्मचारी","Worker / employee"],["शिक्षक","Teacher"],["भूतपूर्व सैनिक","Ex-serviceman"],["आंगनवाड़ी कार्यकर्ता","Anganwadi worker"],["किसान","Farmer"],["छात्र","Student"],["अन्य","Other"]].map((o, i) => `<option value="${i}">${E ? o[1] : o[0]}</option>`).join(""); if (v) jj.value = v; }
}
function grid(){
  if (!$("grid")) return;
  const a = fArea.value, s = fStatus.value;
  const list = CAMPS.filter(c => (a === "all" || c.area === a) && (s === "all" || c.status === s));
  $("grid").innerHTML = list.length ? list.map(card).join("") : `<p class="empty">${B("इस छँटाई में कोई अभियान नहीं।", "No campaigns match these filters.")}</p>`;
}
if (fArea) { fArea.addEventListener("change", grid); fStatus.addEventListener("change", grid); }
if ($("latest")) $("latest").innerHTML = CAMPS.slice(0, 4).map(card).join("");

/* ---------- story ---------- */
const TL = [["2014","सभावाला विद्यालय","Sabhawala school","विद्यालय उच्चीकरण के लिए पहला दर्ज ज्ञापन।","First documented memorandum, to upgrade the school."],["2015","SADA और खाद्य सुरक्षा","SADA and food security","निर्माण प्रतिबंधों का विरोध, खाद्य सुरक्षा पदयात्रा, सिडकुल भूमि पर जाँच की माँग।","Protest against building curbs, a food-security march, an inquiry demanded into SIDCUL land."],["2016","दिव्यांग पेंशन","Disability pension","माँग के बाद पेंशन ₹800 से ₹2,000।","Pension raised from ₹800 to ₹2,000 after the demand."],["2018–20","RTI से जाँच","Inquiries through RTI","खनन RTI और UJVNL नियुक्तियों पर जाँच के निर्देश।","Inquiries directed on quarrying and UJVNL appointments."],["2021–23","राज्य के मुद्दे","State issues","आंदोलनकारी आरक्षण पर CM से भेंट; 26 थानों के उन्नयन का प्रस्ताव।","Met the CM on agitator reservation; a proposal to upgrade 26 police stations."],["2026","समान वेतन और अतिथि शिक्षक","Equal pay and guest teachers","UPCL का समान वेतन आदेश; 21 दिसंबर को अतिथि शिक्षकों का मानदेय ₹35,000।","UPCL's equal-pay order; on 21 December guest teachers' pay rose to ₹35,000."]];
if ($("tl")) $("tl").innerHTML = TL.map(t => `<div><b>${t[0]}</b><h4>${B(t[1], t[2])}</h4><p>${B(t[3], t[4])}</p></div>`).join("");

/* ---------- news ---------- */
if ($("newsList")) $("newsList").innerHTML = D.NEWS.slice().sort(byDate).map(n => {
  const inner = `<span class="d">${T(n, "when")}</span><h4>${T(n, "title")}</h4><span class="src">${T(n, "src")}${n.url ? " ↗" : ""}</span>`;
  return n.url ? `<a href="${esc(n.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div>${inner}</div>`;
}).join("");

/* ---------- gallery: 8 per page ---------- */
const PER = 8; let galPage = 0;
const camIcon = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
function gallery(scroll){
  if (!$("gal")) return;
  const G = D.GALLERY, pages = Math.max(1, Math.ceil(G.length / PER));
  galPage = Math.max(0, Math.min(galPage, pages - 1));
  $("gal").innerHTML = G.slice(galPage * PER, galPage * PER + PER).map(g => `<article class="tile"><div class="ph">${g.img ? `<img src="assets/gallery/${esc(g.img)}" alt="${esc(g.hi.title)}" loading="lazy">` : `<span class="ic">${camIcon}${B("फ़ोटो जल्द", "Photo coming")}</span>`}</div><div class="tx">${g.hi.when ? `<span class="dt">${T(g, "when")}</span>` : ""}<h3>${T(g, "title")}</h3><p>${T(g, "text")}</p></div></article>`).join("");
  const E = en();
  let h = `<button type="button" data-p="${galPage - 1}" ${galPage === 0 ? "disabled" : ""}>${E ? "← Previous" : "← पिछला"}</button>`;
  for (let i = 0; i < pages; i++) h += `<button type="button" data-p="${i}" ${i === galPage ? 'aria-current="page"' : ""} aria-label="${E ? "Page" : "पेज"} ${i + 1}">${i + 1}</button>`;
  h += `<button type="button" data-p="${galPage + 1}" ${galPage === pages - 1 ? "disabled" : ""}>${E ? "Next →" : "अगला →"}</button>`;
  $("pager").innerHTML = h;
  if (scroll) $("gallery").scrollIntoView({ block: "start" });
}
if ($("pager")) $("pager").addEventListener("click", e => { const b = e.target.closest("button"); if (!b || b.disabled) return; galPage = +b.dataset.p; gallery(true); });

/* ---------- contact ---------- */
const IG = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';
const FB = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V7c0-.8.5-1 .9-1H17V2.5h-3C10.9 2.5 10 4.8 10 7v1.5H7.5V12H10v9.5h4V12h2.8l.4-3.5z"/></svg>';
if ($("contactList")) {
  const soon = B("जल्द जोड़ा जाएगा", "To be added");
  const tel = D.PHONE.replace(/[^+\d]/g, "");
  $("contactList").innerHTML = [
    ["पता", "Address", B("हॉस्पिटल रोड, विकासनगर, देहरादून, उत्तराखंड", "Hospital Road, Vikasnagar, Dehradun, Uttarakhand")],
    ["फ़ोन", "Phone", D.PHONE ? `<a class="big" href="tel:${esc(tel)}">${esc(D.PHONE)}</a>` : soon],
    ["ईमेल", "Email", D.EMAIL ? `<a href="mailto:${esc(D.EMAIL)}">${esc(D.EMAIL)}</a>` : soon],
    ["कार्यालय समय", "Office hours", D.HOURS ? esc(D.HOURS) : soon],
    ["सोशल मीडिया", "Social media", `<span class="soc"><a href="${D.INSTAGRAM}" target="_blank" rel="noopener">${IG}Instagram</a><a href="${D.FACEBOOK}" target="_blank" rel="noopener">${FB}Facebook</a></span>`]
  ].map(c => `<div><b>${B(c[0], c[1])}</b>${c[2]}</div>`).join("");
}
document.querySelectorAll(".fsoc").forEach(el => el.innerHTML = `<a href="${D.INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram">${IG}</a><a href="${D.FACEBOOK}" target="_blank" rel="noopener" aria-label="Facebook">${FB}</a>`);

/* ---------- forms: compose a WhatsApp message (no server needed) ---------- */
for (const f of [$("fReport"), $("fJoin")]) {
  if (!f) continue;
  f.addEventListener("submit", e => {
    e.preventDefault();
    const E = en(), d = new FormData(f), rep = f.dataset.kind === "report";
    const sel = id => { const s = $(id); return s.options[s.selectedIndex]?.text || ""; };
    const anon = rep && d.get("anon");
    const lines = rep
      ? [E ? "Issue report – Jan Sangharsh Morcha" : "शिकायत – जन संघर्ष मोर्चा", anon ? (E ? "Name: anonymous" : "नाम: गुमनाम") : `${E ? "Name" : "नाम"}: ${d.get("name") || "-"}`, anon ? "" : `${E ? "Mobile" : "मोबाइल"}: ${d.get("phone") || "-"}`, `${E ? "Village/ward" : "गाँव/वार्ड"}: ${d.get("village") || "-"}`, `${E ? "Tehsil" : "तहसील"}: ${d.get("tehsil") || "-"}`, `${E ? "Issue" : "मुद्दा"}: ${sel("r-area")}`, `${E ? "Details" : "विवरण"}: ${d.get("text") || "-"}`]
      : [E ? "Membership – Jan Sangharsh Morcha" : "सदस्यता – जन संघर्ष मोर्चा", `${E ? "Name" : "नाम"}: ${d.get("name")}`, `${E ? "Mobile" : "मोबाइल"}: ${d.get("phone")}`, `${E ? "Area" : "क्षेत्र"}: ${d.get("area") || "-"}`, `${E ? "Occupation" : "व्यवसाय"}: ${sel("j-job")}`, `${E ? "Issues" : "मुद्दे"}: ${d.get("text") || "-"}`];
    const msg = lines.filter(Boolean).join("\n");
    const out = $(rep ? "oReport" : "oJoin");
    out.className = "msg show";
    if (D.WHATSAPP) {
      const url = "https://wa.me/" + D.WHATSAPP + "?text=" + encodeURIComponent(msg);
      out.innerHTML = `<p>${B("व्हाट्सऐप खुल रहा है। न खुले तो यह बटन दबाएँ:", "Opening WhatsApp. If it doesn't open, use this button:")}</p><a class="btn red" href="${url}" target="_blank" rel="noopener">${B("व्हाट्सऐप खोलें", "Open WhatsApp")}</a>`;
      window.open(url, "_blank");
    } else {
      out.innerHTML = `<p>${B("अपना संदेश कॉपी करके मोर्चा कार्यालय को भेजें" + (D.PHONE ? " (" + esc(D.PHONE) + ")" : "") + ":", "Copy your message and send it to the Morcha office" + (D.PHONE ? " (" + esc(D.PHONE) + ")" : "") + ":")}</p><pre>${esc(msg)}</pre><button type="button" class="btn out">${B("कॉपी करें", "Copy")}</button>`;
      out.querySelector("button").addEventListener("click", ev => { navigator.clipboard?.writeText(msg).then(() => { ev.target.closest("button").innerHTML = B("कॉपी हो गया", "Copied"); }).catch(() => {}); });
    }
  });
}

/* ---------- "मोर्चा मित्र" mascot ----------
   Rises from the bottom after 5 s and says hi, then shows the latest news.
   Click: "जन संघर्ष मोर्चा ज़िंदाबाद!". Pick up and drop: says it, falls, lands and flexes. */
function botPick(){
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const items = [
    ...D.NEWS.map(n => ({ date: n.date, hi: n.hi.title, en: n.en.title, href: n.url || "news.html", ext: !!n.url })),
    ...CAMPS.filter(c => c.status !== "closed").map(c => ({ date: c.date, hi: c.hi.title + ": " + c.hi.text, en: c.en.title + ": " + c.en.text, href: "campaigns.html", ext: false, win: c.status === "done" }))
  ].sort(byDate);
  const fresh = items.filter(i => (today - new Date(i.date + "T00:00:00")) / 864e5 <= 45);
  if (fresh.length) return { ...fresh[0], label: ["आज की ख़बर", "Today's news"] };
  const wins = items.filter(i => i.win), pool = wins.length ? wins : items;
  return { ...pool[Math.floor(Math.random() * pool.length)], label: ["मोर्चा की जीत", "A Morcha win"] };
}
const bot = $("bot");
if (bot) {
  const face = $("botFace"), bubble = $("botSay");
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let closed = false; try { closed = sessionStorage.getItem("jsm-bot") === "closed"; } catch (e) {}
  let sayTimer, busy = false;
  const flash = (cls, ms) => { bot.classList.add(cls); setTimeout(() => bot.classList.remove(cls), ms); };
  function say(html, ms){
    clearTimeout(sayTimer);
    bubble.classList.remove("show");
    setTimeout(() => { bubble.innerHTML = html; bubble.classList.add("show"); }, 180);
    if (ms) sayTimer = setTimeout(() => bubble.classList.remove("show"), ms + 180);
  }
  function speak(text){
    try {
      if (!("speechSynthesis" in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "hi-IN"; u.rate = 1; u.pitch = 1.25;
      const v = speechSynthesis.getVoices().find(x => /hi[-_]IN/i.test(x.lang));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  const ZIND = () => { say(`<b class="big">${B("जन संघर्ष मोर्चा ज़िंदाबाद!", "Jan Sangharsh Morcha Zindabad!")}</b>`, 2600); speak("जन संघर्ष मोर्चा ज़िंदाबाद!"); flash("happy", 1600); };

  /* blinking and little expressions */
  (function life(){
    if (still) return;
    setTimeout(() => {
      const r = Math.random();
      if (busy) {} else if (r < .62) flash("blink", 140);
      else if (r < .78) { flash("blink", 130); setTimeout(() => flash("blink", 130), 260); }
      else if (r < .9) flash("wink", 380);
      else flash("happy", 1400);
      life();
    }, 2200 + Math.random() * 2600);
  })();

  /* arrival */
  $("botClose").addEventListener("click", e => { e.stopPropagation(); bot.classList.remove("in"); bubble.classList.remove("show"); try { sessionStorage.setItem("jsm-bot", "closed"); } catch (e2) {} });
  if (!closed) (async () => {
    await wait(5000);
    bot.classList.add("in");
    await wait(750);
    flash("happy", 1500);
    say(`<b class="big">${B("हाय!", "Hi!")}</b> ${B("मैं मोर्चा मित्र हूँ।", "I'm Morcha Mitra.")}`, 2000);
    await wait(2600);
    const n = botPick();
    say(`<span class="lbl">${B(...n.label)}</span><span class="nw">${B(esc(n.hi), esc(n.en))}</span><a href="${esc(n.href)}"${n.ext ? ' target="_blank" rel="noopener"' : ""}>${B("पूरी ख़बर पढ़ें →", "Read more →")}</a>`, 0);
  })();

  /* click, pick up, drop */
  let down = null, dragging = false, offX = 0, offY = 0;
  const side = () => bot.classList.toggle("lefty", bot.getBoundingClientRect().left + 56 < innerWidth / 2);
  face.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    down = { x: e.clientX, y: e.clientY };
    const r = bot.getBoundingClientRect(); offX = e.clientX - r.left; offY = e.clientY - r.top;
    face.setPointerCapture(e.pointerId);
  });
  face.addEventListener("pointermove", e => {
    if (!down) return;
    if (!dragging && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) {
      dragging = true; busy = true;
      const r = bot.getBoundingClientRect();
      bot.classList.add("free", "carry"); bot.classList.remove("idle", "flex", "falling");
      Object.assign(bot.style, { left: r.left + "px", top: r.top + "px", right: "auto", bottom: "auto", transform: "none" });
      ZIND();
    }
    if (dragging) {
      const x = Math.max(0, Math.min(innerWidth - bot.offsetWidth, e.clientX - offX));
      const y = Math.max(0, Math.min(innerHeight - bot.offsetHeight, e.clientY - offY));
      bot.style.left = x + "px"; bot.style.top = y + "px"; side();
    }
  });
  const release = () => {
    if (!down) return;
    const was = dragging; down = null; dragging = false;
    if (!was) { flash("jump", 500); ZIND(); return; }
    bot.classList.remove("carry");
    const ground = innerHeight - bot.offsetHeight - 14;
    void bot.offsetWidth;
    bot.classList.remove("free"); bot.classList.add("falling");
    bot.style.top = ground + "px";
    setTimeout(() => {
      bot.classList.remove("falling"); bot.classList.add("free");
      flash("land", 330);
      setTimeout(() => {
        bot.classList.add("flex");
        say(`<b class="big">💪 ${B("दम है!", "Strong!")}</b>`, 1800);
        setTimeout(() => { bot.classList.remove("flex"); bot.classList.add("idle"); busy = false; }, 2200);
      }, 330);
    }, 560);
  };
  face.addEventListener("pointerup", release);
  face.addEventListener("pointercancel", release);
  face.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flash("jump", 500); ZIND(); } });
  addEventListener("resize", () => { if (bot.style.top) { bot.style.top = Math.min(parseFloat(bot.style.top), innerHeight - bot.offsetHeight - 14) + "px"; bot.style.left = Math.min(parseFloat(bot.style.left), innerWidth - bot.offsetWidth) + "px"; } });
}

/* gentle reveal of sections on scroll */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("seen"); io.unobserve(x.target); } }), { threshold: .12 });
  document.querySelectorAll("main section:not(:first-child) .wrap").forEach(el => { el.classList.add("reveal"); io.observe(el); });
}

/* ---------- theme ---------- */
const themeBtn = $("theme");
function syncTheme(){ const d = document.documentElement.dataset.theme === "dark"; themeBtn.setAttribute("aria-pressed", d); themeBtn.setAttribute("aria-label", d ? "Light mode" : "Dark mode"); }
themeBtn.addEventListener("click", () => { const d = document.documentElement.dataset.theme !== "dark"; if (d) document.documentElement.dataset.theme = "dark"; else delete document.documentElement.dataset.theme; try { localStorage.setItem("jsm-theme", d ? "dark" : "light"); } catch (e) {} syncTheme(); });
syncTheme();

/* ---------- language + menu ---------- */
const langBtn = $("lang");
function setLang(E){
  document.body.classList.toggle("en", E);
  document.documentElement.lang = E ? "en" : "hi";
  langBtn.textContent = E ? "हिं" : "EN";
  langBtn.setAttribute("aria-pressed", E);
  try { localStorage.setItem("jsm-lang", E ? "en" : "hi"); } catch (e) {}
  opts(); grid(); gallery();
}
langBtn.addEventListener("click", () => setLang(!en()));
let saved = null; try { saved = localStorage.getItem("jsm-lang"); } catch (e) {}
setLang(saved === "en");
const nav = $("nav"), burger = $("burger");
burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
}
