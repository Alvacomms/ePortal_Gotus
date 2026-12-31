// The eight lessons of Tema 1. Edit the captions or drawings and run: node render.js
var LESSONS = [];
function loop(x1, y1, x2, y2) { return [[x1, y1], [x2, y1], [x2, y2], [x1, y2], [x1, y1]]; }

LESSONS.push({
	title: 'El circuito eléctrico básico',
	steps: [
		[['Un circuito eléctrico es un camino cerrado por donde circula la corriente.'], 8],
		[['La fuente (batería) entrega la energía: el voltaje que empuja las cargas.'], 9],
		[['Los conductores (cables) llevan la corriente de un punto a otro.'], 8],
		[['La carga (un bombillo) transforma la energía eléctrica en luz y calor.'], 9],
		[['El interruptor abre o cierra el camino.', 'Circuito abierto: no circula corriente.'], 9],
		[['Circuito cerrado: la corriente sale del polo positivo,', 'recorre el circuito y regresa al polo negativo.'], 11],
		[['Resumen: fuente + conductores + carga + control.'], 8]
	],
	draw: function (step, p, t) {
		var on = step >= 5;
		line([[640, 160], [340, 160], [340, 480], [940, 480], [940, 160], [760, 160]], step === 2 ? C.blue : C.white, step === 2 ? 8 : 4);
		line([[640, 160], on ? [760, 160] : [740, 100]], C.green, 8);
		circle(640, 160, 8, C.green); circle(760, 160, 8, C.green);
		if (on) dots(loop(340, 160, 940, 480), t * 120);
		battery(340, 320, 'Batería 9 V');
		bulb(940, 320, on);
		var tags = [null, [340, 250, 'FUENTE'], [640, 515, 'CONDUCTOR'], [940, 235, 'CARGA'], [700, 215, 'INTERRUPTOR']];
		if (tags[step]) text(tags[step][2], tags[step][0], tags[step][1], 30, C.yellow, 'center', true);
		text(on ? 'CERRADO' : 'ABIERTO', 640, 320, 44, on ? C.green : C.grey, 'center', true);
	}
});

LESSONS.push({
	title: 'Corriente alterna (AC) y corriente directa (DC)',
	steps: [
		[['La corriente es el movimiento de cargas eléctricas. Puede ser de dos tipos.'], 8],
		[['Corriente directa (DC): las cargas avanzan siempre en el mismo sentido.'], 10],
		[['Fuentes de DC: baterías, paneles solares y cargadores de celular.'], 9],
		[['Corriente alterna (AC): las cargas cambian de sentido periódicamente.'], 10],
		[['La AC llega por los tomacorrientes, a 50 o 60 Hz según el país.', '60 Hz significa 60 ciclos completos en cada segundo.'], 11],
		[['La AC se transforma fácilmente para transportarla a larga distancia.', 'Los equipos electrónicos la convierten en DC con un rectificador.'], 11],
		[['Precaución: el voltaje de un tomacorriente puede causar la muerte.'], 8]
	],
	draw: function (step, p, t) {
		[['DC', 200, C.green], ['AC', 420, C.blue]].forEach(function (row) {
			var ac = row[0] === 'AC', y = row[1], color = row[2];
			ctx.globalAlpha = (step >= 1 && step <= 2 && ac) || (step >= 3 && step <= 4 && !ac) ? 0.25 : 1;
			text(row[0], 90, y, 54, color, 'center', true);
			rect(170, y - 22, 380, 44, C.panel);
			dots([[180, y], [540, y]], ac ? 45 * Math.sin(t * 3) : t * 90, C.yellow, 60);
			line([[640, y - 90], [640, y + 90]], C.grey, 2);
			line([[640, y], [1220, y]], C.grey, 2);
			text('voltaje', 650, y - 80, 20, C.grey, 'left'); text('tiempo', 1215, y + 20, 20, C.grey, 'right');
			var wave = [];
			for (var x = 0; x <= 570; x += 5) wave.push([640 + x, ac ? y - 65 * Math.sin((x - t * 90) / 40) : y - 55]);
			line(wave, color, 6);
		});
		ctx.globalAlpha = 1;
		if (step === 6) text('¡PELIGRO!', 360, 310, 48, C.red, 'center', true);
	}
});

