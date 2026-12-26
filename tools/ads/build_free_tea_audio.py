"""Builds voices, sound effects, music and the timeline for the 'Free Tea Scam' ad.
Voices: Piper TTS (free, offline). Boss = VCTK speaker p248 (Indian-accented English, pitched down: older lady).
Flurry = VCTK speaker p243 (English, pitched up a little: cartoon cloud).
Usage: python3 tools/ads/build_free_tea_audio.py <voices_dir> <out_dir>
Writes <out_dir>/mix.wav and docs/ads/free-tea-data.js (timeline + mouth envelopes)."""
import sys, os, json, wave, subprocess, numpy as np
VD, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
SR, FPS = 44100, 30
sys.path.insert(0, VD)
from piper import PiperVoice, SynthesisConfig
VCTK = PiperVoice.load(os.path.join(VD, 'en_GB-vctk-medium.onnx'))
CHAR = {'boss': ('p248', 1.02, "asetrate=22050*0.93,aresample=44100,atempo=1.075"),
        'flurry': ('p243', 1.0, "asetrate=22050*1.18,aresample=44100,atempo=0.9")}

def voice(who, text, name):
    spk, ls, af = CHAR[who]
    raw = os.path.join(OUT, name + '_raw.wav'); fin = os.path.join(OUT, name + '.wav')
    cfg = SynthesisConfig(speaker_id=VCTK.config.speaker_id_map[spk], length_scale=ls, noise_scale=0.7, noise_w_scale=0.8)
    with wave.open(raw, 'wb') as w: VCTK.synthesize_wav(text, w, syn_config=cfg)
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-i', raw, '-af', af + ',silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ac', '1', '-ar', str(SR), fin], check=True)
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', fin, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
    return a / (np.abs(a).max() + 1e-9) * 0.9

# ---- script: (who, spoken text, caption, translation, effect) ----
LINES = [
 ('boss',   'WHO gave free tea?!',            'WHO GAVE FREE TEA?',            '',                    'enter'),
 ('flurry', 'Me, akka. Wagwan.',              'Me, akka. Wagwan. 👋',          '(akka = elder sister)', 'wave'),
 ('boss',   'Yaakay?',                        'YAAKE?',                        '(why?!)',             'punch'),
 ('flurry', 'Community love, bruv.',          'Community love, bruv. 💕',      '',                    'hearts'),
 ('boss',   'Yaar money?!',                   'YAAR MONEY?',                   '(whose money?!)',     'punch'),
 ('flurry', 'Your money.',                    'Your money.',                   '',                    'freeze'),
 ('boss',   'Flurry!',                        'FLURRY!',                       '',                    'shake'),
 ('flurry', "It's giving family business.",   "It's giving family business. 😎", '',                  'shades'),
]
GAP = {'enter': .35, 'wave': .3, 'punch': .3, 'hearts': .35, 'freeze': 1.25, 'shake': .25, 'shades': .7}
clips, events, t = [], [], 0.45
for i, (who, say, cap, tr, fx) in enumerate(LINES):
    a = voice(who, say, f'l{i}'); d = len(a) / SR
    events.append({'who': who, 'cap': cap, 'tr': tr, 'fx': fx, 't0': round(t, 3), 't1': round(t + d, 3)})
    clips.append((t, a)); t += d + GAP[fx]
