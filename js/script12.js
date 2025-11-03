// Exercício 12 - Números ímpares de 1 a 50 usando do-while
let y = 1;
let imp = "🔢 NÚMEROS ÍMPARES DE 1 A 50 (do-while)\n\n";
do {
  if (y % 2 !== 0) imp += `${y} `;
  y++;
} while (y <= 50);
alert(imp);
