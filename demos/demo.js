(function () {
  const q = new URLSearchParams(location.search), AR = q.get("lang") === "ar";
  document.documentElement.lang = AR ? "ar" : "en";
  document.documentElement.dir = AR ? "rtl" : "ltr";
  const t = (p) => p[AR ? 1 : 0];
  const SAR = (n) => (AR ? n + " ر.س" : "SAR " + n);
  const I = (icon, cat, name, text, price) => ({ icon, cat, name, text, price });

  const SITES = {
    restaurant: {
      brand: ["Saffron Table", "مائدة الزعفران"], head: ["Dinner worth staying for.", "عشاء يستحق البقاء."],
      sub: ["A living menu, an order basket and table reservations.", "قائمة تفاعلية وسلة طلبات وحجز طاولات."],
      list: ["Menu", "القائمة"], add: ["Add", "أضف"], basket: ["Your order", "طلبك"], book: ["Reserve a table", "احجز طاولة"],
      cats: [["Starters", "المقبلات"], ["Grill", "المشاوي"], ["Sweets", "الحلويات"]],
      items: [I("🥗", 0, ["Garden salad", "سلطة الحديقة"], ["Herbs, citrus and pomegranate.", "أعشاب وحمضيات ورمان."], 28), I("🍲", 0, ["Lentil soup", "شوربة عدس"], ["Slow cooked, with lemon.", "مطبوخة على مهل مع الليمون."], 22), I("🍖", 1, ["Lamb chops", "ريش غنم"], ["Open grill, saffron rice.", "على الفحم مع أرز بالزعفران."], 96), I("🍗", 1, ["Half chicken", "نصف دجاجة"], ["Marinated overnight.", "متبلة ليلة كاملة."], 54), I("🍮", 2, ["Saffron pudding", "مهلبية بالزعفران"], ["With pistachio.", "مع الفستق."], 26), I("🍰", 2, ["Date cake", "كيكة التمر"], ["Warm caramel sauce.", "مع صلصة الكراميل."], 30)],
      fields: [[["Guests", "عدد الأشخاص"], [["2", "2"], ["4", "4"], ["6", "6"], ["8", "8"]]], [["Day", "اليوم"], [["Today", "اليوم"], ["Tomorrow", "غداً"], ["Friday", "الجمعة"]]]],
      times: ["6:00", "7:30", "8:30", "10:00"],
    },
    gym: {
      brand: ["IRONPULSE", "نبض الحديد"], head: ["Train like it counts.", "تمرّن كأن كل مرة تهم."],
      sub: ["Pick a class, choose a membership and book your trial.", "اختر الحصة والاشتراك واحجز تجربتك."],
      list: ["Classes and plans", "الحصص والاشتراكات"], add: ["Choose", "اختر"], basket: ["Your picks", "اختياراتك"], book: ["Book a free trial", "احجز تجربة مجانية"],
      cats: [["Classes", "الحصص"], ["Memberships", "الاشتراكات"]],
      items: [I("🏋️", 0, ["Strength", "القوة"], ["Coached barbell sessions.", "تمارين أوزان مع مدرب."], 60), I("🥊", 0, ["Boxing", "الملاكمة"], ["Evening technique and pads.", "تقنيات مسائية."], 70), I("🚴", 0, ["Spin", "الدراجات"], ["45 minutes, loud music.", "45 دقيقة بإيقاع عالٍ."], 55), I("🥉", 1, ["Monthly", "شهري"], ["All gym floor access.", "دخول كامل للصالة."], 299), I("🥈", 1, ["Quarterly", "ربع سنوي"], ["Gym plus classes.", "الصالة مع الحصص."], 749), I("🥇", 1, ["Yearly", "سنوي"], ["Everything, plus a coach plan.", "كل شيء مع خطة مدرب."], 2499)],
      fields: [[["Goal", "الهدف"], [["Get stronger", "زيادة القوة"], ["Lose weight", "إنقاص الوزن"], ["Fitness", "اللياقة"]]], [["Day", "اليوم"], [["Sunday", "الأحد"], ["Tuesday", "الثلاثاء"], ["Thursday", "الخميس"]]]],
      times: ["6:00", "9:00", "5:00", "8:00"],
    },
    clinic: {
      brand: ["Lumen Dental", "لومن للأسنان"], head: ["A calmer way to the dentist.", "زيارة أهدأ لطبيب الأسنان."],
      sub: ["Browse treatments and book a time in under a minute.", "تصفح العلاجات واحجز موعدك في أقل من دقيقة."],
      list: ["Treatments", "العلاجات"], add: ["Select", "اختر"], basket: ["Your visit", "زيارتك"], book: ["Book a visit", "احجز موعداً"],
      cats: [["General", "عام"], ["Cosmetic", "تجميلي"], ["Children", "الأطفال"]],
      items: [I("🦷", 0, ["Check-up", "فحص"], ["Examination and advice.", "فحص ونصائح."], 120), I("🪥", 0, ["Cleaning", "تنظيف"], ["Scaling and polishing.", "إزالة الجير وتلميع."], 220), I("✨", 1, ["Whitening", "تبييض"], ["One in-clinic session.", "جلسة في العيادة."], 900), I("😁", 1, ["Veneer consult", "استشارة فينير"], ["Plan your new smile.", "خطط لابتسامتك."], 150), I("🧒", 2, ["Kids visit", "زيارة طفل"], ["Gentle and quick.", "لطيفة وسريعة."], 100), I("🛡️", 2, ["Sealants", "حشوات وقائية"], ["Protect new teeth.", "حماية الأسنان الجديدة."], 180)],
      fields: [[["Doctor", "الطبيب"], [["First available", "أول متاح"], ["General dentist", "طبيب عام"], ["Specialist", "أخصائي"]]], [["Day", "اليوم"], [["Sunday", "الأحد"], ["Monday", "الاثنين"], ["Wednesday", "الأربعاء"]]]],
      times: ["10:00", "11:30", "4:00", "6:30"],
    },
    store: {
      brand: ["Oud & Co.", "عود وشركاه"], head: ["Scents that stay with you.", "عطور تبقى معك."],
      sub: ["Collections, gift sets and a working cart.", "مجموعات وأطقم هدايا وسلة تعمل."],
      list: ["Shop", "المتجر"], add: ["Add to cart", "أضف للسلة"], basket: ["Your cart", "سلتك"], book: ["Checkout", "إتمام الطلب"],
      cats: [["Perfumes", "العطور"], ["Oud", "العود"], ["Gifts", "الهدايا"]],
      items: [I("🌹", 0, ["Rose Night", "ليلة ورد"], ["Rose, amber, vanilla.", "ورد وعنبر وفانيلا."], 240), I("🍋", 0, ["Citrus Day", "نهار حمضي"], ["Bright and light.", "منعش وخفيف."], 190), I("🪵", 1, ["Royal Oud", "عود ملكي"], ["Deep and warm.", "عميق ودافئ."], 480), I("🔥", 1, ["Bakhoor", "بخور"], ["For the home.", "للمنزل."], 130), I("🎁", 2, ["Gift box", "صندوق هدية"], ["Three small bottles.", "ثلاث زجاجات صغيرة."], 320), I("💝", 2, ["Wedding set", "طقم أفراح"], ["Wrapped and ready.", "مغلف وجاهز."], 650)],
      fields: [[["City", "المدينة"], [["Riyadh", "الرياض"], ["Jeddah", "جدة"], ["Dammam", "الدمام"]]], [["Payment", "الدفع"], [["Card", "بطاقة"], ["On delivery", "عند الاستلام"]]]],
      times: null,
    },
  };

  const S = SITES[document.body.dataset.site];
  const name = document.body.dataset.site;
  const picks = [];
  let cat = -1, time = "";
  const ask = `https://wa.me/966510847173?text=${encodeURIComponent((AR ? "مرحباً أكرم، أريد موقعاً مثل النموذج: " : "Hi Akram! I'd like a website like your demo: ") + S.brand[0])}`;
  const opts = (f) => `<label>${t(f[0])}</label><select>${f[1].map((o) => `<option>${t(o)}</option>`).join("")}</select>`;

  document.getElementById("app").innerHTML = `
    <div class="note"><span>${AR ? "نموذج تجريبي بمحتوى وأسعار افتراضية. لا يُرسل أو يُخصم شيء." : "Concept demo with sample content and prices. Nothing is sent or charged."}</span><a href="../../?lang=${AR ? "ar" : "en"}">${AR ? "العودة للأعمال" : "Back to portfolio"}</a></div>
    <div class="wrap">
      <nav><b>${t(S.brand)}</b><a href="#list">${t(S.list)}</a><a href="#book">${t(S.basket)} <span class="count" id="count">0</span></a><button class="lang" id="lang">${AR ? "English" : "العربية"}</button></nav>
      <header class="hero"><h1>${t(S.head)}</h1><p>${t(S.sub)}</p><a class="btn" href="#book">${t(S.book)}</a></header>
      <section id="list"><h2>${t(S.list)}</h2><div class="tabs" id="tabs"></div><div class="grid" id="grid"></div></section>
      <section id="book"><h2>${t(S.book)}</h2><div class="box">
        <div id="lines"></div><div class="total" id="total"></div>
        ${S.fields.map(opts).join("")}
        ${S.times ? `<label>${AR ? "الوقت" : "Time"}</label><div class="slots" id="slots">${S.times.map((x) => `<button type="button" class="tab" data-time="${x}">${x}</button>`).join("")}</div>` : ""}
        <p style="margin-top:20px"><button class="btn" id="go">${t(S.book)}</button></p><div id="result" role="status"></div>
      </div></section>
    </div>
    <footer><p>${AR ? "تصميم تجريبي من أكرم عمارة" : "A concept design by Akram Emara"}</p><a class="btn" href="${ask}" target="_blank" rel="noopener">${AR ? "أريد موقعاً مثل هذا" : "I want a site like this"}</a></footer>`;

  const $ = (id) => document.getElementById(id);
  function list() {
    $("tabs").innerHTML = [[ "All", "الكل" ], ...S.cats].map((c, i) => `<button class="tab${cat === i - 1 ? " on" : ""}" data-cat="${i - 1}">${t(c)}</button>`).join("");
    $("grid").innerHTML = S.items.map((x, i) => (cat < 0 || x.cat === cat) ? `<article class="card"><i>${x.icon}</i><h3>${t(x.name)}</h3><p>${t(x.text)}</p><div class="row"><strong>${SAR(x.price)}</strong><button class="btn" data-add="${i}">${t(S.add)}</button></div></article>` : "").join("");
  }
  function basket() {
    $("count").textContent = picks.length;
    $("lines").innerHTML = picks.length ? picks.map((i, n) => `<div class="line"><span>${t(S.items[i].name)}</span><span>${SAR(S.items[i].price)} <button data-del="${n}" aria-label="remove">✕</button></span></div>`).join("") : `<p>${AR ? "لم تختر شيئاً بعد." : "Nothing picked yet."}</p>`;
    $("total").textContent = (AR ? "المجموع: " : "Total: ") + SAR(picks.reduce((s, i) => s + S.items[i].price, 0));
  }
  function toast(msg) {
    document.querySelector(".toast")?.remove();
    const d = Object.assign(document.createElement("div"), { className: "toast", textContent: msg });
    document.body.append(d); setTimeout(() => d.remove(), 1800);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === "lang") location.search = "?lang=" + (AR ? "en" : "ar");
    if (b.dataset.cat) { cat = +b.dataset.cat; list(); }
    if (b.dataset.add) { picks.push(+b.dataset.add); $("result").innerHTML = ""; basket(); toast((AR ? "أضيف: " : "Added: ") + t(S.items[+b.dataset.add].name)); }
    if (b.dataset.del) { picks.splice(+b.dataset.del, 1); basket(); }
    if (b.dataset.time) { time = b.dataset.time; [...$("slots").children].forEach((x) => x.classList.toggle("on", x === b)); }
    if (b.id === "go") {
      const need = name === "store" && !picks.length ? (AR ? "أضف منتجاً أولاً." : "Add a product first.") : S.times && !time ? (AR ? "اختر الوقت أولاً." : "Pick a time first.") : "";
      if (need) return toast(need);
      const chosen = [...document.querySelectorAll("#book select")].map((s) => s.value).concat(time || []).join(" · ");
      $("result").innerHTML = `<div class="ok">✅ ${AR ? "هكذا يظهر التأكيد للعميل" : "This is how your customer's confirmation looks"}: ${chosen}</div>`;
    }
  });
  list(); basket();
})();
