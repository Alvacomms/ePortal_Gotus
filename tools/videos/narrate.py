"""Turns narration.json into one WAV per step, in ./audio, using the Kokoro voice model.

Usage: python narrate.py MODEL.onnx VOICE.bin
Needs: pip install kokoro-onnx soundfile
The model and voice files come from these npm packages (download with "npm pack"):
  kokoro-q8-shards  MODEL.onnx = the kokoro-q8.part0..5.bin files joined in order
  kokoro-js         VOICE.bin  = voices/em_alex.bin
"""
import json, os, sys, tempfile
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

here = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(here, "audio")
os.makedirs(out, exist_ok=True)

voices = os.path.join(tempfile.mkdtemp(), "voices.npz")
np.savez(voices, voice=np.fromfile(sys.argv[2], dtype=np.float32).reshape(-1, 1, 256))
tts = Kokoro(sys.argv[1], voices)

with open(os.path.join(here, "narration.json"), encoding="utf-8") as f:
    lessons = json.load(f)
lengths = []
for i, steps in enumerate(lessons):
    lengths.append([])
    for s, text in enumerate(steps):
        audio, rate = tts.create(text, voice="voice", speed=0.95, lang="es-419")
        sf.write(os.path.join(out, f"l{i + 1}s{s + 1}.wav"), audio, rate)
        lengths[i].append(len(audio) / rate)
    print(f"lesson {i + 1}: {sum(lengths[i]):.0f}s of speech")
with open(os.path.join(out, "lengths.json"), "w") as f:
    json.dump(lengths, f)
