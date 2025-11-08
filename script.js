let proyectos = [
    "Mi primera página web",
    "Pequeña calculadora con JavaScript",
    "Juego: Adivina el número"
];

function mostrarProyectos() {
    const lista = document.getElementById("lista-proyectos");
    lista.innerHTML = "";

    for (let i = 0; i < proyectos.length; i++) {
        let card = document.createElement("div");
        card.className = "proyecto-card";
        card.textContent = proyectos[i];
        lista.appendChild(card);
    }
}

function agregarProyecto() {
    let nuevo = prompt("Escribe el nombre del nuevo proyecto:");
    if (nuevo && nuevo.trim() !== "") {
        proyectos.push(nuevo.trim());
        mostrarProyectos();
    } else {
        alert("Debes escribir un nombre válido.");
    }
}

mostrarProyectos();

document.getElementById("btnAgregar").addEventListener("click", agregarProyecto);
