import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {T, clamp, hit, inOut, lerp, loadFonts, outCubic, outExpo, ramp, smooth, toFilm} from './util';
import {theme as C} from './theme';
import {Move, Stage, cam, camera} from './camera';
import {Phone} from './Phone';
import {Line, Lines, scrim} from './Lines';
loadFonts();
// SAMPLE. It proves the kit works: a dark phone, a touch, a number that lands on the beat, an ending that floods out of it.
// Keep the skeleton, replace the story, the screen and the ending with the product's own.
const MOVES: Move[] = [
  [-1, 1, cam(180, 420, 1.16, {rx: 54, rz: -40, sx: 1290, sy: 500}), cam(180, 470, 1.25, {rx: 48, rz: -28, sx: 1310, sy: 510})],
  [T.touch + 0.1, T.drop - T.touch - 0.1, cam(180, 330, 3, {sx: 960}), cam(180, 330, 3.1, {sx: 960})],
  [T.drop + 0.6, 1.4, cam(180, 360, 2.2, {ry: -6}), cam(180, 360, 2.3, {ry: 4})],
  [T.turn, 1.2, cam(180, 400, 1.6, {rx: 8, ry: 16}), cam(180, 400, 1.68, {rx: 6, ry: 8})],
];
const LINES: Line[] = [[0.4, T.touch + 0.2, ['Start with', 'the problem.']], [T.drop + 1, T.turn - 0.2, ['Then show', 'the answer.'], 'On the beat'], [T.turn + 0.4, T.flood - 0.1, ['One idea', 'at a time.']]];
const SHORT_LINES: Line[] = [[1.4, 4.5, ['Show the answer', 'in two seconds.']]];

const Screen: React.FC<{t: number}> = ({t}) => { const p = outCubic(ramp(t, T.drop, T.drop + 1.2)), r = 118, len = 2 * Math.PI * r; return (
  <div style={{position: 'absolute', inset: 0, background: C.bg, fontFamily: C.font, color: C.text}}>
    <div style={{position: 'absolute', left: 24, top: 90, fontSize: 28, fontWeight: 500}}>Today</div>
    <svg width="360" height="300" style={{position: 'absolute', top: 180}}><circle cx="180" cy="150" r={r} fill="none" stroke={C.surface} strokeWidth="20" /><circle cx="180" cy="150" r={r} fill="none" stroke={C.main} strokeWidth={20 + 6 * hit(t, T.drop + 0.2)} strokeLinecap="round" strokeDasharray={`${len * 0.82 * p} ${len}`} transform="rotate(-90 180 150)" /></svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 296, textAlign: 'center', fontSize: 64, fontWeight: 300, letterSpacing: '-.04em'}}>{Math.round(82 * p)}</div>
    {[0, 1, 2].map((i) => { const q = outExpo(ramp(t, T.turn + 0.6 * i, T.turn + 0.6 * i + 0.6)); return <div key={i} style={{position: 'absolute', left: 20, right: 20, top: 520 + i * 76, height: 64, borderRadius: 20, background: C.surface, opacity: q, transform: `translateY(${(1 - q) * 30}px)`}} />; })}
  </div>); };

const End: React.FC<{t: number; end: number; w: number; h: number}> = ({t, end, w, h}) => { if (t < T.flood) return null; const r = lerp(0, Math.hypot(w, h), inOut(ramp(t, T.flood - 0.1, T.logo + 0.5))), rise = (i: number): React.CSSProperties => { const k = outExpo(ramp(t, T.logo + i * 0.13, T.logo + i * 0.13 + 0.9)); return {opacity: clamp(k * 1.3), transform: `translateY(${(1 - k) * 34}px)`, textAlign: 'center', padding: '0 60px'}; }; return <>
  <AbsoluteFill style={{background: `linear-gradient(160deg, ${C.soft}, ${C.main})`, clipPath: `circle(${r}px at ${w > h ? 70 : 50}% 60%)`}} />
  {/* the ending keeps moving: a still end card looks like a crash */}
  {Array.from({length: 26}, (_, i) => { const k = (i * 0.618) % 1, q = (t * (0.05 + (i % 5) * 0.012) + i * 0.37) % 1; return <div key={i} style={{position: 'absolute', left: k * w, top: h * (1.05 - q * 1.15), width: 14 + (i % 6) * 9, height: 14 + (i % 6) * 9, borderRadius: '50%', background: '#fff', opacity: 0.22 * ramp(t, T.logo - 0.4, T.logo + 0.6) * clamp(q / 0.15) * clamp((1 - q) / 0.25)}} />; })}
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: C.font, color: C.ink}}><div style={{...rise(0), fontSize: 130, fontWeight: 600, letterSpacing: '-.045em'}}>{C.name}</div><div style={{...rise(1), fontSize: 42, fontWeight: 500, marginTop: 10}}>{C.line}</div><div style={{...rise(3), fontSize: 28, marginTop: 36}}>{C.small}</div></AbsoluteFill>
  <AbsoluteFill style={{background: '#000', opacity: smooth(ramp(t, end - 0.7, end - 0.05))}} /></>; };

export const Film: React.FC<{tall?: boolean; bare?: boolean}> = ({tall, bare}) => {
  const own = useCurrentFrame() / useVideoConfig().fps, {width, height, durationInFrames, fps} = useVideoConfig(), t = tall ? toFilm(own) : own, end = tall ? toFilm(durationInFrames / fps) : T.duration, c = camera(MOVES, T.logo, t);
  if (tall) { c.sx = 540; c.sy = c.s < 2 ? 838 : 870; c.s = Math.min(c.s, 2.9); } // the headline takes the top fifth
  return <AbsoluteFill style={{background: C.stage, overflow: 'hidden'}}>
    {!bare && <Audio src={staticFile(tall ? 'short.m4a' : 'film.m4a')} />}
    <AbsoluteFill style={{background: `radial-gradient(50% 65% at ${tall ? 50 : 70}% 58%, ${C.deep}, transparent)`, opacity: 0.7 * ramp(t, T.touch, T.touch + 0.5) + 0.4 * hit(t, T.drop)}} />
    {t < T.logo && <Stage c={c} w={360} h={780} opacity={tall ? 1 : smooth(ramp(t, 0.1, 1.1))} shake={hit(t, T.drop) * Math.sin(t * 70) * 3}><Phone awake={smooth(ramp(t, T.touch, T.touch + 0.5))}><Screen t={t} /></Phone></Stage>}
    {!bare && <><AbsoluteFill style={{background: scrim(tall), opacity: tall ? 1 : 1 - ramp(t, T.touch, T.touch + 0.6) + ramp(t, T.drop + 0.7, T.drop + 1.4)}} /><Lines t={tall ? own : t} lines={tall ? SHORT_LINES : LINES} tall={tall} /></>}
    <End t={t} end={end} w={width} h={height} />
  </AbsoluteFill>;
};
