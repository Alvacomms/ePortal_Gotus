// Temario del curso.
// Cuestionario ("quiz"): la PRIMERA opción de cada pregunta es la correcta; en pantalla se mezclan.
// Se desbloquea cuando el estudiante ha reproducido todos los videos del tema.
// Para publicar un video, pega su enlace entre las comillas de "video".
// Sirve un enlace de YouTube o Vimeo, o la ruta de un archivo MP4 (ejemplo: "../Video/tema1.mp4").
var COURSE = {
	name: "CURSO ELECTRÓNICA INDUSTRIAL PARA INSTRUMENTACIÓN Y CONTROL",
	topics: [
		{ title: "Repaso de electricidad AC/DC", lessons: [
			{ title: "El circuito eléctrico básico", video: "../Video/tema1-1.mp4" },
			{ title: "Corriente alterna (AC) y corriente directa (DC)", video: "../Video/tema1-2.mp4" },
			{ title: "Ley de Ohm", video: "../Video/tema1-3.mp4" },
			{ title: "Armado de circuitos", video: "../Video/tema1-4.mp4" },
			{ title: "El multímetro y la medición", video: "../Video/tema1-5.mp4" },
			{ title: "Circuitos serie y paralelo", video: "../Video/tema1-6.mp4" },
			{ title: "Capacitor y circuito RC", video: "../Video/tema1-7.mp4" },
			{ title: "El osciloscopio portátil", video: "../Video/tema1-8.mp4" }
		], quiz: [
			{ question: "¿Qué ocurre cuando el circuito está abierto?",
			  options: ["No circula corriente", "La corriente aumenta", "El bombillo brilla más", "La batería entrega más voltaje"],
			  why: "La corriente necesita un camino cerrado. Al abrir el interruptor, el camino se interrumpe." },
			{ question: "¿Qué caracteriza a la corriente directa (DC)?",
			  options: ["Las cargas avanzan siempre en el mismo sentido", "Las cargas cambian de sentido periódicamente", "Solo existe en los tomacorrientes", "Se repite 60 veces por segundo"],
			  why: "En DC el sentido no cambia, como en una batería. La que cambia de sentido es la corriente alterna." },
			{ question: "Una fuente de 24 V alimenta una resistencia de 8 Ω. ¿Cuál es la corriente?",
			  options: ["3 A", "192 A", "0,33 A", "16 A"],
			  why: "Por la Ley de Ohm, I = V / R = 24 / 8 = 3 A." },
			{ question: "¿Para qué se coloca una resistencia junto a un LED?",
			  options: ["Para limitar la corriente y proteger el LED", "Para aumentar el voltaje de la batería", "Para cambiar el color de la luz", "Para almacenar energía"],
			  why: "Sin la resistencia circularía demasiada corriente y el LED se dañaría." },
			{ question: "¿Cómo se conecta el multímetro para medir corriente?",
			  options: ["En serie, abriendo el circuito", "En paralelo con la fuente", "En paralelo con la resistencia", "Con el circuito sin energía y el componente separado"],
			  why: "La corriente debe pasar a través del medidor. En paralelo con la fuente produciría un cortocircuito." },
			{ question: "Dos resistencias de 100 Ω en paralelo equivalen a:",
			  options: ["50 Ω", "200 Ω", "100 Ω", "10 000 Ω"],
			  why: "1 / R total = 1/100 + 1/100 = 2/100, así que R total = 50 Ω. En serie serían 200 Ω." },
			{ question: "Al cargar un circuito RC, ¿qué voltaje alcanza el capacitor después de una constante de tiempo (τ = R × C)?",
			  options: ["Cerca del 63 % del voltaje de la fuente", "El 100 %", "El 37 %", "El 10 %"],
			  why: "La carga es exponencial: en 1 τ llega al 63 % y en 5 τ está prácticamente completa. El 37 % es lo que queda al descargar durante 1 τ." },
			{ question: "En un osciloscopio a 5 ms/div, una señal completa un ciclo en 4 divisiones. ¿Cuál es su frecuencia?",
			  options: ["50 Hz", "20 Hz", "200 Hz", "5 Hz"],
			  why: "Período = 4 × 5 ms = 20 ms. Frecuencia = 1 / 0,020 s = 50 Hz." }
		] },
		{ title: "Electricidad y su relación con el magnetismo", video: "" },
		{ title: "Motor DC y principios de semiconductores", video: "" },
		{ title: "Transistor, amplificador operacional y acondicionamiento de señal", video: "" },
		{ title: "Lógica digital", video: "" }
	]
};
