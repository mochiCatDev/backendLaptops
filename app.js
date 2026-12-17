const express = require("express");
const app = express();
const PUERTO = 3001;
let siguienteId = 1;
let laptops = [];

function obtenerIndexLaptop(id, totalLaptops) {
  const index = Number(id) - 1;
  if (!Number.isInteger(index) || index < 0 || index >= totalLaptops) return -1;
  return index;
}

app.use(express.json());

// EndPoint POST -> Recibe un objeto laptop en el body (sin id). Imprime el body en consola y retorna el objeto recibido agregando un id fijo.
app.post("/laptops", (req, res) => {
  console.log("-> Crear nueva latop");

  const camposRequeridos = ["marca", "procesador", "memoria", "disco"];

  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    res.status(400).send("El cuerpo de la petición debe ser un objeto JSON");
    return;
  }

  const camposInvalidos = camposRequeridos.filter(
    (campo) =>
      typeof req.body[campo] !== "string" || req.body[campo].trim() === "",
  );

  if (camposInvalidos.length > 0) {
    res
      .status(400)
      .send("Datos inválidos o faltantes: " + camposInvalidos.join(", "));
    return;
  }

  const nuevaLaptop = {
    id: siguienteId++,
    marca: req.body.marca.trim(),
    procesador: req.body.procesador.trim(),
    memoria: req.body.memoria.trim(),
    disco: req.body.disco.trim(),
  };

  laptops.push(nuevaLaptop);
  console.log(nuevaLaptop); // Lo que pide el PDF, imprimir el objeto por consola.
  res.status(201).send(nuevaLaptop);
});

// Endpoint GET -> Busca en el array local la laptop por su id a travez de un Params.
app.get("/laptops/:id", (req, res) => {
  console.log("-> Consultar laptop por ID");

  const id = Number(req.params.id);
  const laptopEncontrada = laptops.find((laptop) => laptop.id === id);

  if (!laptopEncontrada)
    return res.status(404).send("Computadora no encontrada");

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
  console.log("Parametro Query ID: " + id);

  const laptopEncontrada = laptops.find((laptop) => laptop.id === id);

  if (!laptopEncontrada) {
    res.status(404).send("Computadora no encontrada");
    return;
  }

  res.send(laptopEncontrada);
});

// EndPoint PUT -> Actualiza una laptop a travez de su id
app.put("/laptops/:id", (req, res) => {
  console.log("-> Actualizar latop");
  console.log("Parametro ID: " + req.params.id);

  const index = obtenerIndexLaptop(req.params.id, laptops.length);

  if (index === -1)
    return res.status(404).json({ mensaje: "Laptop no encontrado." });

  // const id = laptops[index].id; Esta linea me sirve si quiero mantener el mismo id
  laptops[index] = req.body;
  // laptops[index].id = id; Por el momento lo dejare como si fuera que al actualizar pues el id tambien lo hace
  res.json({
    mensaje: "Latop actualizado.",
    laptop: laptops[index],
  });
});

// EndPoint DELETE -> Elimina una laptop a travez de su id y no retorna nada si todo sale bien
app.delete("/laptops/:id", (req, res) => {
  console.log("-> Eliminar latop");
  console.log("Parametro ID: " + req.params.id);

  const index = obtenerIndexLaptop(req.params.id, laptops.length);

  if (index === -1)
    return res.status(404).json({ mensaje: "Laptop no encontrado" });

  laptops.splice(index, 1);

  //const [eliminado] = laptops.splice(index, 1);
  // res.json({
  //   mensaje: "Laptop eliminado.",
  //   laptop: eliminado,
  // });
  // Comento este bloque de codigo por que segun el PDF pues no debo mandar nada

  res.send("");
});

app.listen(PUERTO, () => {
  console.log("Servidor está activo y escuchando...");
});
