"use strict";

let form = document.querySelector(".formulario");
let nombre_apellidos = form.idNombreApellidos;
let fechaNacimiento = form.idFechaNacimiento;
let email = form.idCorreo;
let sexo = form.nsexo;
let ciudad = form.idListaCiudades;
let aficiones = form.aficiones;
let mensaje = form.idMensaje;


let divRadio = document.querySelector(".divRadio");
let divAficiones = document.querySelector(".divAficiones");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (validar_NombreApellido(nombre_apellidos.value) &&
        validar_Email(email.value) &&
        validar_FechaNacimiento(fechaNacimiento.value) &&
        validar_Sexo(sexo.value) &&
        validar_Aficiones(aficiones) &&
        validar_Ciudad(ciudad.value) &&
        validar_Mensaje(mensaje.value)) {
        form.submit();
    }

})

nombre_apellidos.addEventListener("blur", function () {
    if (!validar_NombreApellido(nombre_apellidos.value)) {
        mostrarMensajeError("Debes rellenar este campo y que no contenga números", nombre_apellidos);
    }
});

fechaNacimiento.addEventListener("blur", function () {
    if (!validar_FechaNacimiento(fechaNacimiento.value)) {
        mostrarMensajeError("Este campo debe ser menor a 2010 y no estar vacío.", fechaNacimiento);
    }
});

email.addEventListener("blur", function () {
    if (!validar_Email(email.value)) {
        mostrarMensajeError("El correo esta mal escrito.", email);
    }
});

divRadio.addEventListener("blur", function () {
    if (!validar_Sexo(sexo.value)) {
        mostrarMensajeError("Debes seleccionar una de las opciones.", divRadio);
    }
});


ciudad.addEventListener("blur", function () {
    if (!validar_Ciudad(ciudad.value)) {
        mostrarMensajeError("Debes elegir una ciudad que no sea Almería", ciudad);
    }
});



mensaje.addEventListener("blur", function () {
    if (!validar_Mensaje(mensaje.value)) {
        mostrarMensajeError("El mensaje debe tener dos palabras y una longitud de 10", mensaje);
    }
});



divAficiones.addEventListener("change", function () {
    if (!validar_Aficiones(aficiones)) {
        mostrarMensajeError("Debes seleccionar dos o más aficiones.", divAficiones);
    }
});






// FUNCIONES //

let mostrarMensajeError = function (mensaje, elemento) {
    const alerta = document.createElement("p");
    //alerta.setAttribute("class", "error");
    alerta.classList.add("error");
    alerta.textContent = mensaje;
    alerta.style.color = "red";
    elemento.insertAdjacentElement("afterend",
        alerta);
    setTimeout(() => {
        alerta.remove();
    }, 4000)
}


function validar_NombreApellido(cadena) {
    let regEx = new RegExp(/[0-9]/);
    if (cadena !== '' && cadena !== null && !regEx.test(cadena)) {
        return true;
    }
    return false;
}

function validar_FechaNacimiento(fecha) {
    let anyo = fecha.split("-")[0];

    //Si es un numero entra en el if
    if (!isNaN(anyo) && anyo !== '') {
        if (anyo < 2010) {
            return true;
        }
    }
    return false;
}

let validar_Email = (email) => {
    return /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ0-9._-]+@+[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ0-9]+.+[a-zA-Z]{2,}$/.test(email);
}

let validar_Sexo = (sexo) => {

    if (sexo !== null && sexo !== '') {
        return true;
    }
    return false;
}


let validar_Aficiones = (aficiones) => {
    let contador = 0;

    for (let elemento of aficiones) {
        if (elemento.checked) {
            contador++;
        }
        console.log(contador);
        console.log("AQUIII");
    }
    if (contador >= 2) {
        return true;
    }
    return false;
}


let validar_Ciudad = (ciudad) => {
    if (ciudad.value !== 'Almería') {
        return true;
    }
    return false;
}


let validar_Mensaje = (mensaje) => {
    let palabras = mensaje.split(" ");
    if (palabras.length > 2 && contador_letras(palabras) > 10) {
        return true;
    }
    return false;
}


let contador_letras = (cadena) => {
    let contador = 0;
    for (let ele of cadena) {
        contador = ele.length + contador;
    }
    return contador;
}