"use strict";
/* Xgo Satellite Observatory Guide — structural + pure-logic tests. Run: node test.js */
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");

let pass = 0, fail = 0;
function ok(cond, name) {
  if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); }
}
function has(s, name) { ok(html.includes(s), name || ("has: " + s.slice(0, 60))); }
function hasnt(s, name) { ok(!html.includes(s), name || ("hasnt: " + s.slice(0, 60))); }
function near(a, b, eps, name) { ok(Math.abs(a - b) <= (eps || 1e-9), name + " (" + a + " ≈ " + b + ")"); }

/* ---- package files ---- */
["index.html", "README.md", "test.js", "LICENSE", "CODEOWNERS", "CONTRIBUTING.md",
 "BRANCH-PROTECTION.md", "CODE_OF_CONDUCT.md", "icon.webp"].forEach(f =>
  ok(fs.existsSync(path.join(dir, f)), "file exists: " + f));
ok(fs.readdirSync(dir).length === 9, "exactly 9 files in package");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0, 4).toString() === "RIFF" && icon.slice(8, 12).toString() === "WEBP", "icon.webp is a WebP");
ok(icon.length > 2000 && icon.length < 40000, "icon.webp compressed size sane: " + icon.length);
const lic = fs.readFileSync(path.join(dir, "LICENSE"), "utf8");
ok(lic.includes("All Rights Reserved") && lic.includes("Joel Garland"), "licence All Rights Reserved");
const contrib = fs.readFileSync(path.join(dir, "CONTRIBUTING.md"), "utf8");
ok(/ask first/i.test(contrib) && /pull request only/i.test(contrib) && /moelzy merges/i.test(contrib),
  "contributing ask-first/PR-only/moelzy merges");

/* ---- identity / style conventions ---- */
has('lang="en-AU"', "en-AU");
has("Xgo Satellite Observatory Guide", "app name");
has("v1000.0", "version v1000.0");
has("A$20/month", "price A$20/month");
has("By Joel Garland", "byline");
has("font-size:15.5px", "15.5px base font");
has("font-size:15px", "15px phone font");
has("font-weight:500", "weight 500");
has("line-height:1.55", "line-height 1.55");
has("nav.rail", "left icon rail");
has("overflow-y:auto", "rail scrolls");
has("radial-gradient(1.5px 1.5px", "nebula star sparkles on rail buttons");
has("perspective:520px", "3D rail perspective");
has("railPopIn", "rail 3D pop-in");
has("xgo-watermark", "big watermark");
has("opacity:.30", "watermark transparent");
has("AI-generated illustration", "icon labelled AI-generated");
has("data:image/webp;base64,", "icon embedded base64");
ok((html.match(/data:image\/webp;base64,/g) || []).length >= 3, "favicon + touch icon + watermark embedded");
has('rel="icon"', "favicon link");
has("prefers-reduced-motion", "reduced motion CSS");
has("prefers-reduced-motion: reduce", "reduced motion JS check");
has('aria-label="Sections"', "rail aria label");
ok((html.match(/aria-label=/g) || []).length >= 15, "plenty of aria labels");
has("How it works — picture guide", "guide picture diagram heading");
has("step flow", "guide diagram labelled");
["1 · Explore", "2 · Learn", "3 · Plan", "4 · Log it"].forEach(s => has(s, "guide step: " + s));
has("figcaption", "diagram honest caption");
has("Orbit types around Earth", "orbit diagram title");
["LEO", "MEO", "GEO", "Polar / SSO", "not to scale"].forEach(s => has(s, "orbit diagram label: " + s));

/* ---- sections & controls ---- */
["sky", "catalogue", "orbits", "planner", "log", "quiz", "guide"].forEach(id => {
  has('id="page-' + id + '"', "page: " + id);
  has('data-go="' + id + '"', "rail button: " + id);
});
["zoomIn", "zoomOut", "zoomReset", "pauseBtn", "speedBtn", "zoomRead", "trackSelect",
 "trackBtn", "untrackBtn", "skyReadout", "satGrid", "satDetail", "detailTrack",
 "checkList", "checkReset", "passName", "passWhen", "passDir", "passElev", "passDur",
 "passSource", "passAdd", "passList", "logName", "logWhen", "logWhere", "logBright",
 "logNotes", "logAdd", "logCancelEdit", "logSearch", "logList", "exportJson",
 "exportCsv", "copyExport", "exportText", "logClear", "quizBox", "quizRestart"]
 .forEach(id => has('id="' + id + '"', "control #" + id));
