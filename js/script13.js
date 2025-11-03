// Exercício 13 - Exibe os dígitos de um número separadamente usando do-while
let numero = prompt("Digite um número inteiro:");
if (!numero || isNaN(parseInt(numero))) {
  alert("⚠️ Entrada inválida!");
} else {
  let nstr = String(Math.abs(parseInt(numero)));
  let i = 0;
  let saida = "🔢 DÍGITOS (do-while)\n\n";
  do {
    saida += `${nstr.charAt(i)} `;
    i++;
  } while (i < nstr.length);
  alert(saida);
}
