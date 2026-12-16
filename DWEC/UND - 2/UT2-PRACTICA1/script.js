"use strict";

let numero = document.getElementById("nButtons");
let btn_crear = document.querySelector(".createButtons");
let btn_reset = document.querySelector(".reset");

btn_crear.addEventListener("click", (e) => {
    if (numero.value > 0) {
        for (let i = 0; i < numero.value; i++) {
            let random1 = Math.floor(Math.random() * 255);
            let random2 = Math.floor(Math.random() * 255);
            let random3 = Math.floor(Math.random() * 255);


            let btn = document.createElement("button");
            btn.id = i;
            btn.className = "boton";
            btn.value = `rgb(${random1} ${random2} ${random3})`;
            btn.textContent = `rgb(${random1},${random2},${random3})`;
            btn.style.margin = "0 5px 0 5px";
            btn.style.backgroundColor = `rgb(${random1} ${random2} ${random3})`;
            btn_crear.insertAdjacentElement("afterend", btn);
            btn.addEventListener("click", (e) => {
                document.body.style.background = btn.textContent;
            })

        }
    }
});

btn_reset.addEventListener("click", () => {
    let botones = document.querySelectorAll(".boton");

    botones.forEach((boton) => {
        boton.remove();
    });

    document.body.style.background = "black";
});
