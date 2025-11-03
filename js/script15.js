// Exercício 15 - Média das idades até digitar 'fim' usando do-while
let somaTotal = 0;
let cont = 0;
do {
  let nome = prompt("Digite o nome (ou 'fim' para encerrar):");
  if (!nome) break;
  if (nome.toLowerCase() === 'fim') break;
  let idadev = parseInt(prompt("Digite a idade de " + nome + ":"));
  if (!isNaN(idadev)) { somaTotal += idadev; cont++; }
  else alert("⚠️ Idade inválida, ignorada.");
} while (true);
let mediaFinal = cont > 0 ? (somaTotal / cont).toFixed(2) : 0;
alert(`📊 MÉDIA DAS IDADES (do-while)\n\n👥 Pessoas: ${cont}\n✅ Média: ${mediaFinal}`);
