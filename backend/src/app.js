const express = require("express");
const cors = require("cors");

//importa o arquivo para ser acessado aqui
const trackRoutes = require("./routes/tracks.routes");

//estancia o servidor e chama de app
const app = express();

//autoriza o servidor a receber as requisições, o browser bloqueia sem CORS
app.use(cors());

//transforma o corpo da requisição em objeto, como se mudasse o formato da requisição, como ela chega na API
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ok: true})
});

app.use("/api", trackRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});