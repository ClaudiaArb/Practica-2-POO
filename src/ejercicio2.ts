class Persona {
  nombre: string;
  edad: number;

  constructor(nombre: string, edad: number) {
    if (edad <= 0) throw new Error("La edad debe ser mayor a 0.");
    this.nombre = nombre;
    this.edad = edad;
  }
}

class Estudiante extends Persona {
  carnet: string;

  constructor(nombre: string, edad: number, carnet: string) {
    super(nombre, edad);
    this.carnet = carnet;
  }

  presentarse() {
    console.log(`Soy ${this.nombre}, ${this.edad} años, carnet: ${this.carnet}`);
  }
}

class Docente extends Persona {
  especialidad: string;

  constructor(nombre: string, edad: number, especialidad: string) {
    super(nombre, edad);
    this.especialidad = especialidad;
  }

  presentarse() {
    console.log(`Soy ${this.nombre}, ${this.edad} años, especialidad: ${this.especialidad}`);
  }
}

try {
  const estudiante = new Estudiante("Carlos", 20, "EST-001");
  estudiante.presentarse();

  const docente = new Docente("Ana", 35, "Matemáticas");
  docente.presentarse();
} catch (e) {
  console.log("Error:", (e as Error).message);
}

try {
  const malo = new Estudiante("Test", -1, "XXX"); 
} catch (e) {
  console.log("Error:", (e as Error).message);
}