has('id="sky"', "sky canvas");
has("requestAnimationFrame", "animation loop");
has("pointerdown", "drag pan");
has("pointermove", "pointer move");
has("pinchD", "pinch zoom");
has('"wheel"', "wheel zoom");
has("dblclick", "double-tap zoom");
has("touch-action:none", "canvas touch-action none");
has("localStorage", "localStorage persistence");
["xgo-sat-passes", "xgo-sat-log", "xgo-sat-checklist", "xgo-sat-best-quiz"]
 .forEach(k => has(k, "storage key " + k));
has("createObjectURL", "export download");
has("clipboard", "copy export");

/* ---- honest limits / safety ---- */
["SIMULATED", "not</b> live tracking", "no real satellite positions", "no SDR or radio signals",
 "controls no hardware", "NASA Spot the Station", "no external links",
 "Never intercept private communications", "entered by you", "Preview before going live",
 "not a scale model", "Rounded general figures"]
 .forEach(s => has(s, "honest: " + s.slice(0, 44)));
["live tracking now", "real-time positions", "how to intercept", "decode private",
 "guaranteed sighting", "official NASA app", "listen to any satellite"]
 .forEach(s => hasnt(s, "no fake claim: " + s));
hasnt("http://", "no http URLs (offline)");
ok(!html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""').includes("https://"), "no https URLs except Stripe/PayPal subscription links (offline)");
hasnt("fetch(", "no network fetch");
hasnt("XMLHttpRequest", "no XHR");
hasnt("<iframe", "no iframes");
hasnt("getUserMedia", "no camera/mic");
ok(readme.includes("not live tracking"), "readme honest simulated");
ok(readme.includes("No SDR"), "readme honest no SDR");
ok(readme.includes("Preview before going live"), "readme preview note");
ok(readme.includes("A$20/month") && readme.includes("v1000.0"), "readme price+version");
ok(readme.includes("Step by step"), "readme step by step");
ok(readme.includes("AI-generated illustration"), "readme icon note");

/* ---- pure logic ---- */
const m = html.match(/\/\*LOGIC-START\*\/([\s\S]*?)\/\*LOGIC-END\*\//);
ok(!!m, "logic block present");
const L = new Function(m[1] + `
  return {SIM_SATS,CHECKLIST,QUIZ,clamp,clampZoom,orbitPos,orbitRingPoint,cleanText,
    cleanLogEntry,validateLogEntry,cleanPass,validatePass,elevationLabel,minutesUntil,
    formatCountdown,sortByWhenDesc,sortByWhenAsc,filterLog,csvEscape,logToCsv,
    quizScore,quizVerdict,checklistProgress,findSat,formatAlt,formatPeriod};`)();

/* catalogue data */
ok(L.SIM_SATS.length === 6, "6 simulated satellites");
["iss", "weather", "gps", "starlink", "geo", "earthobs"].forEach(id =>
  ok(!!L.findSat(id), "satellite present: " + id));
ok(L.findSat("nope") === null, "findSat unknown -> null");
L.SIM_SATS.forEach(s => {
  ok(s.name.includes("(simulated)"), s.id + " labelled simulated");
  ok(s.altKm > 0 && s.periodMin > 0 && s.radius > 0, s.id + " positive orbit figures");
  ok(s.detail.length > 60 && s.see.length > 10, s.id + " has detail + spotting note");
});
ok(L.findSat("iss").altKm === 420 && L.findSat("iss").periodMin === 93, "ISS general figures");
ok(L.findSat("geo").periodMin === 1436, "GEO one-day period");
ok(L.findSat("gps").orbit === "MEO", "GPS in MEO");
ok(new Set(L.SIM_SATS.map(s => s.id)).size === 6, "satellite ids unique");

/* orbit maths */
let p = L.orbitPos(0, 100, 0, 1); near(p.x, 100, 1e-9, "orbitPos angle0 x"); near(p.y, 0, 1e-9, "orbitPos angle0 y");
p = L.orbitPos(Math.PI / 2, 100, 0, 0.5); near(p.x, 0, 1e-9, "orbitPos top x"); near(p.y, 50, 1e-9, "orbitPos squash y");
p = L.orbitPos(Math.PI, 100, 0, 1); near(p.x, -100, 1e-9, "orbitPos half lap x");
p = L.orbitPos(0, 100, Math.PI / 2, 1); near(p.x, 0, 1e-9, "orbitPos tilt90 x"); near(p.y, 100, 1e-9, "orbitPos tilt90 y");
const r0 = L.orbitRingPoint(0, 120, 0.3, 0.6), r1 = L.orbitRingPoint(1, 120, 0.3, 0.6);
near(r0.x, r1.x, 1e-9, "ring closes x"); near(r0.y, r1.y, 1e-9, "ring closes y");
L.SIM_SATS.forEach(s => {
  const q = L.orbitPos(1.234, s.radius, s.tilt, s.squash);
  ok(isFinite(q.x) && isFinite(q.y), s.id + " orbit position finite");
  ok(Math.hypot(q.x, q.y) <= s.radius + 1e-6, s.id + " position within ring radius");
});
ok(L.clampZoom(0.1) === 0.45, "zoom clamped low");
ok(L.clampZoom(99) === 3.2, "zoom clamped high");
ok(L.clampZoom(1.5) === 1.5, "zoom passes through");
ok(L.clampZoom("junk") === 0.45, "zoom junk -> min");
ok(L.clamp(5, 0, 10) === 5 && L.clamp(-1, 0, 10) === 0 && L.clamp(11, 0, 10) === 10, "clamp basic");

/* cleaning + log validation */
ok(L.cleanText("  a   b\n c ", 50) === "a b c", "cleanText collapses space");
ok(L.cleanText("abcdef", 3) === "abc", "cleanText truncates");
ok(L.cleanText(null, 5) === "", "cleanText null");
let e = L.cleanLogEntry({ name: "  ISS ", when: "2026-12-28T20:30", where: " Yard ", bright: "Loud", notes: " hi " });
ok(e.name === "ISS" && e.where === "Yard" && e.notes === "hi", "cleanLogEntry trims");
ok(e.bright === "Clear", "cleanLogEntry bad brightness -> Clear");
ok(L.cleanLogEntry({ bright: "Flare" }).bright === "Flare", "cleanLogEntry keeps Flare");
ok(!!e.id, "cleanLogEntry assigns id");
ok(L.validateLogEntry({ name: "ISS", when: "2026-12-28T20:30" }).ok, "valid log entry ok");
ok(!L.validateLogEntry({ name: "", when: "2026-12-28T20:30" }).ok, "log entry needs name");
ok(!L.validateLogEntry({ name: "ISS", when: "not-a-date" }).ok, "log entry needs valid date");
ok(L.validateLogEntry({}).errors.length === 2, "log entry reports both errors");

/* pass planner logic */
let vp = L.validatePass({ name: "ISS pass", when: "2026-12-29T20:00", elev: 120, dur: 99 });
ok(vp.ok && vp.pass.elev === 90 && vp.pass.dur === 60, "pass elev/dur clamped");
ok(!L.validatePass({ name: "", when: "2026-12-29T20:00" }).ok, "pass needs name");
ok(!L.validatePass({ name: "x", when: "" }).ok, "pass needs time");
ok(L.elevationLabel(75).includes("Excellent"), "elevation excellent");
ok(L.elevationLabel(45).includes("Great"), "elevation great");
ok(L.elevationLabel(30).includes("Good"), "elevation good");
ok(L.elevationLabel(15).includes("Low"), "elevation low");
ok(L.elevationLabel(3).includes("Very low"), "elevation very low");
const now = Date.parse("2026-12-28T12:00:00");
ok(L.minutesUntil("2026-12-28T13:30:00", now) === 90, "minutesUntil future");
ok(L.minutesUntil("2026-12-28T11:00:00", now) === -60, "minutesUntil past");
ok(L.minutesUntil("junk", now) === null, "minutesUntil junk null");
ok(L.formatCountdown(0).includes("due now"), "countdown due now");
ok(L.formatCountdown(45) === "in 45 minutes", "countdown minutes");
ok(L.formatCountdown(61) === "in 1 hour, 1 minute", "countdown hour+minute");
ok(L.formatCountdown(1500) === "in 1 day, 1 hour", "countdown day+hour");
ok(L.formatCountdown(-90) === "1 hour, 30 minutes ago", "countdown past");
ok(L.formatCountdown(null) === "time unknown", "countdown null");

/* sorting / filtering / CSV */
const sample = [
  { id: "1", name: "ISS", when: "2026-12-20T20:00", where: "Coolum", bright: "Very bright", notes: "fast, bright" },
  { id: "2", name: "Starlink train", when: "2026-12-27T19:40", where: "Beach", bright: "Clear", notes: "line of \"lights\"" },
  { id: "3", name: "ISS", when: "2026-12-25T04:50", where: "Coolum", bright: "Faint", notes: "" }
];
ok(L.sortByWhenDesc(sample)[0].id === "2", "sort desc newest first");
ok(L.sortByWhenAsc(sample)[0].id === "1", "sort asc oldest first");
ok(sample[0].id === "1", "sort does not mutate input");
ok(L.filterLog(sample, "iss").length === 2, "filter by name");
ok(L.filterLog(sample, "coolum").length === 2, "filter by place");
ok(L.filterLog(sample, "").length === 3, "filter empty -> all");
ok(L.filterLog(sample, "zzz").length === 0, "filter no match");
ok(L.csvEscape("plain") === "plain", "csv plain");
ok(L.csvEscape("a,b") === '"a,b"', "csv comma quoted");
ok(L.csvEscape('say "hi"') === '"say ""hi"""', "csv quotes doubled");
const csv = L.logToCsv(sample);
ok(csv.split("\n")[0] === "name,when,where,brightness,notes", "csv header");
ok(csv.split("\n").length === 4, "csv row count");
ok(csv.includes('"fast, bright"'), "csv escapes notes comma");
ok(L.logToCsv([]) === "name,when,where,brightness,notes", "csv empty log header only");

/* quiz + checklist */
ok(L.QUIZ.length === 8, "8 quiz questions");
L.QUIZ.forEach((q, i) => {
  ok(q.opts.length === 4, "quiz Q" + (i + 1) + " has 4 options");
  ok(q.a >= 0 && q.a < 4, "quiz Q" + (i + 1) + " answer in range");
  ok(q.why.length > 10, "quiz Q" + (i + 1) + " has explanation");
});
let allRight = L.QUIZ.map(q => q.a);
let s = L.quizScore(allRight);
ok(s.right === 8 && s.pct === 100 && s.complete, "quiz all right");
s = L.quizScore(L.QUIZ.map(q => (q.a + 1) % 4));
ok(s.right === 0 && s.pct === 0 && s.complete, "quiz all wrong");
s = L.quizScore([L.QUIZ[0].a, null, null, null, null, null, null, null]);
ok(s.right === 1 && s.answered === 1 && !s.complete, "quiz partial");
ok(L.quizVerdict(100).includes("Perfect"), "verdict perfect");
ok(L.quizVerdict(80).includes("Great"), "verdict great");
ok(L.quizVerdict(50).includes("Good start"), "verdict good start");
ok(L.quizVerdict(10).includes("Keep exploring"), "verdict keep exploring");
ok(L.CHECKLIST.length === 7, "7 checklist steps");
ok(L.CHECKLIST[0].includes("NASA Spot the Station"), "checklist starts with official source");
let cp = L.checklistProgress([true, true, false]);
ok(cp.done === 2 && cp.total === 7 && cp.pct === 29 && !cp.complete, "checklist progress partial");
cp = L.checklistProgress(L.CHECKLIST.map(() => true));
ok(cp.complete && cp.pct === 100, "checklist complete");
cp = L.checklistProgress([]);
ok(cp.done === 0 && cp.pct === 0, "checklist empty");

/* formatting */
ok(L.formatAlt(35786) === "35,786 km", "formatAlt thousands");
ok(L.formatAlt(420) === "420 km", "formatAlt small");
ok(L.formatPeriod(93) === "93 minutes", "formatPeriod minutes");
ok(L.formatPeriod(718) === "12 hours", "formatPeriod hours");
ok(L.formatPeriod(1436) === "24 hours", "formatPeriod GEO day");

console.log("\n" + pass + " passed, " + fail + " failed (" + (pass + fail) + " checks)");
process.exit(fail ? 1 : 0);