LESSONS.push({
	title: 'Ley de Ohm',
	steps: [
		[['La Ley de Ohm relaciona voltaje (V), corriente (I) y resistencia (R).'], 8],
		[['Voltaje: el empuje, en voltios (V). Corriente: el flujo, en amperios (A).', 'Resistencia: la oposición al flujo, en ohmios (Ω).'], 11],
		[['V = I × R      I = V / R      R = V / I'], 10],
		[['Ejemplo: 12 V sobre 6 Ω producen  I = 12 / 6 = 2 A.'], 10],
		[['Si duplicamos la resistencia a 12 Ω, la corriente baja a 1 A.'], 10],
		[['Si duplicamos el voltaje a 24 V (con 6 Ω), la corriente sube a 4 A.'], 10],
		[['Más voltaje, más corriente. Más resistencia, menos corriente.'], 8]
	],
	draw: function (step, p, t) {
		var v = step === 5 ? 24 : 12, r = step === 4 ? 12 : 6, i = v / r;
		line(loop(150, 170, 650, 470));
		dots(loop(150, 170, 650, 470), t * 60 * i);
		battery(150, 320);
		text(v + ' V', 240, 320, 34, C.red, 'left', true);
		resistor(650, 320, null, true, C.blue);
		text(r + ' Ω', 690, 320, 34, C.blue, 'left', true);
		text('I = ' + i + ' A', 400, 320, 48, C.yellow, 'center', true);
		line([[1000, 150], [830, 440], [1170, 440], [1000, 150]], C.white, 5);
		line([[913, 298], [1087, 298]]); line([[1000, 298], [1000, 440]]);
		text('V', 1000, 240, 60, C.red, 'center', true);
		text('I', 935, 375, 60, C.yellow, 'center', true);
		text('R', 1065, 375, 60, C.blue, 'center', true);
	}
});

LESSONS.push({
	title: 'Armado de circuitos',
	steps: [
		[['La protoboard permite armar circuitos sin soldar.'], 8],
		[['Los rieles laterales (+ y −) están unidos a lo largo.', 'En el centro, cada columna de 5 agujeros está unida.'], 11],
		[['Con la fuente desconectada, coloca la resistencia de 470 Ω.', 'Protege al LED limitando la corriente.'], 10],
		[['Coloca el LED respetando la polaridad:', 'la pata larga (ánodo) va hacia el positivo.'], 10],
		[['Une con cables: positivo → resistencia → LED → negativo.'], 10],
		[['Revisa las conexiones y que no haya cortocircuitos.', 'Luego conecta la batería de 9 V.'], 10],
		[['El LED enciende. Corriente aproximada: (9 V − 2 V) / 470 Ω = 15 mA.'], 10]
	],
	draw: function (step, p, t) {
		rect(260, 110, 760, 440, '#e8e4d8');
		var col = function (n) { return 310 + n * 44; }, x, y;
		line([[290, 135], [990, 135]], C.red, 3); line([[290, 525], [990, 525]], '#2563c9', 3);
		for (var n = 0; n < 16; n++) {
			x = col(n);
			if (step === 1) { rect(x - 9, 208, 18, 120, 'rgba(47,168,232,0.45)'); rect(x - 9, 352, 18, 120, 'rgba(47,168,232,0.45)'); }
			[160, 500, 220, 244, 268, 292, 316, 364, 388, 412, 436, 460].forEach(function (yy) { circle(x, yy, 4, '#55606b'); });
		}
		text('+', 275, 160, 34, C.red); text('−', 275, 500, 34, '#2563c9');
		if (step >= 2) {
			line([[col(3), 268], [col(7), 268]], '#8a8f95', 5);
			rect(col(3) + 40, 254, 96, 28, '#d9b27c');
			[['#f5d000', 55], ['#7b3fa0', 73], ['#7a4a21', 91], ['#c9a227', 115]].forEach(function (b) { rect(col(3) + b[1], 254, 9, 28, b[0], null, 0); });
			text('470 Ω', col(5), 235, 24, C.bg, 'center', true);
		}
		if (step >= 3) {
			var on = step === 6;
			line([[col(7), 292], [col(8), 230]], '#8a8f95', 4); line([[col(9), 292], [col(8) + 20, 230]], '#8a8f95', 4);
			if (on) circle(col(8) + 10, 215, 55, 'rgba(239,91,91,0.35)');
			circle(col(8) + 10, 215, 24, on ? '#ff3b3b' : '#a83a3a');
			text('LED', col(8) + 10, 175, 24, C.bg, 'center', true);
			text('ánodo (+)', col(7) - 5, 340, 22, C.bg); text('cátodo (−)', col(9) + 25, 340, 22, C.bg);
		}
		if (step >= 4) {
			line([[col(3), 160], [col(3), 292]], C.red, 7);
			line([[col(9), 316], [col(9) + 44, 400], [col(9) + 44, 500]], '#222', 7);
		}
		if (step >= 5) {
			line([[190, 290], [220, 160], [290, 160]], C.red, 6);
			line([[190, 380], [220, 500], [290, 500]], '#111', 6);
			line([[190, 290], [220, 160], [290, 160]], C.red, 6);
			rect(70, 270, 130, 130, C.panel, C.white);
			text('9 V', 135, 335, 36, C.yellow, 'center', true);
			if (step === 6) dots([[190, 290], [220, 160], [col(3), 160], [col(3), 268], [col(7), 268]], t * 90);
		}
	}
});

