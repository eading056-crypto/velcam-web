<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin VELCAM</title>
  <meta name="robots" content="noindex, nofollow" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body class="admin-body">
  <header class="header">
    <a class="brand" href="index.html" aria-label="Volver a tienda Velcam"><span class="wordmark-text">VELCAM</span></a>
    <nav class="nav visible-desktop"><a href="index.html">Ver tienda</a></nav>
  </header>

  <main>
    <section class="admin-login" id="loginBox">
      <div class="login-card">
        <div class="login-wordmark">VELCAM</div>
        <h1>Panel privado</h1>
        <p>Ingresá la contraseña para agregar, editar o borrar productos.</p>
        <form id="loginForm">
          <input id="passwordInput" type="password" placeholder="Contraseña" required />
          <button class="btn primary" type="submit">Entrar</button>
        </form>
        <small>Este link no aparece en la página pública.</small>
      </div>
    </section>

    <section class="admin-wrap hidden" id="adminPanel">
      <div class="admin-head">
        <div>
          <span>Admin VELCAM</span>
          <h1>Agregar productos</h1>
          <p>Los productos cargados acá se muestran en todos los celulares y computadoras.</p>
        </div>
        <div class="admin-actions-top">
          <a class="btn secondary" href="index.html">Ver tienda</a>
          <button class="btn ghost" id="logoutBtn" type="button">Salir</button>
        </div>
      </div>

      <div class="admin-layout">
        <form class="product-form" id="productForm">
          <input type="hidden" id="editingId" />
          <label>Nombre del producto<input id="productName" type="text" placeholder="Ej: Desodorante natural" required /></label>
          <label>Categoría<input id="productCategory" type="text" placeholder="Ej: Desodorantes" required /></label>
          <label>Precio<input id="productPrice" type="text" placeholder="Ej: 35.000 Gs" /></label>
          <label>Estado<select id="productStatus"><option value="Disponible">Disponible</option><option value="Agotado">Agotado</option><option value="Consultar">Consultar</option></select></label>
          <label class="full">Descripción corta<textarea id="productDescription" rows="4" placeholder="Contá en pocas palabras para qué sirve o cómo es el producto." required></textarea></label>
          <label>Foto desde tu dispositivo<input id="productImage" type="file" accept="image/*" /><small>Ideal: foto clara con fondo limpio. Máximo 4 MB.</small></label>
          <label>O link de imagen<input id="productImageUrl" type="url" placeholder="https://..." /><small>Opcional si ya tenés la foto subida online.</small></label>
          <div class="form-actions full">
            <button class="btn primary" type="submit" id="saveProductBtn">Guardar producto</button>
            <button class="btn secondary" type="button" id="cancelEditBtn">Cancelar</button>
          </div>
        </form>

        <aside class="admin-list">
          <div class="admin-list-head">
            <h2>Productos cargados</h2>
            <button class="btn danger" id="clearProductsBtn" type="button">Borrar todos</button>
          </div>
          <div id="adminProducts"></div>
        </aside>
      </div>

      <div class="admin-note"><strong>Listo:</strong> esta versión usa base de datos online. Si cargás un producto desde tu compu, aparece también en celulares.</div>
    </section>
  </main>

  <script src="admin.js"></script>
</body>
</html>
