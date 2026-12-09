# T de Tienda

Base de un eCommerce sencillo con React, Vite, React Router y Firebase.

## Requisitos

- Node.js y npm
- Un proyecto de Firebase con Authentication y Cloud Firestore habilitados

## Ejecutar en local

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Copia `.env.example` como `.env` y completa los datos de tu proyecto Firebase (Firebase Console → Configuración del proyecto → Tus apps).

3. En Firebase Authentication, habilita el proveedor **Correo electrónico/contraseña**. En Firestore, crea la base de datos. Los productos se guardan en la colección `products`; puedes crear el primer producto desde el panel de gestión después de iniciar sesión.

4. Inicia el servidor:

   ```bash
   npm run dev
   ```

5. Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

También están disponibles `npm run build` para compilar y `npm run lint` para revisar el código.

## Funcionalidades

- Catálogo con búsqueda inmediata y paginación, detalle y carrito global mediante Context API.
- Productos con imagen opcional mediante un enlace directo HTTPS/HTTP; usa imágenes que tengas derecho a publicar.
- Registro e inicio de sesión con Firebase Authentication.
- Panel `/admin` protegido para agregar, editar y eliminar productos en Firestore.
- Si Firebase no está configurado, el catálogo público usa `public/productos.json` como datos de ejemplo; el inicio de sesión y el panel requieren configurar `.env`.

## Seguridad de Firestore

La protección de `/admin` en React controla la navegación, pero no sustituye las reglas de Firestore. Configura reglas en Firebase Console que permitan leer el catálogo y limiten las escrituras a usuarios autenticados. Para una tienda real, limita la gestión a cuentas autorizadas y no permitas escrituras solo por estar autenticado.