LESSONS.push({
	title: 'El multímetro y la medición',
	steps: [
		[['El multímetro mide voltaje, corriente y resistencia.', 'Punta negra en COM; punta roja según lo que se va a medir.'], 11],
		[['Voltaje: selecciona V (DC o AC) y conecta EN PARALELO,', 'tocando los dos extremos del elemento.'], 11],
		[['Corriente: pasa la punta roja a mA o A, abre el circuito', 'y conecta el medidor EN SERIE.'], 11],
		[['¡Nunca midas corriente en paralelo con la fuente!', 'Se produce un cortocircuito.'], 10],
		[['Resistencia: selecciona Ω con el circuito SIN energía', 'y el componente separado.'], 10],
		[['Si no conoces el valor, comienza por la escala más alta.'], 8]
	],
	draw: function (step, p, t) {
		rect(850, 100, 330, 450, C.yellow, null, 26);
		rect(885, 130, 260, 100, '#c8d8b8');
		var modes = ['----', '9.00 V', '19.1 mA', '¡ERROR!', '470 Ω', 'AUTO'];
		text(modes[step], 1015, 180, 50, C.bg, 'center', true);
		circle(1015, 330, 62, C.panel, C.bg);
		var angle = [-1.57, -2.5, -0.6, -0.6, 0.5, -1.57][step];
		line([[1015, 330], [1015 + 55 * Math.cos(angle), 330 + 55 * Math.sin(angle)]], C.white, 8);
		text('V', 925, 275, 30, C.bg); text('mA', 1110, 275, 30, C.bg); text('Ω', 1110, 385, 30, C.bg);
		var amps = step === 2 || step === 3;
		[['mA/A', 915, C.red], ['COM', 1015, C.bg], ['VΩ', 1115, C.red]].forEach(function (j) {
			circle(j[1], 470, 16, j[2]); text(j[0], j[1], 510, 24, C.bg, 'center', true);
		});
		var red = [amps ? 915 : 1115, 470], black = [1015, 470];
		if (step === 2) {
			line([[150, 180], [300, 180]]); line([[420, 180], [580, 180], [580, 460], [150, 460], [150, 180]]);
		} else if (step !== 4) {
			line(loop(150, 180, 580, 460));
		}
		if (step !== 4) battery(150, 320);
		else { line([[580, 180], [580, 460]]); }
		resistor(580, 320, '470 Ω', true);
		var a = null, b = null;
		if (step === 1 || step === 4) { a = [580, 250]; b = [580, 390]; }
		if (step === 2) { a = [300, 180]; b = [420, 180]; dots([[150, 180], [300, 180]], t * 60); dots([[420, 180], [580, 180], [580, 460], [150, 460]], t * 60); }
		if (step === 3) { a = [330, 180]; b = [330, 460]; circle(330, 320, 45 + 8 * Math.sin(t * 9), 'rgba(239,91,91,0.5)'); text('✕', 330, 320, 70, C.red, 'center', true); }
		if (a) {
			line([red, [red[0], 560], [720, 560], [720, a[1]], a], C.red, 4);
			line([black, [black[0], 540], [690, 540], [690, b[1]], b], '#05080b', 6);
			circle(a[0], a[1], 9, C.red); circle(b[0], b[1], 9, C.grey);
		}
	}
});

