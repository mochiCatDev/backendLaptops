const express = require("express");
const app = express();
const PUERTO = 3001;

app.listen(PUERTO, () => {
  console.log("Servidor está activo y escuchando...");
});