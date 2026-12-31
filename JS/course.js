(function () {
	var current = 0;
	var list = document.getElementById('topic-list');
	var title = document.getElementById('topic-title');
	var player = document.getElementById('player');
	var form = document.getElementById('video-form');
	var input = document.getElementById('video-url');
	var message = document.getElementById('video-message');
	var removeButton = document.getElementById('video-remove');

	// One entry per video: a topic without lessons is its own entry.
	var entries = [];
	COURSE.topics.forEach(function (topic, t) {
		var name = 'Tema ' + (t + 1);
		(topic.lessons || [topic]).forEach(function (lesson, n) {
			var id = topic.lessons ? (t + 1) + '.' + (n + 1) : String(t + 1);
			entries.push({
				id: id,
				label: (topic.lessons ? id : name + ':') + ' ' + lesson.title,
				heading: 'Tema ' + id + ': ' + lesson.title,
				video: lesson.video,
				topic: t,
				group: topic.lessons && n === 0 ? name + ': ' + topic.title : ''
			});
		});
	});
	var buttons = [];
	var quizButtons = [];
	var videoCard = document.getElementById('video-card');
	var quizCard = document.getElementById('quiz-card');

	// Which lessons were watched, kept in this browser.
	var watched = {};
	try { watched = JSON.parse(localStorage.getItem('gotus-vistos')) || {}; } catch (e) { watched = {}; }

	function markWatched(i) {
		if (watched[entries[i].id]) return;
		watched[entries[i].id] = true;
		try { localStorage.setItem('gotus-vistos', JSON.stringify(watched)); } catch (e) { /* lasts until reload */ }
		refresh();
	}

	// Counts only the seconds really played, so jumping to the end does not count.
	function track(el, i) {
		function check() {
			var seconds = 0;
			for (var n = 0; n < el.played.length; n++) seconds += el.played.end(n) - el.played.start(n);
			if (el.duration && seconds >= el.duration * 0.9) markWatched(i);
		}
		el.addEventListener('timeupdate', check);
		el.addEventListener('ended', check);
	}

	function pending(t) {
		return entries.filter(function (entry) { return entry.topic === t && !watched[entry.id]; });
	}

	// Updates the check marks and the state of each quiz button.
	function refresh() {
		buttons.forEach(function (button, n) {
			button.textContent = (watched[entries[n].id] ? '✓ ' : '') + entries[n].label;
		});
		quizButtons.forEach(function (quiz) {
			var total = entries.filter(function (entry) { return entry.topic === quiz.topic; }).length;
			var left = pending(quiz.topic).length;
			quiz.button.textContent = (left ? '🔒 ' : '📝 ') + 'Cuestionario del Tema ' + (quiz.topic + 1) +
				(left ? ' (' + (total - left) + ' de ' + total + ' videos vistos)' : '');
			quiz.button.classList.toggle('locked', left > 0);
		});
	}

	function select(button) {
		buttons.concat(quizButtons.map(function (quiz) { return quiz.button; })).forEach(function (other) {
			other.classList.toggle('active', other === button);
		});
	}

	function add(parent, tag, content, className) {
		var el = document.createElement(tag);
		if (content) el.textContent = content;
		if (className) el.className = className;
		parent.appendChild(el);
		return el;
	}

	function shuffle(items) {
		for (var i = items.length - 1; i > 0; i--) {
			var j = Math.floor(Math.random() * (i + 1));
			var tmp = items[i]; items[i] = items[j]; items[j] = tmp;
		}
		return items;
	}

	function showQuiz(quiz) {
		var questions = COURSE.topics[quiz.topic].quiz;
		var left = pending(quiz.topic);
		select(quiz.button);
		videoCard.hidden = true;
		player.textContent = '';
		quizCard.hidden = false;
		quizCard.textContent = '';
		add(quizCard, 'h3', 'Cuestionario del Tema ' + (quiz.topic + 1));
		if (left.length) {
			add(quizCard, 'p', 'Para desbloquearlo, primero mira completos estos videos:');
			var missing = add(quizCard, 'ul');
			left.forEach(function (entry) { add(missing, 'li', entry.label); });
			return;
		}

		var quizForm = add(quizCard, 'form');
		var items = questions.map(function (q, n) {
			var box = add(quizForm, 'fieldset');
			add(box, 'legend', (n + 1) + '. ' + q.question);
			shuffle(q.options.slice()).forEach(function (option) {
				var label = add(box, 'label');
				var radio = add(label, 'input');
				radio.type = 'radio';
				radio.name = 'q' + n;
				radio.required = true;
				radio.value = option;
				label.appendChild(document.createTextNode(' ' + option));
			});
			return { q: q, box: box };
		});
		var submit = add(quizForm, 'button', 'Calificar', 'quiz-button');
		submit.type = 'submit';

		quizForm.addEventListener('submit', function (event) {
			event.preventDefault();
			var score = 0;
			items.forEach(function (item) {
				var chosen = item.box.querySelector('input:checked').value;
				var right = chosen === item.q.options[0];
				if (right) score++;
				item.box.disabled = true;
				var answer = add(item.box, 'div', '', right ? 'answer right' : 'answer wrong');
				add(answer, 'strong', right ? '✓ Correcto' : '✗ Incorrecto. Respuesta correcta: ' + item.q.options[0]);
				add(answer, 'p', 'Por qué: ' + item.q.why);
			});
			submit.remove();
			var result = add(quizForm, 'p', 'Resultado: ' + score + ' de ' + items.length, 'quiz-score');
			result.setAttribute('role', 'status');
			var retry = add(quizForm, 'button', 'Intentar de nuevo', 'quiz-button');
			retry.type = 'button';
			retry.addEventListener('click', function () { showQuiz(quiz); quizCard.scrollIntoView(); });
			result.scrollIntoView({ block: 'center' });
		});
	}

	var seenButton = document.getElementById('video-seen');
	seenButton.addEventListener('click', function () { markWatched(current); });

	function key(i) { return 'gotus-video-tema-' + entries[i].id; }

	// A link saved in this browser takes precedence over the published one.
	function localVideo(i) {
		try { return localStorage.getItem(key(i)) || ''; } catch (e) { return ''; }
	}

	// Turns a link into what the player needs, or null if it is not supported.
	function parse(url) {
		var m = url.match(/^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
		if (m) return { tag: 'iframe', src: 'https://www.youtube.com/embed/' + m[1] };
		m = url.match(/^https?:\/\/(?:www\.|player\.)?vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
		if (m) return { tag: 'iframe', src: 'https://player.vimeo.com/video/' + m[1] + (m[2] ? '?h=' + m[2] : '') };
		if (/^(https?:\/\/|\.\.\/)\S+\.(mp4|webm)$/i.test(url)) return { tag: 'video', src: url };
		return null;
	}

	function show(i) {
		current = i;
		quizCard.hidden = true;
		videoCard.hidden = false;
		var topic = entries[i];
		var local = localVideo(i);
		var video = parse(local || topic.video);
		title.textContent = topic.heading;
		player.textContent = '';
		seenButton.hidden = true;
		if (video) {
			var el = document.createElement(video.tag);
			el.src = video.src;
			if (video.tag === 'video') el.controls = true;
			else el.allowFullscreen = true;
			player.appendChild(el);
			// Only the published video counts, not a link pasted in this browser.
			if (!local && video.tag === 'video') track(el, i);
			if (!local && video.tag === 'iframe') {
				// YouTube and Vimeo do not report playback here: the student confirms it.
				seenButton.hidden = false;
			}
		} else {
			player.textContent = 'Este tema todavía no tiene video.';
		}
		input.value = local;
		message.textContent = local ? 'Video guardado solo en este navegador.' : '';
		removeButton.hidden = !local;
		select(buttons[i]);
	}

	entries.forEach(function (entry, i) {
		if (entry.group) {
			var heading = document.createElement('li');
			heading.className = 'topic-group';
			heading.textContent = entry.group;
			list.appendChild(heading);
		}
		var item = document.createElement('li');
		if (entry.id.indexOf('.') > 0) item.className = 'lesson';
		var button = document.createElement('button');
		button.type = 'button';
		button.textContent = entry.label;
		buttons.push(button);
		button.addEventListener('click', function () { show(i); });
		item.appendChild(button);
		list.appendChild(item);

		// The topic quiz goes after its last video.
		var last = !entries[i + 1] || entries[i + 1].topic !== entry.topic;
		if (last && COURSE.topics[entry.topic].quiz) {
			var quiz = { topic: entry.topic, button: add(add(list, 'li', '', 'quiz-item'), 'button') };
			quiz.button.type = 'button';
			quiz.button.addEventListener('click', function () { showQuiz(quiz); });
			quizButtons.push(quiz);
		}
	});
	refresh();

	form.addEventListener('submit', function (event) {
		event.preventDefault();
		var url = input.value.trim();
		if (!parse(url)) {
			message.textContent = 'Enlace no válido. Usa YouTube, Vimeo o un archivo MP4.';
			return;
		}
		try {
			localStorage.setItem(key(current), url);
		} catch (e) {
			message.textContent = 'El navegador no permitió guardar el enlace.';
			return;
		}
		show(current);
	});

	removeButton.addEventListener('click', function () {
		localStorage.removeItem(key(current));
		show(current);
	});

	document.getElementById('course-name').textContent = COURSE.name;
	show(0);
})();