T_BADGE = t; T_FIRED = t + 2.6; T_END = T_FIRED + 1.7; DUR = T_END + 3.6
N = int(DUR * SR); mix = np.zeros(N, np.float32); vox = np.zeros(N, np.float32)
mouth = {'boss': np.zeros(int(DUR * FPS) + 1), 'flurry': np.zeros(int(DUR * FPS) + 1)}
for (t0, a), ev in zip(clips, events):
    s = int(t0 * SR); vox[s:s + len(a)] += a
    for f in range(len(mouth[ev['who']])):            # mouth openness per video frame
        c = int(f / FPS * SR) - s
        if 0 <= c < len(a): mouth[ev['who']][f] = max(mouth[ev['who']][f], float(np.sqrt(np.mean(a[c:c + SR // FPS] ** 2))))
for k in mouth: m = mouth[k]; mouth[k] = [round(min(1, v * 4.5), 2) for v in m]

# ---- sound effects ----
tt = lambda d: np.arange(int(d * SR)) / SR
def add(t0, sig, v=1.0):
    s = int(t0 * SR); e = min(N, s + len(sig)); mix[s:e] += sig[:e - s] * v
def boom(t0):
    x = tt(1.1); f = 60 * np.exp(-x * 1.5) + 38
    add(t0, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 3.2) * 0.95 + np.random.randn(len(x)) * np.exp(-x * 40) * 0.25, 0.9)
def whoosh(t0, d=.35):
    x = tt(d); n = np.random.randn(len(x)); n = np.convolve(n, np.ones(8) / 8, 'same')
    add(t0, n * np.sin(np.pi * x / d) * 0.35)
def scratch(t0):
    x = tt(.5); f = 300 + 900 * np.abs(np.sin(2 * np.pi * x * 3.2))
    add(t0, (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.25 + np.random.randn(len(x)) * 0.25) * np.exp(-x * 2.5), 0.8)
def ding(t0):
    x = tt(1.2); add(t0, (np.sin(2 * np.pi * 1320 * x) + .6 * np.sin(2 * np.pi * 1760 * x)) * np.exp(-x * 4) * 0.35)
def sparkle(t0):
    for i, f in enumerate([1568, 2093, 2637, 3136]):
        x = tt(.12); add(t0 + i * .07, np.sign(np.sin(2 * np.pi * f * x)) * np.exp(-x * 25) * 0.08)
def trombone(t0):  # wah wah wah waaah
    for i, (f, d) in enumerate([(392, .42), (370, .42), (349, .42), (330, 1.3)]):
        x = tt(d); vib = 1 + (0.012 * np.sin(2 * np.pi * 5.5 * x) if i == 3 else 0)
        ph = np.cumsum(f * vib) / SR; s = sum(np.sin(2 * np.pi * h * ph) / h for h in range(1, 7))
        add(t0 + i * .45, s * np.minimum(1, x * 20) * np.minimum(1, (d - x) * 8) * 0.22)
def riff(t0):  # 8-bit 'deal with it' sting
    for i, f in enumerate([523, 659, 784, 1047, 784, 1047]):
        x = tt(.11); add(t0 + i * .1, np.sign(np.sin(2 * np.pi * f * x)) * np.exp(-x * 9) * 0.12)
def jingle(t0):
    for i, f in enumerate([784, 659, 784, 988, 1175]):
        x = tt(.2); add(t0 + i * .13, (2 * np.abs(2 * ((x * f) % 1) - 1) - 1) * np.exp(-x * 7) * 0.2)
def pop(t0):
    x = tt(.06); add(t0, np.sin(2 * np.pi * (900 + 1500 * x / .06) * x) * np.exp(-x * 60) * 0.25)

for ev in events:
    pop(ev['t0'] - .04)
    if ev['fx'] == 'enter': whoosh(0.05); boom(ev['t0'])
    if ev['fx'] == 'punch': boom(ev['t0'] - .02)
    if ev['fx'] == 'hearts': sparkle(ev['t0'] + .2)
    if ev['fx'] == 'freeze': scratch(ev['t1'] + .05)
    if ev['fx'] == 'shake': boom(ev['t0'] - .02)
    if ev['fx'] == 'shades': riff(ev['t0'] + .55)
whoosh(T_BADGE + .2, .5); trombone(T_BADGE + .55); ding(T_BADGE + 1.6); boom(T_FIRED); jingle(T_END + .2)

# ---- music bed: quirky bass + plucks, 112 bpm, cut during the silent freeze and the firing ----
beat = 60 / 112 / 2; bass = [110, 110, 165, 147, 131, 131, 196, 165]
music = np.zeros(N, np.float32)
freeze = next(e for e in events if e['fx'] == 'freeze')
mutes = [(freeze['t1'], freeze['t1'] + GAP['freeze']), (T_BADGE, T_END)]
k = 0; t = 0.0
while t < T_END + 3.4:
    if not any(a <= t < b for a, b in mutes):
        x = tt(beat * .9); f = bass[k % 8]; s = int(t * SR)
        sig = (2 * np.abs(2 * ((x * f) % 1) - 1) - 1) * np.exp(-x * 3) * 0.16
        if k % 2 == 0: sig += np.sign(np.sin(2 * np.pi * f * 4 * x)) * np.exp(-x * 18) * 0.035
        if k % 4 == 2: sig += np.random.randn(len(x)) * np.exp(-x * 45) * 0.05
        music[s:s + len(sig)] += sig[:max(0, N - s)]
    t += beat; k += 1
env = np.convolve(np.abs(vox), np.ones(SR // 20) / (SR // 20), 'same')        # duck music under voices
music *= 1 - np.clip(env * 6, 0, .65)
out = vox * 1.0 + mix + music
fade = np.minimum(1, (N - np.arange(N)) / (SR * .5)); out *= fade
out = np.tanh(out * 1.1) * .92
with wave.open(os.path.join(OUT, 'mix.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
data = {'dur': round(DUR, 3), 'fps': FPS, 'lines': events, 'badge': round(T_BADGE, 3), 'fired': round(T_FIRED, 3), 'end': round(T_END, 3), 'mouth': mouth}
open(os.path.join(ROOT, 'docs/ads/free-tea-data.js'), 'w').write('window.AD = ' + json.dumps(data) + ';\n')
print(json.dumps({k: v for k, v in data.items() if k != 'mouth'}, ensure_ascii=False, indent=0))
