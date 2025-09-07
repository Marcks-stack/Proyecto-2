
// Sistema de Encuestas con PF


// Estado inicial: lista de encuestas
let encuestas = [];

// Crear una nueva encuesta (no muta la lista original)
function crearEncuesta(listaEncuestas, titulo, opciones) {
    const nuevaEncuesta = {
        id: listaEncuestas.length + 1,
        titulo,
        opciones: opciones.map(opcion => ({ texto: opcion, votos: 0 }))
    };

    // Retorna una nueva lista con la encuesta agregada
    return [...listaEncuestas, nuevaEncuesta];
}

// Votar en una encuesta (no muta la lista original)
function votar(listaEncuestas, idEncuesta, opcionTexto) {
    return listaEncuestas.map(encuesta => {
        if (encuesta.id !== idEncuesta) return encuesta; // no se toca

        return {
            ...encuesta,
            opciones: encuesta.opciones.map(opcion =>
                opcion.texto === opcionTexto
                    ? { ...opcion, votos: opcion.votos + 1 }
                    : opcion
            )
        };
    });
}

// Mostrar resultados en consola
function mostrarResultados(listaEncuestas, idEncuesta) {
    const encuesta = listaEncuestas.find(e => e.id === idEncuesta);

    if (!encuesta) {
        console.log(` Encuesta con id ${idEncuesta} no encontrada.`);
        return;
    }

    console.log(`Resultados de: ${encuesta.titulo}`);
    encuesta.opciones.forEach(opcion => {
        console.log(`${opcion.texto}: ${opcion.votos} votos`);
    });
}


// Ejemplo de uso


// Crear encuestas

encuestas = crearEncuesta(encuestas, "¿Cuál es tu equipo de futbol favorito?", ["Colo Colo", "Universidad de Chile", "O'Higgins", "Cobreloa"]);
encuestas = crearEncuesta(encuestas, "¿Cuál es tu comida favorita?", ["Pizza", "Hamburguesa", "Sushi"]);
encuestas = crearEncuesta(encuestas, "¿Cuál es tu musica favorita?", ["Rock", "Pop", "Jazz", "Clásica"]);
encuestas = crearEncuesta(encuestas, "¿Cuál es tu color favorito?", ["Rojo", "Azul", "Verde", "Amarillo"]);
encuestas = crearEncuesta(encuestas, "¿Cuál es tu animal favorito?", ["Perro", "Gato", "Pájaro", "Pez"]);
encuestas = crearEncuesta(encuestas, "¿Cuál es tu estación del año favorita?", ["Primavera", "Verano", "Otoño", "Invierno"]);
encuestas = crearEncuesta(encuestas, "¿Cuál es tu deporte favorito?", ["Fútbol", "Baloncesto", "Tenis", "Natación"]);
encuestas = crearEncuesta(encuestas, "¿Cuál es tu peliculaChilena favorita?", ["Acción", "Comedia", "Drama", "Terror"]);


console.log(" Encuestas creadas:", encuestas);

// permitir que el  usuario 1 vote



encuestas = votar(encuestas, 1, "Colo Colo");
encuestas = votar(encuestas, 2, "Hamburguesa");
encuestas = votar(encuestas, 3, "Pop");
encuestas = votar(encuestas, 4, "Verde");
encuestas = votar(encuestas, 5, "Pájaro");
encuestas = votar(encuestas, 6, "Invierno");
encuestas = votar(encuestas, 7, "Fútbol");
encuestas = votar(encuestas, 8, "Comedia");

// permitir que el  usuario 2 vote
encuestas = votar(encuestas, 1, "Universidad de Chile");
encuestas = votar(encuestas, 2, "Sushi");
encuestas = votar(encuestas, 3, "Rock");
encuestas = votar(encuestas, 4, "Azul");
encuestas = votar(encuestas, 5, "Gato");
encuestas = votar(encuestas, 6, "Verano");
encuestas = votar(encuestas, 7, "Tenis");
encuestas = votar(encuestas, 8, "Drama");

// permitir que el  usuario 3 vote
encuestas = votar(encuestas, 1, "Universidad de Chile");
encuestas = votar(encuestas, 2, "Sushi");
encuestas = votar(encuestas, 3, "Rock");
encuestas = votar(encuestas, 4, "Rojo");
encuestas = votar(encuestas, 5, "Perro");
encuestas = votar(encuestas, 6, "Primavera");
encuestas = votar(encuestas, 7, "Natación");
encuestas = votar(encuestas, 8, "Acción");



// Mostrar resultados
mostrarResultados(encuestas, 1);
mostrarResultados(encuestas, 2);
mostrarResultados(encuestas, 3);
mostrarResultados(encuestas, 4);
mostrarResultados(encuestas, 5);
mostrarResultados(encuestas, 6);
mostrarResultados(encuestas, 7);
mostrarResultados(encuestas, 8);
