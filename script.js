function calcularPropina(total, porcentaje) {
    return total + (total * porcentaje / 100);
}
console.log("Tip calculator:", calcularPropina(100, 10));

function validarContraseña(password) {
    return password.length >= 8 &&
           /\d/.test(password) &&
           /[A-Z]/.test(password);
}
console.log("Password valid:", validarContraseña("Password1"));

const inventario = [
    { nombre: "Camisa", precio: 20 },
    { nombre: "Zapatos", precio: 50 }
];

function buscarProducto(nombre, inventario) {
    return inventario.find(producto => producto.nombre === nombre) || null;
}
console.log("Product found:", buscarProducto("Camisa", inventario));


function calcularPromedio(notas) {
    let suma = notas.reduce((acc, nota) => acc + nota, 0);
    return (suma / notas.length).toFixed(2);
}
console.log("Average:", calcularPromedio([4, 5, 3, 4]));

const usuarios = [
    { nombre: "Ana", edad: 25 },
    { nombre: "Luis", edad: 17 },
    { nombre: "Carlos", edad: 20 }
];

function filtrarUsuarios(usuarios, edadMinima) {
    return usuarios.filter(usuario => usuario.edad >= edadMinima);
}
console.log("Filtered users:", filtrarUsuarios(usuarios, 18));


function contarPalabras(texto) {
    return texto.trim().split(" ").length;
}
console.log("Word count:", contarPalabras("Hola mundo desde JavaScript"));

function retirarDinero(saldo, monto) {
    if (monto > saldo) {
        return "Fondos insuficientes";
    }
    return saldo - monto;
}
console.log("New balance:", retirarDinero(1000, 300));

function convertirMoneda(monto, monedaDestino) {
    if (monedaDestino === "USD") {
        return (monto / 4000).toFixed(2);
    } else if (monedaDestino === "EUR") {
        return (monto / 4500).toFixed(2);
    } else {
        return "Moneda no válida";
    }
}
console.log("Currency conversion:", convertirMoneda(100000, "USD"));