// Tarea ES6 completada
// 
import mensaje, {
    curso,
    estudiantes
} from "./datos.js";

import version, {
    reporte
} from "./calculos.js";

console.log(mensaje);
console.log(version);

const nuevo = {
    ...estudiantes[0],
    nombre: "Ana María"
};

const todos = [
    ...estudiantes,
    nuevo
];

console.log(
    `Curso: ${curso}`
);

const lista =
    document.getElementById(
        "reportes"
    );

todos.forEach(
    estudiante => {

        const texto =
            reporte(
                estudiante
            );

        console.log(
            texto
        );

        lista.innerHTML +=
            `<li>${texto}</li>`;
    }
);