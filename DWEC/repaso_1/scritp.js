"use strict";

let btn_crear = document.querySelector(".createButtons");
console.log(btn_crear);
let btn_reiniciar = document.querySelector(".reset");

btn_crear.addEventListener("click", (event) => {
    let numero = document.querySelector(".inputNButtons");


    if(numero.value > 0 ) {
        for(let i = 0; i < numero.value; i++) {
            let randoms = generarRandoms();
            let btn = document.createElement("button");
            btn.className = "btn";
            btn.textContent = `rgb(${randoms[1]}, ${randoms[2]}, ${randoms[3]}`;
            btn.style.backgroundColor = `rgb(${randoms[1]}, ${randoms[2]}, ${randoms[3]}`;
            btn.addEventListener("click",(event) => {
                body.style.backgroundColor = btn.value;
            })
            btn_crear.insertAdjacentElement("afterend",btn);
            console.log(btn.value);
        }
    }
})


btn_reiniciar.addEventListener("click",(event) => {
    let randoms = generarRandoms();
    let btns = document.querySelectorAll(".btn");
    btns.forEach(element => {
        element.remove();
    });
    document.body.style.backgroundColor = `rgb(${randoms[1]}, ${randoms[2]}, ${randoms[3]}`;
}) 


function generarRandoms() {
    let numeros_random = [];
    numeros_random[1] =  Math.floor(Math.random()*255);
    numeros_random[2] = Math.floor(Math.random()*255);
    numeros_random[3] = Math.floor(Math.random()*255);

    return numeros_random;
}