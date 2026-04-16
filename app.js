import express from 'express';
import cors from 'cors';
import errorHandler from './middlewares/errorHandler.js';
import ProductsRoutes from './routes/ProductsRoutes.js';
import CategorieRoutes from './routes/CategorieRoutes.js';


const app = express();

app.use(cors())
app.use(express.json());

// http://localhost:3000/categorias
app.use("/categorias",CategorieRoutes);

// http://localhost:3000/produtos
app.use("/produtos",ProductsRoutes);

app.use(errorHandler)
export default app;
