
const botao = document.querySelector(".converter")
const euro2 = document.querySelector(".valordiff")

function convertvalor() {
    const input = document.querySelector(".input").value
    const valor2 = document.querySelector(".valor-2") // Real
    const valor = document.querySelector(".valor") // DOlar e euro 

    const dolar = 5.39
    const euro = 6.22



    if (euro2.value == "dolares") {
        valor.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(input / dolar)
    }


    if (euro2.value == "euros") {
        valor.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(input / euro)
    }

    valor2.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(input)



}
function trocaeuro() {
    const textmoney = document.getElementById('text-money')

    if (euro2.value == 'dolares') {
        textmoney.innerHTML = 'Dolar americano'
    }

    if (euro2.value == 'euros') {
        textmoney.innerHTML = 'Euro'
    }


}


euro2.addEventListener('change', trocaeuro)
botao.addEventListener("click", convertvalor)


