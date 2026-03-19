function somar() {
  let n1 = parseFloat(document.getElementById("n1").value);
  let n2 = parseFloat(document.getElementById("n2").value);
  document.getElementById("resultado").innerText = "Resultado: " + (n1 + n2);
}

function subtrair() {
  let n1 = parseFloat(document.getElementById("n1").value);
  let n2 = parseFloat(document.getElementById("n2").value);
  document.getElementById("resultado").innerText = "Resultado: " + (n1 - n2);
}

function multiplicar() {
  let n1 = parseFloat(document.getElementById("n1").value);
  let n2 = parseFloat(document.getElementById("n2").value);
  document.getElementById("resultado").innerText = "Resultado: " + (n1 * n2);
}

function dividir() {
  let n1 = parseFloat(document.getElementById("n1").value);
  let n2 = parseFloat(document.getElementById("n2").value);
  if (n2 === 0) {
    document.getElementById("resultado").innerText = "Erro: divisão por zero!";
  } else {
    document.getElementById("resultado").innerText = "Resultado: " + (n1 / n2);
  }
}
