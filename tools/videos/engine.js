// Drawing helpers shared by the lesson scenes. Canvas is 1280x720.
var W = 1280, H = 720, ctx;
var C = { bg: '#14202c', panel: '#364150', blue: '#2fa8e8', yellow: '#f5b82e', red: '#ef5b5b', green: '#58c77a', white: '#ffffff', grey: '#9fb0c0' };

function line(points, color, width) {
	ctx.beginPath();
	points.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
	ctx.strokeStyle = color || C.white;
	ctx.lineWidth = width || 4;
	ctx.lineJoin = ctx.lineCap = 'round';
	ctx.stroke();
}
function rect(x, y, w, h, fill, stroke, r) {
	ctx.beginPath();
	ctx.roundRect(x, y, w, h, r === undefined ? 10 : r);
	if (fill) { ctx.fillStyle = fill; ctx.fill(); }
	if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); }
}
function circle(x, y, r, fill, stroke) {
	ctx.beginPath();
	ctx.arc(x, y, r, 0, 7);
	if (fill) { ctx.fillStyle = fill; ctx.fill(); }
	if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 4; ctx.stroke(); }
}
function text(s, x, y, size, color, align, bold) {
	ctx.font = (bold ? 'bold ' : '') + (size || 28) + 'px sans-serif';
	ctx.fillStyle = color || C.white;
	ctx.textAlign = align || 'center';
	ctx.textBaseline = 'middle';
	ctx.fillText(s, x, y);
}
// Dots that travel along a path to represent moving charge. "offset" is in pixels.
function dots(path, offset, color, gap) {
	gap = gap || 55;
	var lengths = [], total = 0, i;
	for (i = 1; i < path.length; i++) {
		lengths.push(Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
		total += lengths[i - 1];
	}
	for (var d = ((offset % gap) + gap) % gap; d < total; d += gap) {
		var rest = d;
		for (i = 0; rest > lengths[i]; i++) rest -= lengths[i];
		var k = rest / lengths[i];
		circle(path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k, 7, color || C.yellow);
	}
}
// Schematic symbols
function resistor(x, y, label, vertical, color) {
	ctx.save();
	ctx.translate(x, y);
	if (vertical) ctx.rotate(Math.PI / 2);
	rect(-55, -20, 110, 40, C.bg, color || C.white, 6);
	ctx.restore();
	if (label) text(label, vertical ? x + 32 : x, vertical ? y : y - 40, 26, color || C.white, vertical ? 'left' : 'center');
}
function battery(x, y, label) {
	rect(x - 45, y - 18, 90, 36, C.bg, null, 0);
	line([[x - 40, y - 14], [x + 40, y - 14]], C.red, 6);
	line([[x - 20, y + 14], [x + 20, y + 14]], C.white, 10);
	text('+', x + 60, y - 22, 30, C.red);
	text('−', x + 60, y + 22, 30);
	if (label) text(label, x - 60, y, 26, C.white, 'right');
}
function bulb(x, y, on) {
	if (on) { circle(x, y, 62, 'rgba(245,184,46,0.18)'); circle(x, y, 48, 'rgba(245,184,46,0.3)'); }
	circle(x, y, 32, on ? C.yellow : C.panel, C.white);
	line([[x - 14, y + 12], [x - 6, y - 10], [x + 6, y + 10], [x + 14, y - 12]], on ? C.red : C.grey, 3);
}

// A video is { title, steps: [[caption lines], seconds] , draw(step, p, t) }.
function frame(video, t) {
	var lesson = LESSONS[video];
	var step = 0, start = 0;
	while (step < lesson.steps.length - 1 && t >= start + lesson.steps[step][1]) start += lesson.steps[step++][1];
	var p = Math.min(1, (t - start) / lesson.steps[step][1]);
	ctx.fillStyle = C.bg;
	ctx.fillRect(0, 0, W, H);
	ctx.fillStyle = C.panel;
	ctx.fillRect(0, 0, W, 80);
	text('Tema 1.' + (video + 1) + ': ' + lesson.title, 30, 40, 34, C.white, 'left', true);
	text('Gotus eLearning', W - 30, 40, 24, C.blue, 'right', true);
	ctx.save();
	lesson.draw(step, p, t);
	ctx.restore();
	ctx.globalAlpha = Math.min(1, (t - start) * 3);
	rect(40, 575, W - 80, 118, C.panel);
	var lines = lesson.steps[step][0];
	lines.forEach(function (s, i) { text(s, W / 2, 634 + (i - (lines.length - 1) / 2) * 40, 29); });
	ctx.globalAlpha = 1;
	var all = lesson.steps.reduce(function (a, s) { return a + s[1]; }, 0);
	ctx.fillStyle = C.blue;
	ctx.fillRect(0, H - 8, W * Math.min(1, t / all), 8);
}
