/* =========================================================================
   لمسة ساندي / Sandy's Touch
   كل حاجة تتغير من هنا:
   1) WHATSAPP_NUMBER  = رقم الواتساب للطلبات (صيغة دولية بدون + وبدون مسافات)
   2) products         = المنتجات والأسعار
   ========================================================================= */

const WHATSAPP_NUMBER = "201125293322";   // ← رقم الطلبات
const WHATSAPP_DISPLAY = "01125293322";   // ← نفس الرقم بالصيغة المحلية

const products = [
  {
    img: "assets/lipstick.svg", price: 320,
    ar: { name: "أحمر شفاه مطفي", note: "لون ثابت وناعم على الشفايف" },
    en: { name: "Matte lipstick", note: "A soft colour that stays put" }
  },
  {
    img: "assets/palette.svg", price: 650,
    ar: { name: "باليت ظلال عيون", note: "٩ درجات دافية تنفع كل يوم" },
    en: { name: "Eyeshadow palette", note: "Nine warm shades for every day" }
  },
  {
    img: "assets/foundation.svg", price: 480,
    ar: { name: "كريم أساس", note: "تغطية طبيعية ولمسة مش لامعة" },
    en: { name: "Foundation", note: "Natural coverage, no shine" }
  },
  {
    img: "assets/mascara.svg", price: 290,
    ar: { name: "ماسكارا", note: "رموش أوضح من غير تكتل" },
    en: { name: "Mascara", note: "Clearer lashes, no clumps" }
  },
  {
    img: "assets/blush.svg", price: 350,
    ar: { name: "بلاشر", note: "وردي هادي يفتح الوش" },
    en: { name: "Blush", note: "A soft pink that lifts the face" }
  },
  {
    img: "assets/gloss.svg", price: 180,
    ar: { name: "ليب جلوس", note: "لمعة خفيفة وإحساس مرطب" },
    en: { name: "Lip gloss", note: "Light shine, comfortable wear" }
  },
  {
    img: "assets/highlighter.svg", price: 420,
    ar: { name: "هايلايتر", note: "لمعة ناعمة على عظمة الخد" },
    en: { name: "Highlighter", note: "A soft glow on the cheekbone" }
  },
  {
    img: "assets/eyeliner.svg", price: 210,
    ar: { name: "آيلاينر", note: "خط رفيع وسهل التحكم" },
    en: { name: "Eyeliner", note: "A fine line that's easy to control" }
  }
];

/* ========================================================================= */

