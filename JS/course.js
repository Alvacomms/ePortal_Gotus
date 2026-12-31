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
				group: topic.lessons && n === 0 ? name + ': ' + topic.title : ''
			});
		});
	});
	var buttons = [];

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
		var topic = entries[i];
		var local = localVideo(i);
		var video = parse(local || topic.video);
		title.textContent = topic.heading;
		player.textContent = '';
		if (video) {
			var el = document.createElement(video.tag);
			el.src = video.src;
			if (video.tag === 'video') el.controls = true;
			else el.allowFullscreen = true;
			player.appendChild(el);
		} else {
			player.textContent = 'Este tema todavía no tiene video.';
		}
		input.value = local;
		message.textContent = local ? 'Video guardado solo en este navegador.' : '';
		removeButton.hidden = !local;
		buttons.forEach(function (button, n) {
			button.classList.toggle('active', n === i);
		});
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
	});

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
