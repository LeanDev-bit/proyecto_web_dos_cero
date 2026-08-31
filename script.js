
document.getElementById("btnaccion").addEventListener("click", () => {
    alert("Funciona?");
});

document.getElementById("btnsalir").addEventListener("click", () => {
    alert("Saliendo...");
});

function mostrarMensaje(texto, tipo = "info") {
    const div = document.getElementById("mensaje");

    if (!div) return;

    div.textContent = texto;
    div.style.display = "block";
    div.style.color = (tipo === "error") ? "#b00020" : "#0a6b1a";
    div.style.background = (tipo === "error") ? "#ffe1e1" : "#e6f8ea";
    div.style.border = (tipo === "error") ? "1px solid #b00020" : "1px solid #0a6b1a";
    div.style.borderRadius = "8px";
    div.style.padding = "12px 16px";
    div.style.margin = "15px auto";
    div.style.width = "90%";
    div.style.maxWidth = "450px";
}

document.getElementById("formRegistro").addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const edad = parseInt(document.getElementById("edad").value, 10);

    if (nombre.length < 3) {
        mostrarMensaje("El nombre debe tener al menos 3 caracteres", "error");
        return;
    }

    if (isNaN(edad) || edad < 18) {
        mostrarMensaje("Debes ser mayor de edad para registrarte", "error");
        return;
    }

    if (!email || !email.includes("@")) {
        mostrarMensaje("El email es obligatorio y debe ser válido", "error");
        return;
    }

    mostrarMensaje("Registro exitoso. BIEN HECHO " + nombre, "success");
});