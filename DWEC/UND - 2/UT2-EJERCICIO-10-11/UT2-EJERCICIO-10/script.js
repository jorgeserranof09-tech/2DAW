"use strict";

let formulario = document.querySelector("#idForm1");

const letras_validas = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N',
    'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E'];


formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validar_dni(dni.value)) {
        formulario.submit();
    } else {
        mostrarMensajeError("DNI INVALIDO", dni);
    }

})

dni.addEventListener("blur", function () {
    if (dni.value != "" && !validar_dni(dni.value)) {
        mostrarMensajeError("DNI INVALIDO", dni);
    }
});

let mostrarMensajeError = function (mensaje, elemento) {
    let alerta = document.createElement("p");

    alerta.style.color = "red";
    alerta.textContent = mensaje;

    elemento.insertAdjacentElement("afterend", alerta);
    setTimeout(() => {
        alerta.remove();
    }, 3000)
}


function validar_dni(dni) {
    let regEx = /^[0-9]{8}[A-Za-z]$/;
    if (regEx.test(dni)) {
        let numero = dni.slice(0, 8);
        let letra = dni.slice(8, 9);

        if (letras_validas[numero % 23] == letra.toUpperCase()) {
            return true;
        }
    }
    return false;

}