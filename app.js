const express = require("express");
const app = express();
const PUERTO = 3001;
let siguienteId = 1;
let laptops = [];

app.use(express.json());

// EndPoint POST -> Recibe un objeto laptop en el body (sin id). Imprime el body en consola y retorna el objeto recibido agregando un id fijo.
app.post("/laptops", (req, res) => {
  console.log("=== Crear nueva latop ===");
  req.body.id = siguienteId++;
  laptops.push(req.body);
  res.send(req.body);
});

app.get("/laptops/:id", (req, res) => {
  const id = req.params.id;
  console.log("=== Consultar laptop por ID ===");
  const laptopEncontrada = laptops.find((laptop) => laptop.id == id);
  console.log(laptopEncontrada);
  res.send(laptopEncontrada);
});

app.listen(PUERTO, () => {
  console.log("Servidor está activo y escuchando...");
});
