"use strict";

let texto1 = document.getElementById("text1");
let texto2 = document.getElementById("text2");



let formulario = document.querySelector("#idForm1");
console.log(formulario);
formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    if (validar_anagrama(texto1.value, texto2.value)) {
        formulario.submit();
    } else {
        mostrarMensajeError("ERROR: NO ES UN ANAGRAMA", texto1);
    }


});


let mostrarMensajeError = (mensaje, elemento) => {
    let error = document.createElement("p");
    error.textContent = mensaje;
    error.style.color = "red";

    elemento.insertAdjacentElement("afterend", error);
    setTimeout(() => { error.remove() }, 1000);
}

function validar_anagrama(texto1, texto2) {
    let tex1 = texto1.toLowerCase().split("").sort().join("");
    let tex2 = texto2.toLowerCase().split("").sort().join("");

    if (tex1 === tex2) {
        return true;
    }
    return false;
}