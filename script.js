var boolean = true;
console.log(`a variavel ${boolean} tem o tipo ${typeof(boolean)}`);

var boolean = 'true';
console.log(`a variavel ${boolean} tem o tipo ${typeof(boolean)}`);

//usando var global
var nome = 'bruno';
var nome = 'brunao';

//usando var local
function nomedafunçao() {
    var idade = 19;
    console.log(idade);
};


const constante = 'constante';
console.log(constante);


// comparaçao
var comparacao = '0' == 0;
console.log(comparacao);

//comparaçao identica
var comparacaoidentica = '0' === 0;
console.log(comparacaoidentica);

//operadores aritmeticos

var mult = 2 * 5;
console.log(Mult);

//operadores relacionais
//maior ou igual
var maiorouigual = 5 >= 2;
console.log(maiorouigual);

// operadores logicos
// & - todos os valores devem ser true
var e = true && true && false;
console.log(e);

// || - somente um valor deve ser true 
// ! - inverte os valores 
var inverte = !true;
console.log(inverte);

var nome = 'Bruno';
var sobrenome = 'muzzi';
var ano_atual = '2026';
var idade_completar = '19';
console.log(ano_atual - idade_completar)



