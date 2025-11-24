const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "catalogo_videojuegos"
});

db.connect(err => {
    if (err) throw err;
    console.log("Base de datos conectada");
});

app.get("/videojuegos", (req, res) => {
    db.query("SELECT * FROM videojuegos", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

app.post("/videojuegos", (req, res) => {
    const data = req.body;
    db.query("INSERT INTO videojuegos SET ?", data, (err) => {
        if (err) throw err;
        res.json({ mensaje: "Videojuego agregado" });
    });
});

app.put("/videojuegos/:id", (req, res) => {
    const id = req.params.id;
    const data = req.body;
    db.query("UPDATE videojuegos SET ? WHERE id=?", [data, id], (err) => {
        if (err) throw err;
        res.json({ mensaje: "Actualizado exitosamente" });
    });
});

app.delete("/videojuegos/:id", (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM videojuegos WHERE id=?", id, (err) => {
        if (err) throw err;
        res.json({ mensaje: "Videojuego eliminado" });
    });
});

app.listen(4000, () => {
    console.log("Servidor ejecutándose en http://localhost:4000");
});
