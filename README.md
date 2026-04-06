# M6 Portafolio Ecommerce - API REST

Este proyecto es una API RESTful desarrollada con **Node.js** y **Express** como parte del Módulo 6. Funciona como el backend para una aplicación de e-commerce basica, gestionando un inventario de productos y un registro de ventas. 

De manera didáctica, esta API utiliza el sistema de archivos (`fs`) para almacenar los datos en formato JSON (`productos.json` y `ventas.json`), evitando la complejidad de una base de datos relacional para este caso particular.

## 🚀 Tecnologías y Dependencias

* **Node.js:** Entorno de ejecución de servidor.
* **Express (\^5.2.1):** Framework web para construir y enrutar la API.
* **Moment (\^2.30.1):** Manejo, formateo y validación de fechas (ideal para el registro de ventas).
* **UUID (\^13.0.0):** Generación de identificadores únicos universales para productos y registros de venta.
* **Nodemon (\^3.1.11):** Herramienta de desarrollo que reinicia automáticamente el servidor cuando se detectan cambios en los archivos.

## ⚙️ Instalación y Uso

1. **Clonar el repositorio** y navegar a la carpeta raíz del proyecto.
2. **Instalar las dependencias:**
   ```bash
   npm install
   ```
3. **Ejecutar el proyecto:**
   - Modo Producción:
     ```bash
     npm start
     ```
   - Modo Desarrollo (con Nodemon):
     ```bash
     npm run dev
     ```
4. El servidor se iniciará en `http://localhost:3000`

## 📡 Endpoints de la API

La base URL para todas las rutas de la API es: `http://localhost:3000/api/v1`

### Productos (`/api/v1/productos`)

* `GET /` : Obtiene una lista de todos los productos disponibles.
* `GET /:id` : Obtiene los detalles de un producto específico mediante su ID.
* `POST /` : Crea un nuevo producto. Parámetros del body requerido (JSON):
  ```json
  {
    "title": "Nombre del Producto",
    "price": 99.99,
    "description": "Descripción del producto",
    "category": "Categoría",
    "image": "url-de-la-imagen.jpg"
  }
  ```
* `PUT /:id` : Actualiza un producto existente pasando todos los parámetros requeridos en el body.
* `DELETE /:id` : Elimina un producto del catálogo mediante su ID.

### Ventas (`/api/v1/ventas`)

* `GET /` : Obtiene el historial completo de ventas.
* `POST /` : Registra una nueva venta. Parámetros del body requerido (JSON):
  ```json
  {
    "productos": [
       "id-del-producto-1", 
       "id-del-producto-2"
    ]
  }
  ```

## 📁 Estructura del Proyecto

* `/src/routes/`: Define las rutas de express para `productos` y `ventas`.
* `/src/models/`: Contiene las clases `Producto` y `Venta` responsables de la lógica de negocio.
* `/src/data/`: Almacenamiento JSON (`productos.json` y `ventas.json`).
* `/src/utils/`: Funciones utilitarias para la lectura y escritura de los archivos JSON (`read_write_data.js`).
* `index.js`: Punto de entrada principal para el servidor de Express.
