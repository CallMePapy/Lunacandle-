const translations = {
  fa: { dir:"rtl", instagram:"اینستاگرام", eyebrow:"HANDPOURED · MADE WITH CARE", headline:"لحظه‌ها را<br><em>روشن‌تر</em> کن.", subline:"شمع‌هایی برای حالِ خوبِ خانه", discover:"مشاهده مجموعه", collectionEyebrow:"THE COLLECTION", collectionTitle:"منتخب شمع‌ها", footerLine:"نورِ کوچک، حسِ بزرگ." },
  en: { dir:"ltr", instagram:"Instagram", eyebrow:"HANDPOURED · MADE WITH CARE", headline:"Make moments<br><em>glow.</em>", subline:"Candles for slower, softer moments.", discover:"Explore collection", collectionEyebrow:"THE COLLECTION", collectionTitle:"Selected candles", footerLine:"A little light. A lovely feeling." },
  tr: { dir:"ltr", instagram:"Instagram", eyebrow:"EL YAPIMI · ÖZENLE HAZIRLANDI", headline:"Anları<br><em>aydınlat.</em>", subline:"Evinize sıcaklık katan mumlar.", discover:"Koleksiyonu keşfet", collectionEyebrow:"KOLEKSİYON", collectionTitle:"Seçili mumlar", footerLine:"Küçük bir ışık, güzel bir his." }
};
let currentLang = "fa";

function renderProducts(){
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  products.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product-card";
    const imageBox = document.createElement("div");
    imageBox.className = "product-image";
    if(product.image){
      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name[currentLang] || product.name.en;
      img.loading = "lazy";
      img.onerror = () => { imageBox.innerHTML = placeholder(); };
      imageBox.appendChild(img);
    } else {
      imageBox.innerHTML = placeholder();
    }
    const info = document.createElement("div");
    info.className = "product-info";
    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name[currentLang] || product.name.en;
    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = product.price === "—" ? "—" : `${product.price} ${product.currency[currentLang] || product.currency.en}`;
    info.append(name, price);
    card.append(imageBox, info);
    grid.appendChild(card);
  });
  document.getElementById("itemCount").textContent = `${String(products.length).padStart(2,"0")} — 00`;
}
function placeholder(){
  return `<div class="image-placeholder"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1"><path d="M20 5c-3 5-2 8 0 10 2-2 3-5 0-10Z"/><path d="M13 17h14v17H13zM10 34h20"/></svg><small>LUNACANDLE</small></div>`;
}
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = translations[lang].dir;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if(translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  document.querySelectorAll(".lang").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === lang));
  renderProducts();
}
document.querySelectorAll(".lang").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
document.getElementById("year").textContent = new Date().getFullYear();
setLanguage("fa");
