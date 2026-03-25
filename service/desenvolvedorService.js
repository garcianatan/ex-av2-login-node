const repo = require('../repository/desenvolvedorRepository')
const bcrypt = require('bcryptjs')

// LISTAR
exports.listar = async () => {
    return repo.listar()
}

// BUSCAR POR ID
exports.buscarPorId = async (id) => {
    return repo.buscarPorId(id)
}

// REGISTRAR
exports.registrar = async (login, senha) => {

    const usuarioExistente = await repo.buscarPorLogin(login)

    if (usuarioExistente) {
        throw { error: "Login já está em uso" }
    }

    const senhaHash = await bcrypt.hash(senha, 10)
    return repo.inserir(login, senhaHash)
}

// LOGIN
exports.login = async (login, senha) => {
    const usuario = await repo.buscarPorLogin(login)

    if (!usuario) {
        throw { error: "Usuário não encontrado" }
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha)

    if (!senhaValida) {
        throw { error: "Senha inválida" }
    }

    return usuario
}