// EDIT: words that rotate on the home screen
const words = ["Java", "HTML", "DSA", "new ideas"];

const root = document.documentElement;
root.classList.add("js");

// 1. Theme: Light, Dark or System
const themeBtn = document.getElementById("theme-btn");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const modes = ["system", "light", "dark"];
let mode = "system";
try { mode = localStorage.getItem("theme") || "system"; } catch (e) {}

function applyTheme() {
  const dark = mode === "dark" || (mode === "system" && systemDark.matches);
  root.dataset.theme = dark ? "dark" : "light";
  themeBtn.textContent = "Theme: " + mode;
}
themeBtn.addEventListener("click", function () {
  mode = modes[(modes.indexOf(mode) + 1) % modes.length];
  try { localStorage.setItem("theme", mode); } catch (e) {}
  applyTheme();
});
systemDark.addEventListener("change", applyTheme);
applyTheme();

// 2. Rotating word
const rotate = document.getElementById("rotate");
let i = 0;
setInterval(function () {
  i = (i + 1) % words.length;
  rotate.textContent = words[i];
  rotate.classList.remove("swap");
  void rotate.offsetWidth; // restarts the animation
  rotate.classList.add("swap");
}, 2000);

// 3. Colour that follows the cursor
const cursor = document.querySelector(".cursor");
document.addEventListener("pointermove", function (e) {
  if (e.pointerType !== "mouse") return;
  cursor.style.opacity = 1;
  cursor.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
  cursor.classList.toggle("big-dot", !!e.target.closest("a, button, .w, li"));
  document.querySelectorAll(".glow").forEach(function (box) {
    const r = box.getBoundingClientRect();
    box.style.setProperty("--x", e.clientX - r.left + "px");
    box.style.setProperty("--y", e.clientY - r.top + "px");
  });
});

// 4. Scroll progress bar
const bar = document.querySelector(".progress");
window.addEventListener("scroll", function () {
  const max = root.scrollHeight - window.innerHeight;
  bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
});

// 5. Sections appear while scrolling
const watcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(function (s) { watcher.observe(s); });

// 6. Contact form
const form = document.querySelector("form");
const statusText = document.getElementById("status");
form.addEventListener("submit", async function (e) {
  e.preventDefault();
  if (form.action.includes("YOUR_FORM_ID")) {
    statusText.textContent = "The form is not connected yet.";
    return;
  }
  statusText.textContent = "Sending...";
  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    if (!res.ok) throw new Error();
    form.reset();
    statusText.textContent = "Thanks! Your message was sent.";
  } catch (err) {
    statusText.textContent = "Could not send. Please try again.";
  }
});