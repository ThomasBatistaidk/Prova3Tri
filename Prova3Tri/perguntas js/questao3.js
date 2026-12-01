let quantidade = 2;
let atraso = 0;

if (quantidade >= 3 && atraso <= 0 ) {
    console.log (`Você não pode alugar mais livros. ${quantidade} livros já alugados.`);
}  else if ( quantidade < 3 && atraso > 0) {
    console.log (`Você não pode alugar mais livros. ${atraso} dias atrasados.`);
} else if ( quantidade >=3 && atraso > 0) {
    console.log (`Você não pod alugar mais livros. ${quantidade} livros já alugaos e ${atraso} dias atrasados.`)
} else {
    console.log (`Você pode alugar mais livros.`)
}