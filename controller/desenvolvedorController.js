const express = require('express')
const router = express.Router()
const service = require('../service/desenvolvedorService')
// const repo = require('../repository/desenvolvedorRepository')
// const bcrypt = require('bcryptjs')

router.get("/listar", async (req, res) => {
    try {
        const dados = await service.listar()
        res.json(dados)
    } catch (erro) {
        res.status(500).json(erro)
    }
})

//listar por id
router.get('/listar/:id', async (req, res) => {
    try {
        const dados = await service.buscarPorId(req.params.id);
        if(dados){
            res.json(dados);
        } else {
            res.status(404).json({ error: 'desenvolvedor não encontrado.' })
        }
    } catch (err) {
        res.status(500).json({ error: 'Erro ao buscar desenvolvedor.'})
    }
})

// router.post('/registro', async (req, res) => {
//     const {login, senha} = req.body
//     if (!login || !senha) {
//         return res.status(400).json({ erro: "Dados obrigatórios" });
//     }
//     const senhaHash = await bcrypt.hash(senha, 10)
//     const sql = "INSERT INTO desenvolvedor (login, senha) VALUES (?, ?)"
//     db.query(sql, [login, senhaHash], (erro) => {
//         if(erro){
//             return res.status(500).json(erro)
//         }
//         res.json({msg: "desenvolvedor cadastrado com hash"})
//     })
// })

router.post('/registrar', async (req, res) => {
    try {
        const { login, senha } = req.body

        if (!login || !senha) {
            return res.status(400).json({ erro: "Login e senha obrigatórios" })
        }

        const resultado = await service.registrar(login, senha)
        res.json({ msg: "Desenvolvedor cadastrado com sucesso", resultado })

    } catch (erro) {

        if (erro.error) {
            return res.status(400).json(erro)
        }

        res.status(500).json(erro)
    }
})


router.post('/login', async (req, res) => {
    try {
        const { login, senha } = req.body

        const usuario = await service.login(login, senha)

        res.json({ msg: "Login realizado com sucesso", usuario })

    } catch (erro) {
        res.status(400).json(erro)
    }
})


module.exports = router