function factorialNumero(n) {
  //let n = 5;// 5*4*3*2*1=120
  let factorial = 1;
  for (let cont = n; cont > 1; cont--) {
    factorial *= cont;
  }

  //console.log("El factorial de", n, "es:", factorial);
  return factorial
}
// let num={numero: 5}
// let fac = factorialNumero(num.numero);
// fac = factorialNumero(6)
// Dado un arreglo de numeros presente el factoral de cada numero
function factorialArreglo(arr) {
  let factorial
  for (let i = 0; i < arr.length; i++) {
     factorial = factorialNumero(arr[i].x);
     console.log("El factorial de", arr[i].x, "es:", factorial);
  }
}

let numeros=[{x:3},{x:4},{x:5}]
//factorialArreglo(numeros)

function sumaDivisores(numero) {
  let suma = 0;
  for (let i = 1; i < numero; i++) {
    if (numero % i == 0) {
      suma += i;
    }
  }
  return suma // 6
}
function numeroPerfecto(numero) {
  let suma = sumaDivisores(numero);
  if (suma === numero) {
    console.log(numero + " es un número perfecto");
  } else {
    console.log(numero + " no es perfecto");
  }
}
//numeroPerfecto(6)
function perfectos(numeros){
    let per=0, perfes=[]
    for(let i=0;i< numeros.length;i++){
       per=sumaDivisores(numeros[i].num)
       if (per == numeros[i].num){
         //numeros[i].perfecto=true
         perfes.push(numeros[i])
       }
       
    }
    return perfes
}
debugger
numeros=[{num:5,perfecto:false},{num:6,perfecto:false},{num:28,perfecto:false}]
console.log(perfectos(numeros))


class EjerciciosNumeros{
    factorialNumero(n) {
        let factorial = 1;
        for (let cont = n; cont > 1; cont--) {
            factorial *= cont;
        }
        return factorial
    }
    factorialArreglo(arr) {
        let factorial
        for (let i = 0; i < arr.length; i++) {
            factorial = this.factorialNumero(arr[i].num);
            console.log("El factorial de", arr[i].x, "es:", factorial);
        }
    }
}

let ejer = new EjerciciosNumeros()
nume = {numero:10}
console.log(ejer.factorialNumero(nume.numero))
let arreglo=[{num:5},{num:6},{num:3}]
console.log(ejer.factorialArreglo(arreglo))
