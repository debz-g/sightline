import React from 'react';
import {clamp, outCubic, outExpo, ramp, smooth} from './util';
import {theme} from './theme';
/** [in, out, rows, small line]. Two rows of two or three words. One idea at a time, and at least 1.5 s on screen. */
export type Line = [number, number, string[], string?];
export const Lines: React.FC<{t: number; lines: Line[]; tall?: boolean}> = ({t, lines, tall}) => <>{lines.filter(([a, b]) => t >= a && t < b + 0.35).map(([a, b, rows, sub]) => { const out = smooth(ramp(t, b, b + 0.3)); let k = 0; return (
  <div key={a} style={{position: 'absolute', left: tall ? 72 : 112, top: tall ? 64 : 0, bottom: tall ? undefined : 0, width: tall ? 940 : 760, display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: 1 - out, transform: `translateY(${-out * 26}px)`, filter: `blur(${out * 6}px)`}}>
    {rows.map((r) => <div key={r} style={{fontFamily: theme.font, fontWeight: 500, fontSize: 100, lineHeight: '108px', letterSpacing: '-.04em', color: theme.text, whiteSpace: 'nowrap'}}>{r.split(' ').map((w, i) => { const p = outExpo(ramp(t, a + k++ * 0.075, a + k * 0.075 + 0.75)); return <span key={i} style={{display: 'inline-block', marginRight: '.24em', opacity: clamp(p * 1.4), transform: `translateY(${(1 - p) * 54}px)`, filter: `blur(${(1 - p) * 9}px)`}}>{w}</span>; })}</div>)}
    {sub && <div style={{fontFamily: theme.font, fontWeight: 300, fontSize: 46, lineHeight: '60px', color: theme.soft, marginTop: tall ? 6 : 20, opacity: outCubic(ramp(t, a + 0.45, a + 0.9))}}>{sub}</div>}
  </div>); })}</>;
/** Keeps headlines clear of the picture: down the left side when wide, across the top when tall. */
export const scrim = (tall?: boolean) => { const c = (a: number) => theme.stage + Math.round(a * 255).toString(16).padStart(2, '0'); return tall ? `linear-gradient(180deg, ${c(1)} 0%, ${c(0.98)} 22%, ${c(0)} 31%)` : `linear-gradient(90deg, ${c(0.92)} 0%, ${c(0.75)} 30%, ${c(0)} 46%)`; };