LESSONS.push({
	title: 'Circuitos serie y paralelo',
	steps: [
		[['En serie, los elementos van uno detrás de otro: hay un solo camino.'], 9],
		[['La corriente es la misma en todos y el voltaje se reparte.', 'R total = R1 + R2 = 100 Ω + 100 Ω = 200 Ω'], 11],
		[['En serie, si un bombillo se daña, todos se apagan.'], 9],
		[['En paralelo, cada elemento tiene su propio camino.'], 9],
		[['El voltaje es el mismo en cada rama y la corriente se reparte.', '1 / R total = 1/R1 + 1/R2;  con dos de 100 Ω: 50 Ω'], 11],
		[['En paralelo, si un bombillo se daña, los demás siguen encendidos.', 'Así se conectan las luces de una casa.'], 11]
	],
	draw: function (step, p, t) {
		var parallel = step >= 3;
		var broken = step === 2 || step === 5;
		text(parallel ? 'PARALELO' : 'SERIE', 640, 125, 42, C.yellow, 'center', true);
		battery(250, 340);
		if (!parallel) {
			line(loop(250, 200, 1000, 480));
			if (!broken) dots(loop(250, 200, 1000, 480), t * 60);
			bulb(480, 200, !broken); bulb(760, 200, !broken);
			text('R1', 480, 270, 30); text('R2', 760, 270, 30);
			if (broken) text('✕', 760, 200, 70, C.red, 'center', true);
		} else {
			line(loop(250, 200, 1000, 480)); line([[650, 200], [650, 480]]);
			dots([[250, 480], [250, 200], [650, 200]], t * 110);
			dots([[650, 200], [650, 480], [250, 480]], t * 55);
			if (!broken) { dots([[650, 200], [1000, 200], [1000, 480], [650, 480]], t * 55); }
			bulb(650, 340, true); bulb(1000, 340, !broken);
			text('R1', 720, 340, 30); text('R2', 1070, 340, 30);
			if (broken) text('✕', 1000, 340, 70, C.red, 'center', true);
		}
	}
});

LESSONS.push({
	title: 'Capacitor y circuito RC',
	steps: [
		[['Un capacitor almacena energía en un campo eléctrico, entre dos placas.', 'Su capacidad se mide en faradios (F).'], 11],
		[['En un circuito RC, la resistencia limita la corriente de carga.'], 9],
		[['Constante de tiempo: τ = R × C', 'Ejemplo: 10 kΩ × 100 µF = 1 segundo.'], 10],
		[['Al cargar, en 1 τ alcanza el 63 % del voltaje de la fuente.', 'En 5 τ está prácticamente cargado (99 %).'], 12],
		[['Al descargar, en 1 τ le queda el 37 % de su voltaje.'], 12],
		[['Usos: temporizadores, filtros y fuentes de alimentación.', 'Respeta la polaridad de los capacitores electrolíticos.'], 11]
	],
	draw: function (step, p, t) {
		// One second of video equals one time constant while charging or discharging.
		var discharge = step === 4;
		var secs = step === 3 || step === 4 ? Math.max(0, p * this.steps[step][1] - 2) : (step >= 5 ? 5 : 0);
		var tau = Math.min(5, step === 5 ? 5 : secs);
		var level = discharge ? Math.exp(-tau) : 1 - Math.exp(-tau);
		line([[130, 180], [280, 180]]); line([[390, 180], [480, 180], [480, 300]]); line([[480, 340], [480, 460], [130, 460], [130, 180]]);
		if (discharge) line([[130, 180], [130, 460]]); else battery(130, 320, '');
		resistor(335, 180, 'R = 10 kΩ');
		line([[425, 300], [535, 300]], C.blue, 10); line([[425, 340], [535, 340]], C.blue, 10);
		text('C = 100 µF', 480, 500, 26);
		for (var k = 0; k < Math.round(level * 6); k++) { text('+', 437 + k * 17, 280, 28, C.red); text('−', 437 + k * 17, 362, 28, C.blue); }
		if (tau > 0 && tau < 5) dots([[130, 460], [130, 180], [480, 180], [480, 300]], (discharge ? -1 : 1) * t * 130 * Math.exp(-tau / 2));
		var x0 = 660, y0 = 470, sx = 110, sy = 300;
		line([[x0, 130], [x0, y0], [x0 + 570, y0]], C.grey, 3);
		text('Voltaje en C', x0, 108, 24, C.grey, 'left'); text('100 %', x0 - 10, y0 - sy, 20, C.grey, 'right');
		for (var n = 1; n <= 5; n++) text(n + 'τ', x0 + n * sx, y0 + 25, 22, C.grey);
		var mark = discharge ? 0.37 : 0.63;
		line([[x0, y0 - sy * mark], [x0 + sx, y0 - sy * mark], [x0 + sx, y0]], C.yellow, 2);
		text(discharge ? '37 %' : '63 %', x0 - 10, y0 - sy * mark, 22, C.yellow, 'right');
		var curve = [];
		for (var u = 0; u <= tau + 0.001; u += 0.05) curve.push([x0 + u * sx, y0 - sy * (discharge ? Math.exp(-u) : 1 - Math.exp(-u))]);
		if (curve.length > 1) line(curve, C.green, 6);
	}
});

