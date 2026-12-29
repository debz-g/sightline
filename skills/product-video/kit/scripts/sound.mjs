// The soundtrack for both cuts: node scripts/sound.mjs   and   node scripts/sound.mjs short
import {readFileSync} from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url'; import {createStudio} from './studio.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), read = (f) => JSON.parse(readFileSync(path.join(root, 'src', f))), T = read('times.json'), CUTS = read('cuts.json'), SHORT = process.argv[2] === 'short';
const s = createStudio({duration: SHORT ? CUTS.duration : T.duration, bpm: T.bpm, segments: SHORT ? CUTS.segments : null});
// SAMPLE tune. Write a new one for each product: other chords, another tempo, other instruments in front.
const CH = [{r: 45, p: [57, 60, 64, 67], a: [57, 60, 64, 67, 72, 67, 64, 60]}, {r: 41, p: [57, 60, 65, 69], a: [57, 60, 65, 69, 72, 69, 65, 60]}, {r: 43, p: [59, 62, 67, 71], a: [55, 59, 62, 67, 71, 67, 62, 59]}];

s.to('fx'); // every sound here belongs to something you can see
s.at(T.touch, (t) => { s.click(t, false); s.bell(76, t + 0.1, 0.09); s.whoosh(t + 0.3, 1.4, 0.35); });
s.at(T.drop, (t) => { s.blip(t, 90, 34, 0.7, 0.55); for (let i = 0; i < 18; i++) s.blip(t + 1.2 * (i / 18) ** 1.5, 900 + i * 60, 1000 + i * 60, 0.03, 0.2); });
[0, 0.6, 1.2].forEach((d, i) => s.at(T.turn + d, (t) => s.mallet([64, 69, 72][i], t, 0.3)));
s.at(T.flood, (t) => s.whoosh(t, 1.4, 0.7, 1, 500)); s.at(T.logo, (t) => s.blip(t, 95, 32, 1.1, 0.6));

s.to('music');
if (SHORT) { s.riser(0.1, 1.2, 0.2); s.groove(CH, 1.2, 6, 'full'); s.finale(6, [57, 64, 69, 72, 76], 33, [69, 72, 76, 81]); }
else { s.swell(0, 3, 0.13); s.pad(CH[0].p, 0.2, 2.6, 0.17, 0.15); s.riser(2, T.drop, 0.2); s.groove(CH, T.drop, 6, 'full'); s.groove(CH, T.turn, 4, 'calm', {from: 1}); s.finale(T.logo, [57, 64, 69, 72, 76], 33, [69, 72, 76, 81]); }
s.save(path.join(root, 'public', SHORT ? 'short' : 'film')); console.log(SHORT ? 'short.m4a' : 'film.m4a', s.DURATION, 's');
