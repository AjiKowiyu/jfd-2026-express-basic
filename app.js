const express = require('express');
const app = express()
const port = 3000


app.get('/', (req, res) => {
    res.send('<h1>Hello World!</h1>')
})


app.get('/profil', (req, res) => {
    res.send('<h1>Ini adalah profil Aji Kowiyu!</h1>')
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})