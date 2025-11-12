/* ============================================================
   1) Pedir un nombre y presentarlo
   ------------------------------------------------------------
   BOSQUEJO:
   1. Crear una variable llamada nombre.
   2. Mostrar en pantalla un saludo concatenando texto + variable.
============================================================ */
function presentarNombre() {
  let nombre = "Roberto Andres";
  console.log("Hola " + nombre + "!");
}
presentarNombre();


/* ============================================================
   2) Presentar un nombre carácter por carácter
   ------------------------------------------------------------
   BOSQUEJO:
   1. Recorrer la cadena desde 0 hasta longitud-1.
   2. Mostrar cada carácter en una línea.
============================================================ */
function nombreCaracterPorCaracter() {
  let nombre = "Roberto";
  for (let i = 0; i < nombre.length; i++) {
    console.log(nombre[i]);
  }
}
nombreCaracterPorCaracter();


/* ============================================================
   3) Buscar un carácter dentro de una frase
   ------------------------------------------------------------
   BOSQUEJO:
   1. Recorrer cada carácter.
   2. Comparar con la letra buscada (en minúscula o mayúscula).
   3. Contar las coincidencias.
============================================================ */
function buscarCaracter() {
  let frase = "La logica de programacion es divertida";
  let letra = "a";
  let contador = 0;

  for (let i = 0; i < frase.length; i++) {
    if (frase[i] === letra || frase[i] === letra.toUpperCase()) {
      contador++;
    }
  }

  console.log(`La letra '${letra}' aparece ${contador} veces.`);
}
buscarCaracter();


/* ============================================================
   4) Contar cuántas vocales hay en una frase
   ------------------------------------------------------------
   BOSQUEJO:
   1. Recorrer la frase.
   2. Si el carácter es vocal, incrementar contador.
============================================================ */
function contarVocales() {
  let frase = "Programar en JavaScript es divertido";
  let contador = 0;

  for (let i = 0; i < frase.length; i++) {
    let c = frase[i].toLowerCase();
    if (c === "a" || c === "e" || c === "i" || c === "o" || c === "u") {
      contador++;
    }
  }

  console.log("Cantidad de vocales:", contador);
}
contarVocales();


/* ============================================================
   5) Contar cuántas consonantes hay
   ------------------------------------------------------------
   BOSQUEJO:
   1. Si el carácter está entre 'a' y 'z' y no es vocal, es consonante.
============================================================ */
function contarConsonantes() {
  let frase = "Programar en JavaScript es divertido";
  let contador = 0;

  for (let i = 0; i < frase.length; i++) {
    let c = frase[i].toLowerCase();
    if ((c >= "a" && c <= "z") && !(c === "a" || c === "e" || c === "i" || c === "o" || c === "u")) {
      contador++;
    }
  }

  console.log("Cantidad de consonantes:", contador);
}
contarConsonantes();


/* ============================================================
   6) Contar cuántos dígitos hay en una frase
   ------------------------------------------------------------
   BOSQUEJO:
   1. Verificar si cada carácter está entre '0' y '9'.
============================================================ */
function contarDigitos() {
  let frase = "Tengo 2 perros y 3 gatos en 2025";
  let contador = 0;

  for (let i = 0; i < frase.length; i++) {
    if (frase[i] >= "0" && frase[i] <= "9") {
      contador++;
    }
  }

  console.log("Cantidad de dígitos:", contador);
}
contarDigitos();


/* ============================================================
   7) Contar signos de puntuación
   ------------------------------------------------------------
   BOSQUEJO:
   1. Revisar si el carácter pertenece al grupo de signos.
============================================================ */
function contarSignosPuntuacion() {
  let frase = "¡Hola! ¿Cómo estás? Bien, gracias.";
  let signos = ".,;:?!¡¿";
  let contador = 0;

  for (let i = 0; i < frase.length; i++) {
    if (signos.includes(frase[i])) {
      contador++;
    }
  }

  console.log("Cantidad de signos de puntuación:", contador);
}
contarSignosPuntuacion();


/* ============================================================
   8) Contar cuántas palabras hay en una frase
   ------------------------------------------------------------
   BOSQUEJO (fórmula simplificada por el docente):
   1. Iniciar contador en 1.
   2. Cada vez que haya un espacio seguido de un carácter distinto de espacio,
      significa que hay una nueva palabra.
============================================================ */
function contarPalabras() {
  let frase = "Aprender a programar mejora la logica mental";
  let contador = 1;

  for (let i = 0; i < frase.length - 1; i++) {
    if (frase[i] === " " && frase[i + 1] !== " ") {
      contador++;
    }
  }

  console.log("Número de palabras:", contador);
}
contarPalabras();


/* ============================================================
   9) Cambiar una frase a letra capital (sin split)
   ------------------------------------------------------------
   BOSQUEJO:
   1. La primera letra y cada letra que sigue a un espacio deben ir en mayúscula.
   2. Las demás en minúscula.
============================================================ */
function fraseLetraCapital() {
  let frase = "programar en javascript mejora el pensamiento";
  let resultado = "";

  for (let i = 0; i < frase.length; i++) {
    if (i === 0 || (frase[i - 1] === " " && frase[i] !== " ")) {
      resultado += frase[i].toUpperCase();
    } else {
      resultado += frase[i].toLowerCase();
    }
  }

  console.log("Frase en letra capital:", resultado);
}
fraseLetraCapital();


/* ============================================================
   10) Colocar la última letra de cada palabra en minúscula
   ------------------------------------------------------------
   BOSQUEJO:
   1. Si el siguiente carácter es un espacio o es el final,
      convertir el actual a minúscula.
============================================================ */
function ultimaLetraMinuscula() {
  let frase = "HOLA MUNDO BONITO";
  let resultado = "";

  for (let i = 0; i < frase.length; i++) {
    if (frase[i + 1] === " " || i === frase.length - 1) {
      resultado += frase[i].toLowerCase();
    } else {
      resultado += frase[i];
    }
  }
  alert("Frase modificada: " + resultado);
  console.log("Frase modificada:", resultado);
}
debugger;
ultimaLetraMinuscula();


/* ============================================================
   11) Saber cuántas palabras contienen más de 3 vocales
   ------------------------------------------------------------
   BOSQUEJO:
   1. Contar vocales dentro de cada palabra.
   2. Cuando se llegue a un espacio, revisar si la palabra tenía más de 3 vocales.
   3. Contar con la misma regla de palabras: if frase[i]==" " && frase[i+1]!=" " contadorPalabras++.
============================================================ */
function palabrasConMasDeTresVocales() {
  let frase = "La programacion educativa estimula la creatividad";
  let palabrasConMasVocales = 0;
  let contadorVocales = 0;
  let contadorPalabras = 1;

  for (let i = 0; i < frase.length; i++) {
    let c = frase[i].toLowerCase();

    if (c === "a" || c === "e" || c === "i" || c === "o" || c === "u") {
      contadorVocales++;
    }

    // Fin de palabra
    if (frase[i] === " " || i === frase.length - 1) {
      if (contadorVocales > 3) {
        palabrasConMasVocales++;
      }
      contadorVocales = 0;

      if (frase[i] === " " && frase[i + 1] !== " ") {
        contadorPalabras++;
      }
    }
  }

  console.log("Total de palabras:", contadorPalabras);
  console.log("Palabras con más de 3 vocales:", palabrasConMasVocales);
}
palabrasConMasDeTresVocales();

