const repository = require('./produtoRepository');

class ErroValidacao extends Error {}
class ErroNaoEncontrado extends Error {}

function validarProduto(nome, preco) {
    if (typeof nome !== 'string' || nome.trim() === '') {
        throw new ErroValidacao('O nome não pode ser vazio ou conter apenas espaços');
    }

    if (typeof preco !== 'number' || !Number.isFinite(preco)) {
        throw new ErroValidacao('O preço deve ser um valor numérico válido');
    }

    if (preco < 0) {
        throw new ErroValidacao('O preço não pode ser negativo');
    }
}

function listarTodos() {
    return repository.listarTodos();
}

function buscarPorId(id) {
    const produto = repository.buscarPorId(id);
    if (!produto) {
        throw new ErroNaoEncontrado('Produto não encontrado!');
    }
    return produto;
}

function cadastrar(nome, preco) {
    validarProduto(nome, preco);
    return repository.inserir(nome.trim(), preco);
}

function atualizar(id, nome, preco) {
    validarProduto(nome, preco);

    const produto = repository.atualizar(id, nome.trim(), preco);
    if (!produto) {
        throw new ErroNaoEncontrado('Produto não encontrado!');
    }
    return produto;
}

function remover(id) {
    const removido = repository.remover(id);
    if (!removido) {
        throw new ErroNaoEncontrado('Produto não encontrado!');
    }
}

module.exports = {
    ErroValidacao,
    ErroNaoEncontrado,
    listarTodos,
    buscarPorId,
    cadastrar,
    atualizar,
    remover
};