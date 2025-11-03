// Exercício 01 - Exibe números de 1 a 10 usando do-while
let i = 1;
let out = "🔢 NÚMEROS DE 1 A 10 (do-while)\n\n";
do {
  out += `👉 ${i}\n`;
  i++;
} while (i <= 10);
alert(out);
