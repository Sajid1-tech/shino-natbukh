// ميزة: اطبخ بالموجود
S.have = S.have || [];
const base = k => k.replace(/ \(.*\)/, "");
const oldDraw = draw;
draw = function () {
  oldDraw();
  document.querySelector("nav").insertAdjacentHTML("beforeend",
    `<button class="${S.tab == 4 ? "on" : ""}" onclick="S.tab=4;draw()">الموجود</button>`);
  if (S.tab != 4) return;
  const all = [...new Set(M.flatMap(m => Object.keys(m[3]).map(base)))];
  const found = M.map((m, i) => {
    const need = Object.keys(m[3]).map(base);
    const miss = need.filter(x => !S.have.includes(x));
    return { i, miss, got: need.length - miss.length };
  }).filter(r => r.got)
    .sort((a, b) => a.miss.length - b.miss.length || b.got - a.got)
    .slice(0, 5);
  document.getElementById("view").innerHTML =
    `<h2>شنو عندك بالبيت؟</h2><p>` +
    all.map(x => `<button class="${S.have.includes(x) ? "on" : ""}" onclick="pick(this.textContent)">${x}</button> `).join("") +
    `</p>` +
    found.map(r => `<div class="row"><div><b>${M[r.i][0]}</b><small>${r.miss.length ? "ينقصك: " + r.miss.join("، ") : "كل المكونات عندك"}</small></div><button onclick="cook(${r.i})">اطبخها</button></div>`).join("");
};
function pick(x) {
  S.have = S.have.includes(x) ? S.have.filter(y => y != x) : [...S.have, x];
  draw();
}
function cook(i) {
  S.plan[(new Date().getDay() + 1) % 7] = i;
  S.tab = 0;
  draw();
}
draw();
