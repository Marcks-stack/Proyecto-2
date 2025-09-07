// Clase Encuesta
class Encuesta {
  constructor(pregunta) {
    this.pregunta = pregunta;
    this.opciones = [];
  }

  agregarOpcion(texto) {
    this.opciones.push({ texto, votos: 0 });
  }

  votar(indiceOpcion, usuario) {
    if (this.opciones[indiceOpcion]) {
      this.opciones[indiceOpcion].votos++;
      console.log(`${usuario} votó por: ${this.opciones[indiceOpcion].texto}`);
    } else {
      console.log(` ${usuario} intentó votar en una opción inexistente (índice: ${indiceOpcion}).`);
    }
  }

  mostrarResultados() {
    console.log(`\n Encuesta: ${this.pregunta}`);
    this.opciones.forEach((op, i) => {
      console.log(`   [${i}] ${op.texto} → ${op.votos} votos`);
    });
  }
}

// Clase SistemaEncuestas
class SistemaEncuestas {
  constructor() {
    this.encuestas = [];
  }

  crearEncuesta(pregunta, listaOpciones) {
    let encuesta = new Encuesta(pregunta);
    listaOpciones.forEach(opcion => encuesta.agregarOpcion(opcion));
    this.encuestas.push(encuesta);
    console.log(`Encuesta creada: "${pregunta}"`);
  }

  votar(indiceEncuesta, indiceOpcion, usuario) {
    if (this.encuestas[indiceEncuesta]) {
      this.encuestas[indiceEncuesta].votar(indiceOpcion, usuario);
      this.encuestas[indiceEncuesta].mostrarResultados();
    } else {
      console.log(` Encuesta no encontrada (índice: ${indiceEncuesta}).`);
    }
  }

  mostrarTodas() {
    console.log("\n ENCUESTAS DISPONIBLES:");
    this.encuestas.forEach((enc, i) => {
      console.log(`${i}. ${enc.pregunta}`);
    });
  }

  mostrarResultados() {
    console.log("\n=== RESULTADOS DE TODAS LAS ENCUESTAS ===");
    this.encuestas.forEach((encuesta, i) => {
      encuesta.mostrarResultados();
    });
    console.log("==========================================");
  }
}

// Ejemplo de uso.

let sistema = new SistemaEncuestas();

// Crear encuestas
sistema.crearEncuesta("¿Cuál es tu deporte favorito?", ["Fútbol", "Básquetbol", "Tenis", "Natación"]);
sistema.crearEncuesta("¿Cuál es tu estación favorita?", ["Verano", "Invierno", "Primavera", "Otoño"]);
sistema.crearEncuesta("¿Cuál es tu comida favorita?", ["Pizza", "Sushi", "Hamburguesa", "Ensalada"]);
sistema.crearEncuesta("¿Cuál es tu género musical favorito?", ["Rock", "Pop", "Jazz", "Clásica"]);
sistema.crearEncuesta("¿Cuál es tu película favorita?", ["Acción", "Comedia", "Drama", "Terror"]);
sistema.crearEncuesta("¿Cuál es tu color favorito?", ["Rojo", "Azul", "Verde", "Amarillo"]);
sistema.crearEncuesta("¿Cuál es tu animal favorito?", ["Perro", "Gato", "Pájaro", "Pez"]);
sistema.crearEncuesta("¿Cuál es tu hobby favorito?", ["Leer", "Viajar", "Cocinar", "Deporte"]);





//  usuario 1 vota.
sistema.votar(0, 0, "Usuario1"); // Usuario1 vota Fútbol
sistema.votar(1, 1, "Usuario1"); // Usuario1 vota Invierno
sistema.votar(2, 2, "Usuario1"); // Usuario1 vota Hamburguesa
sistema.votar(3, 0, "Usuario1"); // Usuario1 vota Rock
sistema.votar(4, 3, "Usuario1"); // Usuario1 vota Terror
sistema.votar(5, 1, "Usuario1"); // Usuario1 vota Azul
sistema.votar(6, 0, "Usuario1"); // Usuario1 vota Perro
sistema.votar(7, 2, "Usuario1"); // Usuario1 vota Cocinar


// usuario 2 vota.
sistema.votar(0, 1, "Usuario2"); // Usuario2 vota Básquetbol
sistema.votar(1, 0, "Usuario2"); // Usuario2 vota Verano
sistema.votar(2, 1, "Usuario2"); // Usuario2 vota Sushi
sistema.votar(3, 2, "Usuario2"); // Usuario2 vota Jazz
sistema.votar(4, 1, "Usuario2"); // Usuario2 vota Comedia
sistema.votar(5, 2, "Usuario2"); // Usuario2 vota Verde
sistema.votar(6, 1, "Usuario2"); // Usuario2 vota Gato
sistema.votar(7, 0, "Usuario2"); // Usuario2 vota Leer



// usuario 3 vota.
sistema.votar(0, 2, "Usuario3"); // Usuario3 vota Tenis
sistema.votar(1, 1, "Usuario3"); // Usuario3 vota Invierno
sistema.votar(2, 0, "Usuario3"); // Usuario3 vota Pizza
sistema.votar(3, 3, "Usuario3"); // Usuario3 vota Terror
sistema.votar(4, 0, "Usuario3"); // Usuario3 vota Acción
sistema.votar(5, 3, "Usuario3"); // Usuario3 vota Clásica
sistema.votar(6, 2, "Usuario3"); // Usuario3 vota Pájaro
sistema.votar(7, 1, "Usuario3"); // Usuario3 vota Viajar




//guardar los resultados en una variable
let resultados = sistema.encuestas.map((encuesta) => {
  return {
    pregunta: encuesta.pregunta,
    opciones: encuesta.opciones.map((opcion) => ({
      texto: opcion.texto,
      votos: opcion.votos
    }))
  };
}
);
console.log(resultados);
// sumar todos los votos
let totalVotos = resultados.reduce((total, encuesta) => {
  let votosEncuesta = encuesta.opciones.reduce((suma, opcion) => suma + opcion.votos, 0);
  return total + votosEncuesta;
}, 0);

console.log(`Total de votos: ${totalVotos}`);


