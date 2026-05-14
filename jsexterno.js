const flag = document.getElementById("flag")
const form = document.getElementById("form")
const resposta = document.getElementById("resposta")
const msg = document.getElementById("msg")
const pontosSpan = document.getElementById("pontos")
const tempoSpan = document.getElementById("tempo")
const nivel = document.getElementById("nivel")

let pontos = 0
let tempo = 0
let atual
let cronometro


const facil = [
{pais:"Brasil", img:"https://flagcdn.com/w320/br.png"},
{pais:"Argentina", img:"https://flagcdn.com/w320/ar.png"},
{pais:"França", img:"https://flagcdn.com/w320/fr.png"},
{pais:"Alemanha", img:"https://flagcdn.com/w320/de.png"},
{pais:"Itália", img:"https://flagcdn.com/w320/it.png"},
{pais:"Espanha", img:"https://flagcdn.com/w320/es.png"},
{pais:"Portugal", img:"https://flagcdn.com/w320/pt.png"},
{pais:"Japão", img:"https://flagcdn.com/w320/jp.png"},
{pais:"Canadá", img:"https://flagcdn.com/w320/ca.png"},
{pais:"México", img:"https://flagcdn.com/w320/mx.png"}
]

const medio = [
{pais:"Suécia", img:"https://flagcdn.com/w320/se.png"},
{pais:"Noruega", img:"https://flagcdn.com/w320/no.png"},
{pais:"Finlândia", img:"https://flagcdn.com/w320/fi.png"},
{pais:"Dinamarca", img:"https://flagcdn.com/w320/dk.png"},
{pais:"Polônia", img:"https://flagcdn.com/w320/pl.png"},
{pais:"Grécia", img:"https://flagcdn.com/w320/gr.png"},
{pais:"Turquia", img:"https://flagcdn.com/w320/tr.png"},
{pais:"Coreia do Sul", img:"https://flagcdn.com/w320/kr.png"},
{pais:"Índia", img:"https://flagcdn.com/w320/in.png"},
{pais:"Austrália", img:"https://flagcdn.com/w320/au.png"}
]

const dificil = [
{pais:"Hungria", img:"https://flagcdn.com/w320/hu.png"},
{pais:"Tailândia", img:"https://flagcdn.com/w320/th.png"},
{pais:"Vietnã", img:"https://flagcdn.com/w320/vn.png"},
{pais:"Ucrânia", img:"https://flagcdn.com/w320/ua.png"},
{pais:"Romênia", img:"https://flagcdn.com/w320/ro.png"},
{pais:"Bulgária", img:"https://flagcdn.com/w320/bg.png"},
{pais:"Eslováquia", img:"https://flagcdn.com/w320/sk.png"},
{pais:"Croácia", img:"https://flagcdn.com/w320/hr.png"},
{pais:"Eslovênia", img:"https://flagcdn.com/w320/si.png"},
{pais:"Lituânia", img:"https://flagcdn.com/w320/lt.png"}
]


function novaPergunta(){

let lista

if(nivel.value === "facil") lista = facil
if(nivel.value === "medio") lista = medio
if(nivel.value === "dificil") lista = dificil

atual = lista[Math.floor(Math.random()*lista.length)]

flag.src = atual.img
}


// EVENTO 1
window.addEventListener("load", ()=>{

cronometro = setInterval(()=>{
tempo++
tempoSpan.textContent = tempo
},1000)

novaPergunta()

})


// EVENTO 2
form.addEventListener("submit", e=>{
e.preventDefault()

let resp = resposta.value.trim()

if(resp.toLowerCase() === atual.pais.toLowerCase()){
msg.textContent = "Acertou!"
pontos++
}else{
msg.textContent = "Errado!"
}

pontosSpan.textContent = pontos
resposta.value = ""

novaPergunta()

})


// EVENTO 3
nivel.addEventListener("change", ()=>{
pontos = 0
tempo = 0
pontosSpan.textContent = pontos
tempoSpan.textContent = tempo
novaPergunta()
})


// EVENTO 4
flag.addEventListener("mouseenter", ()=>{
msg.textContent = "Dica: começa com " + atual.pais[0]
})


// EVENTO 5
resposta.addEventListener("input", ()=>{
msg.textContent = ""
})