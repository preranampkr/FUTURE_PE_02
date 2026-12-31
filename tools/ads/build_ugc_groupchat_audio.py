"""Audio + timeline for UGC mockup #1 'The useless group chat'.
Narrator: Piper TTS, VCTK speaker p248 (Indian-accented English), natural pitch.
Usage: python3 tools/ads/build_ugc_groupchat_audio.py <voices_dir> <out_dir>"""
import sys, os, json, wave, subprocess, re, numpy as np
VD, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
ROOT = os.path.join(os.path.dirname(__file__), '..', '..'); SR, FPS = 44100, 30
from piper import PiperVoice, SynthesisConfig
V = PiperVoice.load(os.path.join(VD, 'en_GB-vctk-medium.onnx')); SPK = V.config.speaker_id_map['p248']

# (scene, spoken text, caption text)
LINES = [
 ('selfie_panic', "It's ten forty P M. My roommate's birthday is at twelve, and nobody got the cake.", "It's 10:40 PM. My roommate's birthday is at 12, and nobody got the cake."),
 ('chat',         "Everyone said, yeah yeah, we'll do it. Nobody did it.",                          "Everyone said “yeah yeah we'll do it”. Nobody did it."),
 ('walk',         "So I went to Flurry's, because they're open till eleven.",                       "So I went to Flurry's, because they're open till 11."),
 ('bento',        "Got a bento cake. Three fifty. It's small, honestly, like two, three people small. But for a hostel room, it's perfect.",
                  "Got a bento cake. ₹350. It's small, honestly, like 2-3 people small. But for a hostel room, it's perfect."),
 ('candle',       "She cried. Probably not because of the cake. But the cake helped.",              "She cried. Probably not because of the cake. But the cake helped."),
 ('selfie_happy', "Next time, I'm just WhatsApping them in the afternoon, like a normal person.",    "Next time I'm just WhatsApping them in the afternoon, like a normal person."),
]
GAP = [.45, .35, .35, .4, .55, .3]
def voice(text, name):
    raw, fin = os.path.join(OUT, name + '_raw.wav'), os.path.join(OUT, name + '.wav')
    with wave.open(raw, 'wb') as w: V.synthesize_wav(text, w, syn_config=SynthesisConfig(speaker_id=SPK, length_scale=1.0, noise_scale=.7, noise_w_scale=.8))
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-i', raw, '-af', 'asetrate=22050*1.03,aresample=44100,atempo=0.98,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ac', '1', fin], check=True)
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', fin, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
    return a / (np.abs(a).max() + 1e-9) * .9

