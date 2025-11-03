// Exercício 06 - Divisores de um número inteiro positivo usando do-while
let num = parseInt(prompt("Digite um número inteiro positivo:"));
if (isNaN(num) || num <= 0) {
  alert("⚠️ Número inválido!");
} else {
  let d = 1;
  let out = `🔎 DIVISORES DE ${num} (do-while)\n\n`;
  do {
    if (num % d === 0) out += `${d} `;
    d++;
  } while (d <= num);
  alert(out);
}
