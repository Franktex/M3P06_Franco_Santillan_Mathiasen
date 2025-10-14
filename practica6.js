function esLetraValida(letra) {
  const letrasValidas = "abcdefghijklmnñopqrstuvwxyzáéíóú";
  letra = letra.toLowerCase();

  return letra.length === 1 && letrasValidas.includes(letra);
}

function pedirLetras() {
  const letrasIngresadas = []; 
  let letra = prompt("Escribí una letra (o cancelá para salir):");

  while (letra !== null) {

    if (letra.length > 1) {
      alert("Las letras deben introducirse de una en una.");
    }

    else if (!esLetraValida(letra)) {
      alert("Sólo se pueden introducir letras.");
    }

    else {
      alert(`Ingresaste la letra: ${letra}`);
      letrasIngresadas.push(letra);
    }

    letra = prompt("Escribí otra letra (o cancelá para salir):");
  }

  alert(`Programa finalizado.\nLetras ingresadas: ${letrasIngresadas}`);
}

pedirLetras();