const conexao = require('../service/db')

// LISTAR
exports.listar = () => {
    return new Promise((resolve, reject) => {
        conexao.query("SELECT * FROM desenvolvedor", (erro, result) => {
            if (erro) reject(erro)
            resolve(result)
        })
    })
}

exports.buscarPorId = (id) => {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM desenvolvedor WHERE id = ?"
        conexao.query(sql, [id], (erro, result) => {
            if (erro) reject(erro)
                resolve(result[0]) // retornar só 1 desenvolvedor
        })
    }) 
}


//
exports.buscarPorLogin = (login) => {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM desenvolvedor WHERE login = ?"

        conexao.query(sql, [login], (erro, result) => {
            if (erro) return reject(erro)
            resolve(result[0])
        })
    })
}
//

// INSERIR
exports.inserir = (login, senha) => {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO desenvolvedor (login, senha) VALUES (?, ?)"
        conexao.query(sql, [login, senha], (erro, result) => {
            if (erro) reject(erro)
            resolve(result)
        })
    })
}