class Cuenta {
  titular: string;
  saldo: number;

  constructor(titular: string, saldo: number) {
    if (saldo < 0) throw new Error("El saldo no puede ser negativo.");
    this.titular = titular;
    this.saldo = saldo;
  }
}

class CuentaAhorro extends Cuenta {
  tasaInteres: number;

  constructor(titular: string, saldo: number, tasaInteres: number) {
    super(titular, saldo);
    this.tasaInteres = tasaInteres;
  }

  aplicarInteres() {
    this.saldo += this.saldo * (this.tasaInteres / 100);
  }
}

try {
  const cuenta = new CuentaAhorro("María", 1000, 5);
  cuenta.aplicarInteres();
  console.log("Saldo con interés:", cuenta.saldo); 
} catch (e) {
  console.log("Error:", (e as Error).message);
}

try {
  const cuentaMala = new CuentaAhorro("Pedro", -500, 5);
} catch (e) {
  console.log("Error:", (e as Error).message);
}