const I18N = {
  ar: {
    "meta.title": "لمسة ساندي | ميكب ناعم وتوصيل لكل مصر",
    "meta.desc": "لمسة ساندي: ميكب ناعم وألوان هادية بأسعار في المتناول. اختاري منتجاتك واطلبي على واتساب، والتوصيل لكل محافظات مصر.",
    "brand.name": "لمسة ساندي",
    "brand.sub": "MAKEUP & GLOW",
    "brand.aria": "لمسة ساندي - الصفحة الرئيسية",
    "brand.mark": "س",
    "nav.aria": "روابط الصفحة",
    "nav.products": "المنتجات",
    "nav.about": "عن البراند",
    "nav.order": "اطلبي",
    "nav.wa": "اطلبي على واتساب",
    "lang.aria": "اللغة / Language",
    "hero.eyebrow": "ميكب · عناية · هدايا",
    "hero.title": "ميكب ناعم،<br>بلمسة <span class=\"accent\">ساندي</span>",
    "hero.lead": "منتجات مختارة واحدة واحدة، ألوان هادية تنفع كل يوم، وأسعار في المتناول. اختاري اللي يعجبك وابعتيلي على واتساب.",
    "hero.cta1": "اطلبي على واتساب",
    "hero.cta2": "شوفي المنتجات",
    "hero.delivery": "توصيل لكل محافظات مصر",
    "hero.badgeLabel": "الأكثر طلبًا",
    "hero.badgeValue": "بلاشر وردي",
    "hero.alt": "مجموعة ميكب من لمسة ساندي: باليت ظلال، أحمر شفاه، كريم أساس وبلاشر على خلفية وردية",
    "tick.1": "توصيل لكل محافظات مصر",
    "tick.2": "أسعار في المتناول",
    "tick.3": "اطلبي على واتساب",
    "tick.4": "هدايا بتغليف حلو",
    "products.kicker": "المنتجات",
    "products.title": "اختاري اللي يعجبك",
    "products.sub": "كل منتج بنختاره ونجربه قبل ما ينزل. الأسعار بالجنيه المصري، والطلب على واتساب في خطوتين.",
    "products.demo": "الأسعار والصور مبدئية وبتتحدث قريب.",
    "products.order": "اطلبي",
    "about.kicker": "عن البراند",
    "about.title": "لمسة ساندي",
    "about.p1": "بدأت من حب بسيط للميكب: إنك تلاقي حاجة ناعمة وسعرها معقول من غير ما تحتاري في المحلات.",
    "about.p2": "ساندي بتختار كل منتج بنفسها، بتجربه الأول، وبتحب تساعدك تختاري اللي يليق على لون بشرتك ومناسبتك.",
    "about.b1": "منتجات مختارة واحدة واحدة، مفيش حاجة بنزلها من غير ما تتجرب.",
    "about.b2": "ألوان هادية تنفع كل يوم، ودرجات أقوى لو عايزة لوك مسائي.",
    "about.b3": "محتاجة نصيحة؟ كلمينا على واتساب وإحنا نساعدك تختاري.",
    "about.alt": "باليت ظلال عيون بدرجات دافية من لمسة ساندي",
    "contact.kicker": "اطلبي",
    "contact.title": "ابعتيلي على واتساب",
    "contact.lead": "اكتبي المنتجات اللي عايزاها والكمية، وإحنا نأكد الطلب والسعر والتوصيل معاكي على طول.",
    "contact.cta": "اطلبي دلوقتي",
    "contact.hours": "بنرد من 12 الظهر لـ 10 بالليل",
    "contact.delivery": "التوصيل لكل محافظات مصر",
    "footer.rights": "© {year} لمسة ساندي — كل الحقوق محفوظة.",
    "wa.ask": "مرحبا، عايزة أستفسر عن المنتجات",
    "wa.order": "مرحبا، عايزة أطلب من لمسة ساندي",
    "wa.product": "مرحبا، عايزة أطلب: ",
    "price.unit": "ج.م",
    "alt.suffix": "من لمسة ساندي"
  },
  en: {
    "meta.title": "Sandy's Touch | Soft makeup, delivered across Egypt",
    "meta.desc": "Sandy's Touch: soft makeup and easy colours at prices that make sense. Pick your products and order on WhatsApp — delivery across Egypt.",
    "brand.name": "Sandy's Touch",
    "brand.sub": "MAKEUP & GLOW",
    "brand.aria": "Sandy's Touch - home",
    "brand.mark": "S",
    "nav.aria": "Page links",
    "nav.products": "Products",
    "nav.about": "About",
    "nav.order": "Order",
    "nav.wa": "Order on WhatsApp",
    "lang.aria": "Language / اللغة",
    "hero.eyebrow": "MAKEUP · SKINCARE · GIFTS",
    "hero.title": "Soft makeup,<br>with a <span class=\"accent\">Sandy</span> touch",
    "hero.lead": "Hand-picked pieces, easy everyday colours, prices that make sense. Pick what you like and message me on WhatsApp.",
    "hero.cta1": "Order on WhatsApp",
    "hero.cta2": "See the products",
    "hero.delivery": "Delivery across Egypt",
    "hero.badgeLabel": "Most loved",
    "hero.badgeValue": "Rosy blush",
    "hero.alt": "A makeup set from Sandy's Touch: eyeshadow palette, lipstick, foundation and blush on a pink backdrop",
    "tick.1": "Delivery across Egypt",
    "tick.2": "Prices that make sense",
    "tick.3": "Order on WhatsApp",
    "tick.4": "Gift wrapping available",
    "products.kicker": "THE PRODUCTS",
    "products.title": "Pick your favourites",
    "products.sub": "Every product is chosen and tested before it goes up. Prices in Egyptian pounds, and ordering takes two taps on WhatsApp.",
    "products.demo": "Photos and prices are placeholders for now.",
    "products.order": "Order",
    "about.kicker": "THE BRAND",
    "about.title": "Sandy's Touch",
    "about.p1": "It started with something simple: makeup that feels soft and costs a sensible amount, without the guesswork of browsing shops.",
    "about.p2": "Sandy picks every product herself, tries it first, and loves helping you find what suits your skin tone and the occasion.",
    "about.b1": "Chosen one by one — nothing goes up without being tested first.",
    "about.b2": "Soft everyday colours, plus deeper shades for an evening look.",
    "about.b3": "Need a hand? Message us on WhatsApp and we'll help you choose.",
    "about.alt": "An eyeshadow palette in warm shades from Sandy's Touch",
    "contact.kicker": "ORDER",
    "contact.title": "Message me on WhatsApp",
    "contact.lead": "Send the products you want and how many, and we'll confirm the order, the price and delivery with you straight away.",
    "contact.cta": "Order now",
    "contact.hours": "We reply from 12 pm to 10 pm",
    "contact.delivery": "Delivery across Egypt",
    "footer.rights": "© {year} Sandy's Touch — All rights reserved.",
    "wa.ask": "Hi! I'd like to ask about the products",
    "wa.order": "Hi! I'd like to order from Sandy's Touch",
    "wa.product": "Hi! I'd like to order: ",
    "price.unit": "EGP",
    "alt.suffix": "from Sandy's Touch"
  }
};

