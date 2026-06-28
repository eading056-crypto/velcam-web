const WHATSAPP_NUMBER = "595982252410";
const STORAGE_KEY = "velcam_products_v2";

const productsGrid = document.getElementById("productsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const year = document.getElementById("year");

function getProducts(){
  try{
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  }catch(error){
    return [];
  }
}

function moneyText(price){
  return price && price.trim() ? price.trim() : "Consultar precio";
}

function whatsappLink(product){
  const message = `Hola Velcam, quiero consultar por este producto: ${product.name}${product.price ? ` - Precio: ${product.price}` : ""}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function productImage(product){
  if(product.image){
    return `<img src="${product.image}" alt="${product.name}">`;
  }
  return `<div class="image-placeholder">VELCAM</div>`;
}

function updateCategories(products){
  const current = categoryFilter.value;
  const categories = [...new Set(products.map(p => p.category).filter(Boolean))].sort();
  categoryFilter.innerHTML = `<option value="">Todas las categorías</option>` + categories.map(category => `<option value="${category}">${category}</option>`).join("");
  if(categories.includes(current)) categoryFilter.value = current;
}

function renderProducts(){
  const products = getProducts();
  updateCategories(products);

  const search = (searchInput.value || "").toLowerCase().trim();
  const category = categoryFilter.value;

  const filtered = products.filter(product => {
    const matchesSearch = [product.name, product.category, product.description].join(" ").toLowerCase().includes(search);
    const matchesCategory = !category || product.category === category;
    return matchesSearch && matchesCategory;
  });

  if(!filtered.length){
    productsGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  productsGrid.innerHTML = filtered.map(product => {
    const isSoldOut = product.status === "Agotado";
    return `
      <article class="product-card">
        <div class="image">${productImage(product)}</div>
        <div class="product-info">
          <div class="product-meta">
            <span>${product.category || "VELCAM"}</span>
            <span class="status">${product.status || "Disponible"}</span>
          </div>
          <h3>${product.name}</h3>
          <p>${product.description || "Producto artesanal Velcam."}</p>
          <div class="price">${moneyText(product.price)}</div>
          <a class="btn primary ${isSoldOut ? "disabled" : ""}" href="${whatsappLink(product)}" target="_blank" rel="noopener">
            ${isSoldOut ? "Agotado" : "Consultar por WhatsApp"}
          </a>
        </div>
      </article>
    `;
  }).join("");
}

menuBtn?.addEventListener("click", () => nav.classList.toggle("open"));
searchInput?.addEventListener("input", renderProducts);
categoryFilter?.addEventListener("change", renderProducts);
year.textContent = new Date().getFullYear();
renderProducts();
