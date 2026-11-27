const express = require('express');
const cors = require('cors');
const service = require('./produtoService');

const app = express();
app.use(express.json());
app.use(cors());

const PORTA = 3000;

function tratarErro(erro, res) {
    if (erro instanceof service.ErroValidacao) {
        return res.status(400).json({ erro: erro.message });
    }
    if (erro instanceof service.ErroNaoEncontrado) {
        return res.status(404).json({ erro: erro.message });
    }
    console.error(erro);
    return res.status(500).json({ erro: 'Erro interno do servidor' });
}

app.get('/api/produtos', (req, res) => {
    try {
        res.json(service.listarTodos());
    } catch (erro) {
        tratarErro(erro, res);
    }
});

app.get('/api/produtos/:id', (req, res) => {
    try {
        const produto = service.buscarPorId(Number(req.params.id));
        res.status(200).json(produto);
    } catch (erro) {
        tratarErro(erro, res);
    }
});

app.post('/api/produtos', (req, res) => {
    try {
        const { nome, preco } = req.body;
        const novoProduto = service.cadastrar(nome, preco);
        res.status(201).json(novoProduto);
    } catch (erro) {
        tratarErro(erro, res);
    }
});

app.put('/api/produtos/:id', (req, res) => {
    try {
        const { nome, preco } = req.body;
        const produto = service.atualizar(Number(req.params.id), nome, preco);
        res.status(200).json(produto);
    } catch (erro) {
        tratarErro(erro, res);
    }
});

app.delete('/api/produtos/:id', (req, res) => {
    try {
        service.remover(Number(req.params.id));
        res.status(200).json({ mensagem: 'Produto removido com sucesso' });
    } catch (erro) {
        tratarErro(erro, res);
    }
});

app.listen(PORTA, () => {
    console.log(`Servidor executando na porta ${PORTA}`);
});