const STORAGE_KEY = "sandy_lang";
const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.13c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.12.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.25-4.36c0-4.52 3.68-8.19 8.2-8.19 2.19 0 4.24.85 5.79 2.4a8.13 8.13 0 0 1 2.4 5.8c0 4.52-3.68 8.19-8.1 8.19Zm4.5-6.13c-.25-.12-1.47-.72-1.69-.81-.23-.08-.4-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.42 1.03 2.59.12.17 1.75 2.79 4.25 3.81.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.23-.17-.48-.29Z"/></svg>';

let lang = "ar";

const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
const waLink = (text) => "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
const fmtPrice = (n) => n.toLocaleString("en-US") + " " + t("price.unit");

function renderProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = products.map((p, i) => {
    const L = p[lang] || p.ar;
    const alt = L.name + " " + t("alt.suffix");
    return '<article class="card reveal" style="transition-delay:' + Math.min(i, 6) * 60 + 'ms">' +
      '<div class="card-media">' +
        '<img src="' + p.img + '" alt="' + alt.replace(/"/g, "&quot;") + '" width="900" height="900" loading="lazy" decoding="async">' +
      '</div>' +
      '<div class="card-body">' +
        '<h3>' + L.name + '</h3>' +
        '<p class="note">' + L.note + '</p>' +
        '<div class="card-foot">' +
          '<span class="price">' + p.price.toLocaleString("en-US") + '<small>' + t("price.unit") + '</small></span>' +
          '<a class="order-link" href="' + waLink(t("wa.product") + L.name) + '" target="_blank" rel="noopener">' +
            WA_ICON + t("products.order") +
          '</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join("");
}

function applyLang(next, persist) {
  lang = next === "en" ? "en" : "ar";
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.title = t("meta.title");
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t("meta.desc"));

  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml).replace("{year}", new Date().getFullYear());
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.setAttribute("alt", t(el.dataset.i18nAlt)); });

  document.querySelectorAll(".js-wa").forEach((el) => {
    el.href = waLink(t(el.dataset.waKey || "wa.order"));
    el.target = "_blank";
    el.rel = "noopener";
  });

  const bgWord = document.getElementById("bgWord");
  if (bgWord) bgWord.textContent = t("brand.name");

  const mark = document.querySelector(".brand-mark");
  if (mark) mark.textContent = t("brand.mark");

  document.querySelectorAll(".lang-toggle button").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.lang === lang);
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });

  renderProducts();
  observeReveals();

  if (persist) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    try {
      const url = new URL(window.location.href);
      if (lang === "ar") url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    } catch (e) {}
  }
}

/* ---------- reveal on scroll ---------- */
let revealObserver = null;
function observeReveals() {
  const items = document.querySelectorAll(".reveal:not(.is-in)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduced) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); revealObserver.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  }
  items.forEach((el) => revealObserver.observe(el));
}

/* ---------- boot ---------- */
(function init() {
  let initial = "ar";
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    const saved = localStorage.getItem(STORAGE_KEY);
    if (param === "en" || param === "ar") initial = param;
    else if (saved === "en" || saved === "ar") initial = saved;
  } catch (e) {}
  applyLang(initial, false);

  document.querySelectorAll(".lang-toggle button").forEach((b) => {
    b.addEventListener("click", () => { if (b.dataset.lang !== lang) applyLang(b.dataset.lang, true); });
  });

  const head = document.getElementById("siteHead");
  const onScroll = () => head.classList.toggle("stuck", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
