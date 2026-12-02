"use strict";

let formulario = document.querySelector("#idForm1");
let select1 = document.getElementById("select1");
let select2 = document.getElementById("select2");

let localidades = {
    Alicante: ["Alicante Capital", "Elche", "Orihuela"],
    Castellón: ["Castellón Capital", "Oropesa", "Vinaroz"],
    Valencia: ["Valencia Capital", "Torrent", "Mislata"]
};


formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validar_select(select1, select2)) {
        MostrarMensajeError("DEBES ELEGIR AMBAS OPCIONES", select2);
    } else {
        formulario.submit();
    }
});


select1.addEventListener("change", (e) => {
    let provinciaSeleccionada = select1.value;

    //Con esto lo que hago es que cada vez que el usurio elija una opcion diferente
    //se cree un nuevo option limpiando lo anterior, 
    // ya que anteriormente me guardaba las ciudades del anterior select  
    select2.innerHTML = '<option value="" selected>Select no seleccionado</option>';

    if (provinciaSeleccionada !== "" && localidades[provinciaSeleccionada]) {
        let localidadesDeLaProvincia = localidades[provinciaSeleccionada];

        localidadesDeLaProvincia.forEach((ciudad) => {
            let opcion = document.createElement("option");
            opcion.textContent = ciudad;
            opcion.value = ciudad;

            if (ciudad === "Mislata") {
                opcion.selected = true;
            }

            select2.appendChild(opcion);
        });
    }
});


let MostrarMensajeError = (mensaje, elemento) => {
    let error = document.createElement("p");
    error.style.color = "red";
    error.textContent = mensaje; 

    elemento.insertAdjacentElement("afterend", error);

    setTimeout(() => {
        error.remove();
    }, 1000); 
};


function validar_select(selec1, selec2) {
    if (selec1.value !== "" && selec2.value !== "") {
        return true;
    }
    return false;
}