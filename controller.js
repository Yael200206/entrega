import { Tabla_Alumnos } from './model.js'; 

export const Alumnos = async () => {
    const listaAlumnos = [
        { Alumno:"Maria Guadalupe Rangel Soria ", Materias:"Matematicas", Calificaciones:8, Faltas:2, Promedio:8.5, Grado:"Sexto grado" },
        { Alumno:"Juan Valentin Ramirez Rodriguez", Materias:"Ingles", Calificaciones:8, Faltas:2, Promedio:8.5, Grado:"Sexto grado" },
        { Alumno:"Ana Sofia Martinez Lopez", Materias:"Historia", Calificaciones:9, Faltas:1, Promedio:9.2, Grado:"Sexto grado" },
        { Alumno:"Carlos Eduardo Hernandez Garcia", Materias:"Matematicas", Calificaciones:7, Faltas:3, Promedio:7.4, Grado:"Sexto grado" },
        { Alumno:"Fernanda Isabel Torres Ruiz", Materias:"Ingles", Calificaciones:10, Faltas:0, Promedio:9.8, Grado:"Sexto grado" },
        { Alumno:"Luis Angel Mendoza Perez", Materias:"Geografia", Calificaciones:6, Faltas:4, Promedio:6.5, Grado:"Sexto grado" },
        { Alumno:"Valeria Nicole Castro Flores", Materias:"Etica", Calificaciones:8, Faltas:1, Promedio:8.7, Grado:"Sexto grado" },
        { Alumno:"Diego Alejandro Navarro Silva", Materias:"Ciencias Naturales", Calificaciones:7, Faltas:2, Promedio:7.8, Grado:"Sexto grado" },
        { Alumno:"Camila Guadalupe Ortega Ramos", Materias:"Matematicas", Calificaciones:9, Faltas:0, Promedio:9.4, Grado:"Sexto grado" },
        { Alumno:"Sofia Guadalupe Avila Avila", Materias:"Etica", Calificaciones:9, Faltas:0, Promedio:9, Grado:"Sexto grado" }
    ];

    try {
        await Tabla_Alumnos.insertMany(listaAlumnos);
        console.log("Datos insertados correctamente");
    } catch (error) {
        console.error("Error al insertar:", error);
    }
};