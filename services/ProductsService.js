import Produto from "../models/ProductModel.js";
import { validarCamposObrigatorios, validarEstoque, validarPreco } from "../validators/ProductValidator.js";
import ProductRepository from "../repositories/ProductRepository.js";
import CategoryModel from "../models/CategoryModel.js"
import CategoryRepository from "../repositories/CategoryRepository.js";

class ProductsService{
    async listar() {
        return await ProductRepository.getAll();
    
    }
    async criarProduto(data) {
        validarCamposObrigatorios(data)
        validarPreco(data)
        validarEstoque(data)

        let Categoria = await CategoryRepository.getByld(data.categoria_id);

        if(!Categoria) {
            throw new Error("Categoria não existe")
        }

        if (!Categoria.status === 0) {
            throw new Error("Não é possivel cadastrar produto em categoria desativada")
        }

        if (data.destaque) {
        const totalDestaque = await ProductRepository.countDestaques();

        if ( totalDestaque => 5) {
            throw new Error("Limite de produtos em destaque foi atingido")
        }
    }
// Model: cuida da estrutura dos dados
// Repository: Cuida do banco (INSERT, UPDATE, SELECT)
    const produto = new Produto(data);

        return await ProductRepository.createProduct(produto);


    }

    
    
    async atualizar(id, data){
        if (!id){
            throw new Error("ID do produto é obrigatorio")
        }

        const produtoAtual = await ProductRepository.getByld(id);

        if(!produtoAtual) {
            throw new Error("Produto não encontrado")
        }

        if (data.categorias_id) {
            const categoria = await CategoryRepository.getByld(data.categorias_id)
             if(!categoria || categoria.status === 0) {
                throw new Error("Categoria invalida ou desativada")
             }
            
        }

        validarCamposObrigatorios(data);
        validarPreco(data);
        validarEstoque(data);

        if (data.destaque && !produtoAtual.destaque) {
            const totalDestaque = await ProductRepository.countDestaques();
        

        if (totalDestaque >= 5) {
            throw new Error("Limite de produtos em destaque foi atingido")
        }

    }
        const produto = new Produto(data);

        return await ProductRepository.updateProduct(id, produto);
    }

     async deletar(id){
        if (!id){
            throw new Error("ID do produto é obrigatorio")
        }

        return await ProductRepository.deleteProduct(id)
    }
}

export default new ProductsService();