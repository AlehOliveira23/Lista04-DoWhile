// Exercício 04 - Média de 5 números inteiros usando do-while
let count = 1;
let soma = 0;
do {
  let val = parseInt(prompt(`Digite o ${count}º número (inteiro):`));
  if (!isNaN(val)) soma += val;
  else alert("⚠️ Entrada inválida, contado como 0.");
  count++;
} while (count <= 5);
let media = soma / 5;
alert(`📊 MÉDIA DOS 5 NÚMEROS (do-while)\n\n✅ Média: ${media.toFixed(2)}`);
