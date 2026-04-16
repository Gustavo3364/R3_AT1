import CategoryRepository from "../repositories/CategoryRepository.js"
import ProductRepository from "../repositories/ProductRepository.js";
import Categoria from "../models/CategoryModel.js"
import Produtos from "../models/ProductModel.js"


class CategoriesServices{

    async listar() {
            return await CategoryRepository.getAll();
        }

    async createCategory(data) {
    const categoria = new Categoria(data)

        return await CategoryRepository.createCategory(categoria)
    }

    async updateCategory(id, data) {
        const categoria = new Categoria(data);

        return await CategoryRepository.updateCategory(id, categoria)

    }

    async desativar(id){
        if (!id || isNaN(id)) {
            throw new Error ("ID da categoria é obrigatorio")
        }

        const categoria = CategoryRepository.getByld(id)

        if (!categoria) {
            throw new Error("Categoria não encontrada")
        }
        await CategoryRepository.updateStatus(id, 0);

        await ProductRepository.desativarPorCategoria(id)

        return {message: "Categoria e produtos desativados com sucesso"}
    }

    async deleteCategory(id) {

        return await CategoryRepository.deleteCategory(id);
    
}
}



export default new CategoriesServices();