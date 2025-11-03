// Exercício 03 - Números pares de 1 a 50 usando do-while
let k = 1;
let pares = "🔢 NÚMEROS PARES DE 1 A 50 (do-while)\n\n";
do {
  if (k % 2 === 0) pares += `${k} `;
  k++;
} while (k <= 50);
alert(pares);