LESSONS.push({
	title: 'El osciloscopio portátil',
	steps: [
		[['El osciloscopio muestra cómo cambia el voltaje en el tiempo.'], 8],
		[['Eje vertical: voltaje (V/división).', 'Eje horizontal: tiempo (s/división).'], 10],
		[['Conecta la pinza a tierra del circuito y la punta a la señal.', 'Verifica que la sonda y el equipo coincidan: x1 o x10.'], 11],
		[['El disparo (trigger) mantiene la imagen de la señal estable.'], 9],
		[['Amplitud pico a pico: 4 divisiones × 1 V = 4 Vpp.'], 10],
		[['Período: 4 divisiones × 5 ms = 20 ms.', 'Frecuencia: f = 1 / 0,020 s = 50 Hz.'], 11],
		[['No midas la red eléctrica sin equipo y sonda adecuados para ello.'], 9]
	],
	draw: function (step, p, t) {
		rect(300, 95, 680, 465, C.yellow, null, 24);
		var x0 = 340, y0 = 140, d = 50;
		rect(x0, y0, 12 * d, 8 * d, '#06140c', null, 0);
		for (var i = 0; i <= 12; i++) line([[x0 + i * d, y0], [x0 + i * d, y0 + 400]], '#1f4a33', 1);
		for (var j = 0; j <= 8; j++) line([[x0, y0 + j * d], [x0 + 600, y0 + j * d]], j === 4 ? '#3f7a5a' : '#1f4a33', 1);
		var shift = step >= 3 ? 0 : t * 130, wave = [];
		for (var x = 0; x <= 600; x += 4) wave.push([x0 + x, y0 + 200 - 100 * Math.sin((x - shift) * Math.PI / 100)]);
		line(wave, C.green, 4);
		text('1 V/div    5 ms/div', 640, 120, 24, C.bg, 'center', true);
		if (step === 1) { text('VOLTAJE ↕', 180, 340, 30, C.yellow, 'center', true); text('TIEMPO ↔', 1110, 340, 30, C.yellow, 'center', true); }
		if (step === 2) {
			line([[300, 420], [170, 420], [130, 330]], C.grey, 8); circle(130, 325, 12, C.red); text('Señal', 130, 290, 28);
			line([[190, 420], [190, 500]], '#05080b', 5); text('Tierra', 190, 525, 28);
		}
		if (step === 3) { line([[x0, y0 + 200], [x0 + 600, y0 + 200]], C.red, 2); text('T', x0 + 615, y0 + 200, 30, C.red, 'center', true); }
		if (step === 4) { line([[x0 + 50, y0 + 100], [x0 + 50, y0 + 300]], C.white, 5); text('4 Vpp', x0 + 100, y0 + 225, 34, C.white, 'left', true); }
		if (step === 5) { line([[x0 + 50, y0 + 80], [x0 + 250, y0 + 80]], C.white, 5); text('20 ms', x0 + 150, y0 + 55, 34, C.white, 'center', true); }
		if (step === 6) text('¡PRECAUCIÓN!', 1125, 340, 34, C.red, 'center', true);
	}
});
