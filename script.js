//let cameraAberta = 'Karina';

//cameraAberta = 'Igor'
//console.log(cameraAberta);

// const CPF = 5555555555;

// CPF = 11111111111;
//console.log(CPF);

// Tipos de dados

//String
// number
// boolean
// null
// NaN
// Undefined

// let nome = 'Jef';
// let premio = "computador";
// let quantidade = 1;

//console.log(typeof(quantidade));

//console.log(`${nome} vai sortear ${quantidade} ${premio}`);

// Operadores de comparação ou relacionais

// =
// ==
// ===
// !=
// !==
// >
// <
// >=
// <=

// let num1 = 2;
// let num2 = "2";

//console.log(num1 === num2);
//console.log(num1 != num2);
//console.log(num1 !== num2);

// Operadores lógicos

// && (and)
// || (or)
// ! (not) 

//console.log(true && false);
//console.log(true && true);
//console.log(false || true);
//console.log(false || false);
//console.log(!(3 > 2));

// Condicionais

// let cameraAberta = true;

// if (!cameraAberta) {
//     console.log("Vine vai te dar um computador");
// } else {
//     console.log("Vine não vai te dar um computador");
// }

// let CNH = false;

// let idade = 20;

// if (CNH && idade >= 18) {
//     console.log('Você pode dirigir');
// } else {
//    console.log('Você não deve dirigir');
// }

// Condicional ternária
// condição ? true - executa : false - outro código
// let idade = 18;
// let mensagem = idade >= 18 ? "Pode comprar bebidas alcoolicas" : "Você não pode comprar bebidas alcoolicas"

// console.log(mensagem);

const resultado = document.querySelector("#resultado");

const nome = prompt('Digite seu nome:');
const idade = Number(prompt("Digite sua idade:"));

if (nome === "" || isNaN(idade)) {
    resultado.textContent = "Preencha os dados corretamente";
    resultado.style.background = "red";
} else if (idade < 12) {
    resultado.textContent = `Usuário: ${nome} - Status: criança`;
    resultado.style.background = "blue";
} else if (idade < 18) {
    resultado.textContent = `Usuário: ${nome} - Status: adolescente`;
    resultado.style.background = "yellow";
} else {
    resultado.textContent = `Usuário: ${nome} - Status: adulto`;
    resultado.style.background = "lightgreen"
}