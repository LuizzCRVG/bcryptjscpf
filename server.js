const express = require('express')
const cors = require('cors')
const db = require("./db")
const bcrypt = require('bcryptjs')
const app = express()

app.use(cors())
app.use(express.json())
//funções post
app.post('/cpf', async (req, res) => {
    const {cpf} = req.body
    const cpfHash = await bcrypt.hash(cpf, 5)
    const sql = "INSERT INTO usuario (cpf) VALUES (?)"
    db.query(sql, [cpfHash], (erro) => {
        if(erro){
            return res.status(500).json(erro)
        }
        res.json({msg: "Usuário cadastrado sem hash"})
    })
})


const PORT = 3027

app.listen(PORT, () => {
    console.log("Servidor rodando na porta: ", PORT)
})