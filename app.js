// 1. Crear datos JSON
const alumnos = [
    { nombre: "Juan", nota: 7 },
    { nombre: "Ana", nota: 9 },
    { nombre: "Pedro", nota: 4 },
    { nombre: "Maria", nota: 10 },
    { nombre: "Lucas", nota: 6 }
];

document.addEventListener("DOMContentLoaded", () => {
    procesarDatos();
});

function procesarDatos() {
    // 2. Procesamiento de datos
    // Calcular Promedio
    const sumaTotal = alumnos.reduce((acc, alumno) => acc + alumno.nota, 0);
    const promedio = sumaTotal / alumnos.length;

    // Mejor y Peor alumno
    const mejorAlumno = alumnos.reduce((max, alu) => alu.nota > max.nota ? alu : max, alumnos[0]);
    const peorAlumno = alumnos.reduce((min, alu) => alu.nota < min.nota ? alu : min, alumnos[0]);

    renderizarDOM(promedio, mejorAlumno, peorAlumno);
    crearGrafico();
}

function renderizarDOM(promedio, mejor, peor) {
    // Mostrar resultados en los cards
    document.getElementById("promedio-val").innerText = promedio.toFixed(2);
    document.getElementById("mejor-val").innerText = `${mejor.nombre} (${mejor.nota})`;
    document.getElementById("peor-val").innerText = `${peor.nombre} (${peor.nota})`;

    // Renderizar Lista
    const listaUl = document.getElementById("lista-alumnos");
    alumnos.forEach(alu => {
        const li = document.createElement("li");
        li.textContent = `${alu.nombre}: ${alu.nota}`;
        listaUl.appendChild(li);
    });
}

function crearGrafico() {
    const graficoContenedor = document.getElementById("grafico");
    
    alumnos.forEach(alu => {
        // 4. Crear gráfico sin librerías (usando div como barras)
        const barra = document.createElement("div");
        barra.className = "barra";
        
        // Calculamos la altura (asumiendo nota máxima 10 = 100%)
        const altura = alu.nota * 10;
        barra.style.height = `${altura}%`;
        
        // Etiqueta de nota sobre la barra
        barra.innerHTML = `<span>${alu.nota}</span>`;
        barra.title = alu.nombre;
        
        graficoContenedor.appendChild(barra);
    });
}

// 5. Crear un documento PDF (Solo el dashboard)
function generarPDF() {
    window.print(); 
    // Nota: El CSS @media print se encarga de ocultar lo que no sea el dashboard.
}