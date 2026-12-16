const express = require("express");
const app = express();
const PUERTO = 3001;
let siguienteId = 1;

app.use(express.json());

// EndPoint POST -> Recibe un objeto laptop en el body (sin id). Imprime el body en consola y retorna el objeto recibido agregando un id fijo.
app.post("/laptops", (req, res) => {
  console.log("=== Crear nueva latop ===");
  req.body.id = siguienteId++;
  res.send(req.body);
});

app.listen(PUERTO, () => {
  console.log("Servidor está activo y escuchando...");
});