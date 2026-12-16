const express = require("express");
const app = express();
const PUERTO = 3001;
let siguienteId = 1;
let laptops = [];

app.use(express.json());

// EndPoint POST -> Recibe un objeto laptop en el body (sin id). Imprime el body en consola y retorna el objeto recibido agregando un id fijo.
app.post("/laptops", (req, res) => {
  console.log("-> Crear nueva latop");
  req.body.id = siguienteId++;
  laptops.push(req.body);
  res.send(req.body);
});

// Endpoint GET -> Busca en el array local la laptop por su id a travez de un Params.
app.get("/laptops/:id", (req, res) => {
  const id = Number(req.params.id);
  console.log("-> Consultar laptop por ID");
  const laptopEncontrada = laptops.find((laptop) => laptop.id === id);

  if (!laptopEncontrada) {
    res.status(404).send("Computadora no encontrada");
    return;
  }

  res.send(laptopEncontrada);
});

// Endpoint GET -> Busca en el array local la laptop por su id a travez de un Query Params o sino mostrar todos.
app.get("/laptops", (req, res) => {
  const id = Number(req.query.id);

  if (!id) {
    console.log("-> Consultar todas las latops");
    res.send(laptops);
    return;
  }

  console.log("-> Consultar laptop por ID");
  const laptopEncontrada = laptops.find((laptop) => laptop.id === id);

  if (!laptopEncontrada) {
    res.status(404).send("Computadora no encontrada");
    return;
  }

  res.send(laptopEncontrada);
});

app.listen(PUERTO, () => {
  console.log("Servidor está activo y escuchando...");
});
