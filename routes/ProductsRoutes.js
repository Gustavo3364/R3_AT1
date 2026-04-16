import express from 'express';
import ProductsController from '../controllers/ProductsController.js'

const router = express.Router();

router.get("/", ProductsController.index)
router.post("/", ProductsController.store)
router.put("/:id", ProductsController.update)
router.delete("/:id", ProductsController.destroy)

export default router;
