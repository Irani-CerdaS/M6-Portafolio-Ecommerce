import express from 'express';

import productosRoutes from './src/routes/productos.routes.js';
import ventasRoutes from './src/routes/ventas.routes.js';

const app = express();

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

//MIDDLEWARES GENERALES
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//RUTAS DE FRONTEND



//RUTAS DE LA API

app.use("/api/v1/productos", productosRoutes);
app.use("/api/v1/ventas", ventasRoutes);