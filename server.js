VELCAM - versión con productos online

PROBLEMA SOLUCIONADO:
La versión anterior guardaba los productos en el navegador. Por eso solo aparecían en tu computadora.
Esta versión usa una base de datos online para que los productos aparezcan en todos los celulares y computadoras.

PASO 1 - Crear base de datos en Supabase
1. Entrar a supabase.com
2. Crear un proyecto nuevo.
3. Ir a SQL Editor.
4. Copiar el contenido del archivo SUPABASE_SQL.txt y tocar Run.
5. Ir a Project Settings > API.
6. Copiar:
   - Project URL
   - service_role key o Secret key

PASO 2 - Subir estos archivos a GitHub
Subí todo este proyecto completo al repositorio.
Importante: tiene que estar server.js y package.json.

PASO 3 - Render
Esta versión ya NO va como Static Site. Va como Web Service.
En Render crear:
New > Web Service

Configuración:
Build Command: npm install
Start Command: npm start

PASO 4 - Variables en Render
En Environment agregá:
SUPABASE_URL = pegar Project URL de Supabase
SUPABASE_SERVICE_ROLE_KEY = pegar service_role key / Secret key de Supabase
ADMIN_PASSWORD = velcam2026

PASO 5 - Usar
Cliente:
https://tu-link.onrender.com/

Admin:
https://tu-link.onrender.com/admin.html
Contraseña: velcam2026

Celular:
Ya está ajustado para que los productos aparezcan en 2 columnas.