def word_times(a, t0, caption):
    """Place caption words on the speech: split the clip into voiced stretches and spread words by length."""
    words = caption.split(); env = np.convolve(np.abs(a), np.ones(SR // 50) / (SR // 50), 'same') > .02
    voiced = np.cumsum(env) / max(1, env.sum())                       # fraction of voiced audio by sample
    w = np.array([len(re.sub(r'\W', '', x)) + 1 for x in words], float); cum = np.cumsum(w) / w.sum()
    starts = np.concatenate([[0], cum[:-1]]); out = []
    for wd, s in zip(words, starts):
        idx = int(np.searchsorted(voiced, s)); out.append([wd, round(t0 + idx / SR, 3)])
    return out

events, clips, t = [], [], .35
for i, (sc, say, cap) in enumerate(LINES):
    a = voice(say, f'u{i}'); d = len(a) / SR
    events.append({'scene': sc, 'cap': cap, 't0': round(t, 3), 't1': round(t + d, 3), 'words': word_times(a, t, cap)})
    clips.append((t, a)); t += d + GAP[i]
T_END = t + .2; DUR = T_END + 3.8; N = int(DUR * SR)
vox, fx = np.zeros(N, np.float32), np.zeros(N, np.float32)
mouth = np.zeros(int(DUR * FPS) + 1)
for (t0, a) in clips:
    s = int(t0 * SR); vox[s:s + len(a)] += a
    for f in range(len(mouth)):
        c = int(f / FPS * SR) - s
        if 0 <= c < len(a): mouth[f] = max(mouth[f], float(np.sqrt(np.mean(a[c:c + SR // FPS] ** 2))))
mouth = [round(min(1, v * 4.5), 2) for v in mouth]
tt = lambda d: np.arange(int(d * SR)) / SR
def add(t0, sig, v=1.):
    s = int(t0 * SR); e = min(N, s + len(sig)); fx[s:e] += sig[:e - s] * v
def whoosh(t0, d=.3):
    x = tt(d); n = np.convolve(np.random.randn(len(x)), np.ones(10) / 10, 'same'); add(t0, n * np.sin(np.pi * x / d) * .3)
def pop(t0):
    x = tt(.07); add(t0, np.sin(2 * np.pi * (700 + 900 * x / .07) * x) * np.exp(-x * 50) * .3)
def step(t0):
    x = tt(.08); add(t0, np.convolve(np.random.randn(len(x)), np.ones(30) / 30, 'same') * np.exp(-x * 40) * .9)
def flick(t0):
    x = tt(.25); add(t0, np.random.randn(len(x)) * np.exp(-x * 30) * .25); x = tt(1.2); add(t0 + .05, np.random.randn(len(x)) * .02 * np.exp(-x * 2))
def chime(t0):
    for i, f in enumerate([784, 988, 1175, 1568]):
        x = tt(.5); add(t0 + i * .08, np.sin(2 * np.pi * f * x) * np.exp(-x * 5) * .12)
def lid(t0):
    x = tt(.35); add(t0, np.convolve(np.random.randn(len(x)), np.ones(4) / 4, 'same') * np.exp(-x * 12) * .3)
sc = {e['scene']: e for e in events}
for e in events: whoosh(e['t0'] - .3)
for k in range(4): pop(sc['chat']['t0'] - .15 + k * .55)
w = sc['walk']; tt0 = w['t0'] - .2
while tt0 < w['t1'] + .2: step(tt0); tt0 += .32
lid(sc['bento']['t0'] + .2); flick(sc['candle']['t0'] - .2); chime(T_END + .15)
# lo-fi bed: soft chords (sine pads) + gentle kick, 84 bpm
music = np.zeros(N, np.float32); beat = 60 / 84
chords = [[220, 277, 330], [196, 247, 294], [175, 220, 262], [196, 247, 330]]
t, k = 0., 0
while t < DUR:
    x = tt(beat * 2); ch = chords[(k // 2) % 4]; s = int(t * SR)
    pad = sum(np.sin(2 * np.pi * f * x) for f in ch) * .05 * np.minimum(1, x * 4) * np.exp(-x * .6)
    kick = np.sin(2 * np.pi * (50 + 60 * np.exp(-x * 30)) * x) * np.exp(-x * 12) * .25
    seg = pad + kick; music[s:s + len(seg)] += seg[:max(0, N - s)]; t += beat * 2; k += 1
env = np.convolve(np.abs(vox), np.ones(SR // 20) / (SR // 20), 'same'); music *= 1 - np.clip(env * 5, 0, .55)
out = vox + fx + music; out *= np.minimum(1, (N - np.arange(N)) / (SR * .6)); out = np.tanh(out * 1.1) * .92
with wave.open(os.path.join(OUT, 'mix.wav'), 'wb') as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((out * 32767).astype(np.int16).tobytes())
open(os.path.join(ROOT, 'docs/ads/ugc-groupchat-data.js'), 'w').write('window.AD = ' + json.dumps({'dur': round(DUR, 3), 'fps': FPS, 'lines': events, 'end': round(T_END, 3), 'mouth': mouth}, ensure_ascii=False) + ';\n')
print(round(DUR, 2), [(e['scene'], e['t0'], e['t1']) for e in events])
