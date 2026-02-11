// Simulador para controlar ingresos y egresos de dinero
const MARGEN_ALERTA = 0.8;
let presupuestoInicial = 0;
let totalGastado = 0;
let listaDeGastos = [];
// Comienza el proceso
function inicioSimulador() {
    alert(">>>>> Bienvenido <<<<<");
    // Ingresar el monto inicial y validacion de que sea un número con isNaN
    presupuestoInicial = parseFloat(prompt("¿Cual es tu presupuesto inicial?"));
    // utilizo el operador OR ( || )
    while (isNaN(presupuestoInicial) || presupuestoInicial <= 0) {
        alert("Error: Por favor ingresar un monto valido superior a 0.");
        presupuestoInicial = parseFloat(prompt("Cual es tu presupuesto real?"));
    }
    // continuar = true --->>> se repite el bucle
    let continuar = true;
    while (continuar) {
        let nombreGasto = prompt("¿En que vas a gastar? (Ej: Cafe, Nafta, Almuerzo)");
        let costo = parseFloat(prompt("Cuanto cuesta " + nombreGasto + "?"));
        if (!isNaN(costo) && costo > 0) {
            totalGastado += costo;
            listaDeGastos.push(nombreGasto);
            console.log("Registrado: " + nombreGasto + " | Acumulado: $" + totalGastado);
            // Si el gasto supera el 80%
            let limiteDinamico = presupuestoInicial * MARGEN_ALERTA;
            
            if (totalGastado >= limiteDinamico && totalGastado < presupuestoInicial) {
                alert("Has gastado mas del 80% de tu presupuesto disponible.");
            }
        } else {
            alert("Monto no valido. Solamente numeros.");
        }
        // continuar = false --->>> sale del bucle
        continuar = confirm("Quieres agregar otro gasto?");
    }
    finalizarSimulacion();
}
function finalizarSimulacion() {
    let saldoFinal = presupuestoInicial - totalGastado;
    let resumenProductos = listaDeGastos.join(", ");
    if (saldoFinal >= 0) {
        alert("✅ COMPRA FINALIZADA\n\n" +
            "Items: " + resumenProductos + "\n" +
            "Total Gastado: $" + totalGastado + "\n" +
            "Saldo Restante: $" + saldoFinal);
    } else {
        // Uso Math.abs (valor absoluto) para que se vea como un numero positivo
        let deuda = Math.abs(saldoFinal);
        alert("🚨 PRESUPUESTO EXCEDIDO\n\n" +
            "Has gastado: $" + totalGastado + "\n" +
            "Tu saldo era de: $" + presupuestoInicial + "\n" +
            "DEUDA GENERADA: $" + deuda + "\n\n" +
            "Items comprados: " + resumenProductos);
    }
// Fin del proceso ---  \n para nueva linea
    console.log("Fin del proceso. Saldo final: " + saldoFinal);
}

// Inicio
inicioSimulador();