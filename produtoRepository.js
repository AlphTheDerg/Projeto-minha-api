const db = require('./database');

function listarTodos() {
    return db.prepare('SELECT * FROM products').all();
}

function buscarPorId(id) {
    return db.prepare('SELECT * FROM products WHERE id = ?').get(id);
}

function inserir(nome, preco) {
    const resultado = db
        .prepare('INSERT INTO products (nome, preco) VALUES (?, ?)')
        .run(nome, preco);

    return buscarPorId(resultado.lastInsertRowid);
}

function atualizar(id, nome, preco) {
    const resultado = db
        .prepare('UPDATE products SET nome = ?, preco = ? WHERE id = ?')
        .run(nome, preco, id);

    if (resultado.changes === 0) {
        return undefined;
    }
    return buscarPorId(id);
}

function remover(id) {
    const resultado = db.prepare('DELETE FROM products WHERE id = ?').run(id);
    return resultado.changes > 0;
}

module.exports = { listarTodos, buscarPorId, inserir, atualizar, remover };