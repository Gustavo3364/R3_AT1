import CategoriesServices from '../services/CategoriesServices.js'

class CategoryController{
  async index(req, res, next) {
  try {
    const category = await CategoriesServices.listar();
    res.json(category);
  } catch (error) {
    next(error);
    
  }
}

async store(req, res, next) {
  try {
    await CategoriesServices.createCategory(req.body);
    res.status(201).json({ message: "Categoria cadastrada com sucesso!" });
  } catch (error) { 
    next(error)
  }
}

async update(req, res, next) {
  try {
    const { id } = req.params;
    const category = req.body

    await CategoriesServices.updateCategory(id, category);
    res.status(201).json({ message: "Categoria atualizada com sucesso!" })
  } catch (error) { 
    next(error)
  }
}

async destroy(req, res, next) {
  try {
    const { id } = req.params;

    await CategoriesServices.deleteCategory(id);
    res.status(201).json({ message: "Categoria removida com sucesso! " })
  } catch (error) {
    next(error);
  }
}
}




 export default new CategoryController
