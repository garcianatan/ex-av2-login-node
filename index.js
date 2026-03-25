const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json());

// rota padrão
const desenvolvedorController = require('./controller/desenvolvedorController')
app.use("/desenvolvedor", desenvolvedorController)

const PORT = 3022

app.listen(PORT, () => {
    console.log("Servidor rodando na porta: ", PORT)
})