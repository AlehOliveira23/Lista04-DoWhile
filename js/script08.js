// Exercício 08 - Sequência de Fibonacci até N usando do-while
let limite = parseInt(prompt("Digite um número limite para Fibonacci:"));
if (isNaN(limite) || limite < 0) {
  alert("⚠️ Valor inválido!");
} else {
  let a = 0, b = 1;
  let seq = "🔁 FIBONACCI ATÉ N (do-while)\n\n";
  do {
    seq += `${a} `;
    let tmp = a + b;
    a = b;
    b = tmp;
  } while (a <= limite);
  alert(seq);
}
