import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Alumnos } from "./controller.js";

dotenv.config();

mongoose.connect(process.env.url)
  .then(() => {
      console.log('Conexión exitosa');
      Alumnos(); // Llamamos a la función aquí, una vez conectados
  })
  .catch((err) => console.error(err));

const app = express();
app.use(cors());
app.use(express.json()); 

app.listen(4000, () => console.log('Servidor iniciado en puerto 4000'));