"use strict";

let checkColores = document.querySelector(".colores");
let inputColores = document.querySelector("input[name='colores']");
let formulario = document.querySelector(".formulario");
let usuario = document.querySelector(".campo_usuario");
let mensaje = document.querySelector(".campo_mensaje");
let divColores = document.querySelector(".divColores");
let colores = document.getElementsByName("color_preferido");



formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    if (validarUsuario(usuario.value) &&
        validarMensaje(mensaje.value) &&
        validarColores(colores)) {
        formulario.submit();
    }

})

checkColores.addEventListener("change", (event) => {



    let select = document.createElement("select");


    let defecto = document.createElement("option");
    defecto.value = "por_defecto";
    defecto.textContent = "Selecciona un color";
    defecto.selected = "true";
    select.id = "select";
    select.append(defecto);

    for (let i = 0; i < 10; i++) {
        let randoms = generarAleatorios();


        let opcion = document.createElement("option");
        opcion.textContent = `rgb(${randoms[0]},${randoms[1]},${randoms[2]})`;
        opcion.value = `rgb(${randoms[0]},${randoms[1]},${randoms[2]})`;
        opcion.style.backgroundColor = `rgb(${randoms[0]},${randoms[1]},${randoms[2]})`;

        select.append(opcion);
    }

    select.addEventListener("click", (event) => {
        document.body.style.backgroundColor = select.value;
    })

    checkColores.insertAdjacentElement("afterend", select);

    //CASI FUNCIONA, ENTRA CUANDO HAGO EL DESCHECKEO PERO NO BORRA  EL SELECT
    //PERO AL MENOS SI CAMBIA DE COLOR
    if (!inputColores.checked) {
        let randoms_2 = generarAleatorios();
        select.remove();
        console.log(select);
        document.body.style.backgroundColor = `rgb(${randoms_2[0]},${randoms_2[1]},${randoms_2[2]})`;
    }
})



usuario.addEventListener("blur", (event) => {
    if (!validarUsuario(usuario.value)) {
        mostrarMensajeError("El campo usuario es invalido", usuario);
    }
})


mensaje.addEventListener("blur", (event) => {
    if (!validarMensaje(mensaje.value)) {
        mostrarMensajeError("El campo mensaje es invalido", mensaje);
    }
})

divColores.addEventListener("change", (event) => {
    if (!validarColores(colores)) {
        mostrarMensajeError("Debes seleccionar al menos dos colores", divColores);
    }
})



//FUNCIONES 

function validarUsuario(usuario) {
    let regExp = /[0-9]/;
    if (usuario == '' || usuario == null) {
        return false;
    } else if (usuario.length > 5 || regExp.test(usuario)) {
        return false;
    }
    return true;

}


function validarMensaje(mensaje) {
    let regExp = /[¿¡]/;

    if (mensaje == '' || mensaje == null) {
        return false;
    } else if (mensaje.length < 5 || regExp.test(mensaje)) {
        return false;
    }
    return true;
}

function validarColores(colores) {
    let contador = 0;
    for (let color of colores) {
        console.log(contador);
        if (color.checked) {
            contador++;
        }
    }

    if (contador >= 2) {
        return true
    }
    return false;
}



function generarAleatorios() {
    let rand1 = Math.floor(Math.random() * 255);
    let rand2 = Math.floor(Math.random() * 255);
    let rand3 = Math.floor(Math.random() * 255);

    return [rand1, rand2, rand3];
}



let mostrarMensajeError = function (mensaje, elemento) {
    const alerta = document.createElement("p");
    //alerta.setAttribute("class", "error");
    alerta.classList.add("error");
    alerta.textContent = mensaje;
    alerta.className = "error";
    elemento.insertAdjacentElement("afterend",
        alerta);
    setTimeout(() => {
        alerta.remove();
    }, 3000)
}
