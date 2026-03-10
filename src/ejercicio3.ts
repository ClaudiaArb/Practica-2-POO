class Producto {
  nombre: string;
  precioBase: number;

  constructor(nombre: string, precioBase: number) {
    this.nombre = nombre;
    this.precioBase = precioBase;
  }
}

class ProductoFisico extends Producto {
  pesoKG: number;

  constructor(nombre: string, precioBase: number, pesoKG: number) {
    super(nombre, precioBase);
    this.pesoKG = pesoKG;
  }

  precioFinal(): number {
    return this.precioBase + this.pesoKG * 2;
  }
}

class ProductoDigital extends Producto {
  plataforma: string;

  constructor(nombre: string, precioBase: number, plataforma: string) {
    super(nombre, precioBase);
    this.plataforma = plataforma;
  }

  precioFinal(): number {
    return this.precioBase;
  }
}

try {
  const laptop = new ProductoFisico("Laptop", 800, 2.5);
  console.log(`Producto: ${laptop.nombre}`);
  console.log(`Precio final: $${laptop.precioFinal()}`); 

  const juego = new ProductoDigital("Minecraft", 29.99, "Steam");
  console.log(`Producto: ${juego.nombre}`);
  console.log(`Precio final: $${juego.precioFinal()}`); 
} catch (e) {
  console.log("Error:", (e as Error).message);
}