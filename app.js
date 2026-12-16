const express = require("express");
const app = express();
const PUERTO = 3001;

app.use(express.json());

// EndPoint POST -> Recibe un objeto laptop en el body (sin id). Imprime el body en consola y retorna el objeto recibido agregando un id fijo.
app.post("/laptops", (req, res) => {
  console.log("=== Crear nueva latop ===");
  console.log("Verificando datos...");
  console.log(req.body);
  console.log(req.body.marca);
  res.send("¡Objeto creado exitosamente!");
});

app.listen(PUERTO, () => {
  console.log("Servidor está activo y escuchando...");
});