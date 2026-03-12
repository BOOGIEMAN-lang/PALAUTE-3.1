import express from "express";
const app = express();

app.set("view engine", "ejs");


app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    res.render("palaute");
});




app.post("/palaute", (req, res) => {

    const nimi = req.body.nimi;
    const sahkoposti = req.body.sahkoposti;

    res.send(`Kiitos palautteestasi, ${nimi}! Otamme sinuun tarvittaessa yhteyttä sähköpostitse osoitteeseen ${sahkoposti}.`);
});


app.use(express.static("public"));

app.listen(3000, () => {
    console.log("Server käynnissä: http://localhost:3000");
});