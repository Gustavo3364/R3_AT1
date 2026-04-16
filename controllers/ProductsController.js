import ProductsService from "../services/ProductsService.js";

class ProductsController {
  async index(req, res, next) {
    try {
      const produtos = await ProductsService.listar();
      res.json(produtos);
    } catch (error) {
      next(error);
    }
  }
 async store(req, res, next) {
    try {
      await ProductsService.criarProduto(req.body)
      res.status(201).json({ message: "Produto cadastrado com sucesso" });
    } catch (error) {
      next(error);
    }
}
async update(req, res, next) {
    try {
      const { id } = req.params;
    
      await ProductsService.atualizar(id, req.body);
      res.status(201).json({ message: "Produto atualizado com sucesso" });
    } catch (error) {
      next(error);
    }
  }

  async destroy(req, res, next) {
    try {
      const { id } = req.params;

      await ProductsService.deletar(id);
      res.status(201).json({ message: "Produto removido com sucesso" });
    } catch (error) {
      next(error);
    }
  }
  }

  

export default new ProductsController();