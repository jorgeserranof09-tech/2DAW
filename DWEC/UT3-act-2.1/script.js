
"use strict";

let usuario = await obtenerCookie("nombreUsuario");
let mensaje = document.getElementById("mensaje");
let eliminar = document.getElementById("eliminar");


if (usuario != null) {

    let parrafo = document.createElement("p");
    parrafo.textContent = "¡Bienvenido de nuevo " + usuario + "!";
    mensaje.appendChild(parrafo);

} else {

    let parrafo = document.createElement("p");
    parrafo.textContent = "No estas identificado";
    mensaje.appendChild(parrafo);

    usuario = prompt("Introduce tu nombre de usuario:");

    if (usuario !== "" && usuario !== null) {
        await crearCookie("nombreUsuario", usuario, 365);
        localStorage.setItem("nombreUsuario", usuario);

        let parrafo2 = document.createElement("p");
        parrafo2.textContent = "Usuario identificado correctamente";
        mensaje.appendChild(parrafo2);
    } else {

        let parrafo2 = document.createElement("p");
        parrafo2.textContent = "No se ha podido identificar al usuario";
        mensaje.appendChild(parrafo2);
    }
}

let usuarioLocal = localStorage.getItem("nombreUsuario");

if (usuarioLocal !== null) {
    let parrafo = document.createElement("p");
    parrafo.textContent = "Usuario guardado en localStorage: " + usuarioLocal;
    mensaje.appendChild(parrafo);
}

eliminar.addEventListener("click", async function () {
    await cookieStore.delete("nombreUsuario");
    localStorage.removeItem("nombreUsuario");
    location.reload();

});





async function crearCookie(nombre, valor, dias) {

    await cookieStore.set({
        name: nombre,
        value: valor,
        expires: Date.now() + (dias * 24 * 60 * 60 * 1000)
    });
}


async function obtenerCookie(nombre) {
    let cookie = await cookieStore.get(nombre);

    if (cookie != null) {
        return cookie.value;
    }
    return null;
}
