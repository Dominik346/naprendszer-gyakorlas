const express = require('express');
const mysql = require('mysql2/promise');
const port = 3000
const app = express()

app.use(express.json())

app.listen(port, () =>{
    console.log(`http://localhost:${port}`)
})

const dbpool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'naprendszer',
    port: '3307'
})

app.get('/bolygok', async(req, res) =>{
    const [rows] = await dbpool.query(
        'SELECT * FROM bolygok'
    )
    try {
        res.status(200).send(rows)
    }
    catch (error){
        res.status(500).json("Hiba történt az adatbázis lekérdezésekor")
    }
    
    res.json(rows)
})

app.delete('/torles/:id', async(req, res)=>{

    const {id} = req.params
    const [rows] = await dbpool.query(
        
        'DELETE FROM bolygok WHERE bolygo_id = ?', [id]
    )
    
    try {
        res.status(200).send("Sikeres törlés")
    }
    
    catch (error){
        res.status(500).json("Hiba történt az adatbázis lekérdezésekor")
    }
})

app.post('/ujbolygo', async(req, res) =>{
    const {nev} = req.params
    const {tipus_id} = req.params
    const {tomeg} = req.params
    const {egyenlitori_sugar} = req.params
    const {holdak_szama} = req.params
    const {nap_tavolsag} = req.params
    const {fold_tavolsag} = req.params
    const {leiras} = req.params

    const [rows] = await dbpool.query(
        'INSERT INTO bolygok(neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras) VALUES (?, ?, ?, ?, ?, ?, ?, ?);', [nev], [tipus_id], [tomeg], [egyenlitori_sugar], [holdak_szama], [nap_tavolsag], [fold_tavolsag], [leiras] 
    )
    try {
        res.status(201).send("Sikeres beszúrás")
    }
    
    catch (error){
        res.status(400).json("A név megadása kötelező")
    }
    
})