// Exercício 10 - Primeiros 20 números da sequência de Fibonacci usando do-while
let idx = 0;
let a1 = 0, b1 = 1;
let out20 = "🔁 20 NÚMEROS DE FIBONACCI (do-while)\n\n";
do {
  out20 += `${a1} `;
  let t = a1 + b1;
  a1 = b1;
  b1 = t;
  idx++;
} while (idx < 20);
alert(out20);
