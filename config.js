// ===== ハリラボ の連絡先 =====
// ここだけ書きかえれば、全部のページに反映されます。
// （ ）で囲まれた部分は、まだ決まっていない仮の文字です。決まったら書きかえてください。
const SITE = {
  nameJa: "ハリラボ",
  nameEn: "Harii Lab",
  email: "harii.applab@gmail.com",
  addressJa: "〒530-0001 大阪府大阪市北区梅田1丁目1番3号 大阪駅前第3ビル11階2号室",
  addressEn: "Room 2, 11F, Osaka Ekimae Dai-3 Bldg., 1-1-3 Umeda, Kita-ku, Osaka 530-0001, Japan",
  phone: "090-3453-9102",
  business: "スマートフォンアプリの企画・開発・販売"
};

// ===== ここから下は書きかえなくて大丈夫です =====
document.querySelectorAll("[data-site]").forEach(function (el) {
  var key = el.getAttribute("data-site");
  var val = SITE[key] || "";
  var todo = /^[（(]/.test(val);
  if (key === "email" && !todo) {
    var a = document.createElement("a");
    a.href = "mailto:" + val;
    a.textContent = val;
    el.replaceChildren(a);
  } else {
    el.textContent = val;
  }
  if (todo) el.classList.add("todo");
});
document.querySelectorAll("[data-year]").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
