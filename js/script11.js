// Exercício 11 - Soma dos pares entre 1 e N usando do-while
let N = parseInt(prompt("Digite um número inteiro (N) para somar pares até N:"));
if (isNaN(N) || N < 1) {
  alert("⚠️ Valor inválido!");
} else {
  let ii = 1;
  let somaP = 0;
  do {
    if (ii % 2 === 0) somaP += ii;
    ii++;
  } while (ii <= N);
  alert(`🧮 SOMA DOS PARES ATÉ ${N} (do-while)\n\n✅ Resultado: ${somaP}`);
}
