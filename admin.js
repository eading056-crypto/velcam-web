const ADMIN_PASSWORD = "velcam2026";
const STORAGE_KEY = "velcam_products_v2";

const loginBox = document.getElementById("loginBox");
const adminPanel = document.getElementById("adminPanel");
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("passwordInput");
const logoutBtn = document.getElementById("logoutBtn");

const productForm = document.getElementById("productForm");
const editingId = document.getElementById("editingId");
const productName = document.getElementById("productName");
const productCategory = document.getElementById("productCategory");
const productPrice = document.getElementById("productPrice");
const productStatus = document.getElementById("productStatus");
const productDescription = document.getElementById("productDescription");
const productImage = document.getElementById("productImage");
const productImageUrl = document.getElementById("productImageUrl");
const saveProductBtn = document.getElementById("saveProductBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const clearProductsBtn = document.getElementById("clearProductsBtn");
const adminProducts = document.getElementById("adminProducts");

function getProducts(){
  try{
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  }catch(error){
    return [];
  }
}

function saveProducts(products){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function checkLogin(){
  const isLogged = sessionStorage.getItem("velcam_admin_logged") === "true";
  loginBox.classList.toggle("hidden", isLogged);
  adminPanel.classList.toggle("hidden", !isLogged);
  if(isLogged) renderAdminProducts();
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if(passwordInput.value === ADMIN_PASSWORD){
    sessionStorage.setItem("velcam_admin_logged", "true");
    passwordInput.value = "";
    checkLogin();
  }else{
    alert("Contraseña incorrecta");
  }
});

logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem("velcam_admin_logged");
  checkLogin();
});

function readFileAsDataUrl(file){
  return new Promise((resolve) => {
    if(!file) return resolve("");
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

function resetForm(){
  productForm.reset();
  editingId.value = "";
  saveProductBtn.textContent = "Guardar producto";
}

function productThumb(product){
  if(product.image){
    return `<img src="${product.image}" alt="${product.name}">`;
  }
  return `<div class="admin-thumb-placeholder">VELCAM</div>`;
}

function renderAdminProducts(){
  const products = getProducts();
  if(!products.length){
    adminProducts.innerHTML = `<div class="empty"><h3>Sin productos</h3><p>Agregá tu primer producto desde el formulario.</p></div>`;
    return;
  }

  adminProducts.innerHTML = products.map(product => `
    <div class="admin-product">
      ${productThumb(product)}
      <div>
        <h3>${product.name}</h3>
        <p>${product.category || "Sin categoría"} · ${product.price || "Consultar"} · ${product.status || "Disponible"}</p>
        <div class="mini-actions">
          <button type="button" onclick="editProduct('${product.id}')">Editar</button>
          <button type="button" class="delete" onclick="deleteProduct('${product.id}')">Borrar</button>
        </div>
      </div>
    </div>
  `).join("");
}

window.editProduct = function(id){
  const product = getProducts().find(item => item.id === id);
  if(!product) return;
  editingId.value = product.id;
  productName.value = product.name;
  productCategory.value = product.category;
  productPrice.value = product.price;
  productStatus.value = product.status;
  productDescription.value = product.description;
  productImageUrl.value = product.image && product.image.startsWith("http") ? product.image : "";
  saveProductBtn.textContent = "Guardar cambios";
  productForm.scrollIntoView({behavior:"smooth", block:"start"});
};

window.deleteProduct = function(id){
  if(!confirm("¿Borrar este producto?")) return;
  const products = getProducts().filter(product => product.id !== id);
  saveProducts(products);
  renderAdminProducts();
};

productForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const products = getProducts();
  const id = editingId.value || crypto.randomUUID();
  const currentProduct = products.find(product => product.id === id);
  const uploadedImage = await readFileAsDataUrl(productImage.files[0]);
  const image = uploadedImage || productImageUrl.value.trim() || currentProduct?.image || "";

  const product = {
    id,
    name: productName.value.trim(),
    category: productCategory.value.trim(),
    price: productPrice.value.trim(),
    status: productStatus.value,
    description: productDescription.value.trim(),
    image
  };

  const updated = currentProduct
    ? products.map(item => item.id === id ? product : item)
    : [product, ...products];

  saveProducts(updated);
  resetForm();
  renderAdminProducts();
  alert("Producto guardado");
});

cancelEditBtn.addEventListener("click", resetForm);

clearProductsBtn.addEventListener("click", () => {
  if(!confirm("¿Borrar todos los productos cargados?")) return;
  saveProducts([]);
  resetForm();
  renderAdminProducts();
});

checkLogin();
