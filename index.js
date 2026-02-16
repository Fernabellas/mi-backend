require("dotenv").config();
const express = require("express");
const { OpenAI } = require("openai");

const app = express();
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente 🚀");
});

app.post("/mensaje", (req, res) => {
  const mensaje = req.body.mensaje;

  let respuesta;

  if (!mensaje) {
    respuesta = "No recibí ningún mensaje.";
  } else if (mensaje.toLowerCase().includes("hola")) {
    respuesta = "¡Hola! 👋 Estoy funcionando en modo simulación.";
  } else if (mensaje.toLowerCase().includes("precio")) {
    respuesta = "Nuestros precios varían según el plan. ¿Quieres más detalles?";
  } else {
    respuesta = `Recibí tu mensaje: "${mensaje}". Estoy en modo simulación pero todo funciona correctamente 🚀`;
  }

  res.json({ respuesta });
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});