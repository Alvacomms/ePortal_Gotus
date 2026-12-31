// Renders each lesson to ../../Video/tema1-N.mp4. Needs Playwright and ffmpeg.
// Narration is added when ./audio exists (see narrate.py); without it the videos are silent.
// Usage: node render.js            (all lessons)
//        node render.js 3          (only lesson 3)
//        node render.js --stills DIR   (one PNG per step, for review)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const FPS = 20;

(async () => {
	const browser = await chromium.launch();
	const page = await browser.newPage();
	await page.setContent('<canvas width="1280" height="720"></canvas>');
	for (const file of ['engine.js', 'lessons.js']) await page.addScriptTag({ path: path.join(__dirname, file) });
	await page.evaluate(() => { ctx = document.querySelector('canvas').getContext('2d'); });
	// Stretch any step whose narration is longer than its planned time.
	const audio = path.join(__dirname, 'audio');
	const lengthsFile = path.join(audio, 'lengths.json');
	const speech = fs.existsSync(lengthsFile) ? JSON.parse(fs.readFileSync(lengthsFile)) : null;
	const durations = await page.evaluate((speech) => LESSONS.map((l, i) => {
		if (speech && speech[i].length !== l.steps.length) throw new Error('narration.json does not match lesson ' + (i + 1));
		return l.steps.map((s, n) => (s[1] = speech ? Math.max(s[1], Math.ceil(speech[i][n] + 1.5)) : s[1]));
	}), speech);
	const draw = (i, t, type) => page.evaluate(([i, t, type]) => {
		frame(i, t);
		return document.querySelector('canvas').toDataURL(type, 0.92).split(',')[1];
	}, [i, t, type]);

	const stills = process.argv[2] === '--stills' ? process.argv[3] : null;
	const only = !stills && process.argv[2] ? Number(process.argv[2]) - 1 : null;
	const out = path.join(__dirname, '..', '..', 'Video');
	fs.mkdirSync(out, { recursive: true });

	for (let i = 0; i < durations.length; i++) {
		if (only !== null && i !== only) continue;
		if (stills) {
			let start = 0;
			for (let s = 0; s < durations[i].length; s++) {
				const png = await draw(i, start + durations[i][s] * 0.8, 'image/png');
				fs.writeFileSync(path.join(stills, `l${i + 1}s${s + 1}.png`), Buffer.from(png, 'base64'));
				start += durations[i][s];
			}
			continue;
		}
		const seconds = durations[i].reduce((a, b) => a + b, 0);
		// Each narration clip starts half a second after its step appears.
		const inputs = [];
		const filters = [];
		if (speech) {
			let start = 0;
			durations[i].forEach((d, s) => {
				inputs.push('-i', path.join(audio, `l${i + 1}s${s + 1}.wav`));
				filters.push(`[${s + 1}:a]adelay=${start * 1000 + 500}:all=1[a${s}]`);
				start += d;
			});
			const mix = durations[i].map((d, s) => `[a${s}]`).join('');
			filters.push(`${mix}amix=inputs=${durations[i].length}:normalize=0,apad[a]`);
		}
		const sound = speech ? ['-filter_complex', filters.join(';'), '-map', '0:v', '-map', '[a]', '-c:a', 'aac', '-b:a', '96k', '-shortest'] : [];
		const ffmpeg = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', ...inputs, ...sound,
			'-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
			path.join(out, `tema1-${i + 1}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
		for (let n = 0; n < seconds * FPS; n++) {
			const jpg = await draw(i, n / FPS, 'image/jpeg');
			if (!ffmpeg.stdin.write(Buffer.from(jpg, 'base64'))) await new Promise(r => ffmpeg.stdin.once('drain', r));
		}
		ffmpeg.stdin.end();
		const code = await new Promise(r => ffmpeg.on('close', r));
		if (code !== 0) throw new Error('ffmpeg failed on lesson ' + (i + 1));
		console.log(`tema1-${i + 1}.mp4 ${seconds}s`);
	}
	await browser.close();
})();
