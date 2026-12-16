"use strict";

let formulario = document.querySelector("#idForm1");
let email = document.getElementById("email");

let listaServidores = ["terra.es", "google.com", "marca.es", "yahoo.es"];


formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validar_correo(formulario.email.value)) {
        MostrarMensajeError("EMAIL INVALIDO", formulario.email);
    } else {
        formulario.submit();
    }
});


let MostrarMensajeError = (texto, elemento) => {

    let error = document.createElement("p");
    error.style.color = "red";
    error.textContent = texto;

    elemento.insertAdjacentElement("afterend", error);
    setTimeout(() => { error.remove() }, 1000);
}


function validar_correo(correo) {
    let correo_partido = correo.split("@");

    if (!listaServidores.includes(correo_partido[1])) {
        return false;
    } else {
        let regEx = /^[A-Za-z0-9_]+@[a-zA-Z]+.+[a-z]{2,}$/;
        return regEx.test(correo);
    }

}