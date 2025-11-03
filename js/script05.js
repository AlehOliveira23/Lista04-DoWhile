// Exercício 05 - Tabuada de um número até 10 usando do-while
let n = parseInt(prompt("Digite um número para ver a tabuada (do-while):"));
if (isNaN(n)) {
  alert("⚠️ Valor inválido!");
} else {
  let i = 1;
  let res = `📋 TABUADA DO ${n} (do-while)\n\n`;
  do {
    res += `${n} x ${i} = ${n*i}\n`;
    i++;
  } while (i <= 10);
  alert(res);
}
