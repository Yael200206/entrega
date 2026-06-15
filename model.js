import mongoose from "mongoose";

const alumnoSchema = new mongoose.Schema({
    Alumno: String,
    Materias: String,
    Calificaciones: Number,
    Faltas: Number,
    Promedio: Number,
    Grado: String
});

export const Tabla_Alumnos = mongoose.model('Alumnos', alumnoSchema);