// Tarea ES6 completada

export const promedio = (...notas) => {
    const suma = notas.reduce(
        (acumulado, nota) => acumulado + nota,
        0
    );

    return suma / notas.length;
};

export const estado = (
    nota,
    minima = 13
) =>
    nota >= minima
        ? "Aprobado"
        : "Desaprobado";

export const reporte = ({
    nombre,
    notas
}) => {

    const prom = promedio(...notas);

    return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

const version = "ES6+";

export default version;