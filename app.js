// 1️⃣ Crear array vacío
let lista = [];

// 2️⃣ Pedir 3 números
for (let i = 0; i < 3; i++) {
    let num = parseFloat(prompt("Ingrese el número " + (i + 1) + ":"));
    lista.push(num);
}

// 3️⃣ Ordenamiento Burbuja (orden creciente)
let n;

do {
    n = 0;

    for (let i = 0; i < lista.length - 1; i++) {

        if (lista[i] > lista[i + 1]) {
            // Intercambio
            let temp = lista[i];
            lista[i] = lista[i + 1];
            lista[i + 1] = temp;

            n = 1;
        }
    }

} while (n != 0);

// 4️⃣ Evaluar resultados
let menor = lista[0];
let mayor = lista[lista.length - 1];

if (menor === mayor) {
    document.write("<h2>Los tres números son iguales: " + menor + "</h2>");
} else {
    document.write("<h2>El número menor es: " + menor + "</h2>");
    document.write("<h2>El número mayor es: " + mayor + "</h2>");
}

console.log("Lista ordenada:", lista);