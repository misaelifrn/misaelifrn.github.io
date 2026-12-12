console.log("Funcionando!");

/* Lógica de tema */
const temaBtn = document.getElementById("themeBtn");
const sol = document.getElementById("claro");
const lua = document.getElementById("escuro");

const body = document.querySelector("body");

let isLight = false;

let linkMyPrayers = document.getElementById("linkMyPrayers");
let imgMyPrayers = document.getElementById("imgMyPrayers");

function mudarTema() {
    if (isLight == false) { // verificarTema() == false 
        body.classList.add("light"); 
        
        linkMyPrayers.href = "assets/images/myprayers-noite.png";
        imgMyPrayers.src = "assets/images/myprayers-noite.png";
        imgMyPrayers.alt = "myprayers-noite.png";

        localStorage.setItem('tema', 'light');
        isLight = true;
    } else {
        body.classList.remove("light"); 

        linkMyPrayers.href = "assets/images/myprayers-dia.png";
        imgMyPrayers.src = "assets/images/myprayers-dia.png";
        imgMyPrayers.alt = "myprayers-dia.png";

        localStorage.removeItem('tema');
        isLight = false;
    }
}

function verificarTema() {
    if (localStorage.getItem('tema') === 'light') {
        body.classList.add("light");
    } else {
        body.classList.remove("light");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    verificarTema();
    temaBtn.addEventListener("click", mudarTema);

    /* menu lógica */
    const burgerBtn = document.getElementById("burger");
    const nav = document.querySelector("nav");
    const ulNav = document.getElementById("ulNav");
    const aItensNav = document.querySelectorAll("aItensNav");

    let isAberto = false;

    burgerBtn.addEventListener("click", function () {
        if (isAberto == false) {
            nav.classList.add("menu-aberto");
            ulNav.classList.add("menu-aberto");

            isAberto = true;
        } else {
            nav.classList.remove("menu-aberto");
            ulNav.classList.remove("menu-aberto");

            isAberto = false;
        }
    });

    // aItensNav.addEventListener("click", function () {
    //     aItensNav.forEach(a => {
    //         nav.classList.remove("menu-aberto");
    //         ulNav.classList.remove("menu-aberto");
    //     });
    // });

    let idade = document.getElementById("idade");
    let date = new Date();
    idade.textContent = date.getFullYear() - 2009;

    let ano = document.getElementById("ano");
    if (date.getFullYear() == 2027) {
        ano.textContent = "4";
    } else {
        ano.textContent = "3";
    }
});
