import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';
import { fadeRise, popIn, staggerParent, viewportOnce } from '../motion/shared';
import { lerpQuad, mapQuad, quadMatrix, rectQuad } from '../motion/quad';
import type { Quad } from '../motion/quad';
import SplitText from '../motion/SplitText';
import { steppedClip } from '../pixel/stepped';
import { ShowcaseStrings } from '../types';

/* ---------- Misure sull'illustrazione (public/showcase/desk.webp, 2688×1512, coordinate dimezzate) ---------- */
const IMG = { w: 1344, h: 756 };
const LAPTOP_SCREEN = { x: 297, y: 325, w: 252, h: 151 };
const MONITOR_SCREEN = { x: 632, y: 141, w: 420, h: 242 };
/**
 * Telefono e tablet sdraiati: livello dell'illustrazione, ombra, schermata già in prospettiva nel file
 * (così non dipende da come il browser disegna la prospettiva) e sagoma da cui parte quello che si alza.
 */
const RESTING = {
  phone: {
    art: { src: '/showcase/desk-phone.webp', x: 999, y: 513, w: 80, h: 47 },
    shadow: { src: '/showcase/desk-phone-shadow.webp', x: 1022, y: 556, w: 65, h: 11 },
    screen: { src: '/showcase/desk-phone-screen.webp', x: 1005, y: 516, w: 68, h: 35 },
    body: [[999, 513], [1056, 513], [1079, 554], [1018.5, 554]] as Quad,
  },
  tablet: {
    art: { src: '/showcase/desk-tablet.webp', x: 1064, y: 492, w: 162, h: 68 },
    shadow: { src: '/showcase/desk-tablet-shadow.webp', x: 1106, y: 555, w: 131, h: 12 },
    screen: { src: '/showcase/desk-tablet-screen.webp', x: 1074, y: 497, w: 140, h: 53 },
    body: [[1064.5, 492], [1175, 492], [1226, 553], [1103, 553]] as Quad,
  },
};
/** Spessore di telefono e tablet sdraiati: contorno scuro e, appena sopra, fianco chiaro. */
const EDGE = 6.5;
const EDGE_LIGHT = 5;
/** Margine trasparente attorno ai livelli in prospettiva: ammorbidisce i bordi inclinati (= padding di .device). */
const PAD = 4;

const SHOTS = {
  laptop: { src: '/showcase/rewinddrop-laptop.webp', w: 1440, h: 880 },
  monitor: { src: '/showcase/rewinddrop-monitor.webp', w: 1720, h: 984 },
  tablet: { src: '/showcase/rewinddrop-tablet.webp', w: 820, h: 1180 },
  phone: { src: '/showcase/rewinddrop-phone.webp', w: 390, h: 800 },
};
/** Proporzioni del corpo (schermo + cornice, 3 pixel per il telefono e 4 per il tablet). */
const PHONE_BODY = { w: 427, h: 881 };
const TABLET_BODY = { w: 892, h: 1252 };

/* ---------- Sequenza: l'unità è un'altezza di schermo scrollata ---------- */
const LENGTH = 6.6;
const CAMERA_MOVES: [from: number, to: number][] = [[0.4, 1.1], [1.7, 2.4], [3, 3.7], [5.85, 6.35]];
const PHONE_MOVE = [3.25, 3.85, 4.35, 4.8] as const;
const TABLET_MOVE = [4.8, 5.35, 5.8, 6.2] as const;
type Window4 = readonly [number, number, number, number];
const CARDS: { key: 'laptop' | 'monitor' | 'phone' | 'tablet'; at: Window4 }[] = [
  { key: 'laptop', at: [0.85, 1.1, 1.6, 1.85] },
  { key: 'monitor', at: [2.15, 2.4, 2.9, 3.15] },
  { key: 'phone', at: [3.6, 3.85, 4.35, 4.6] },
  { key: 'tablet', at: [5.1, 5.35, 5.8, 6] },
];

const NAV_H = 48;
const SCENE_QUERY = '(prefers-reduced-motion: no-preference)';

const ramp = (v: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return t * t * t * (t * (t * 6 - 15) + 10);
};
/** 0 → 1 → 0 lungo la finestra [entra, dentro, esce, fuori]. */
const pulse = (v: number, [a, b, c, d]: Window4) => ramp(v, a, b) - ramp(v, c, d);

/** Inquadratura: punto dell’immagine al centro dello schermo + pixel per unità di immagine. */
interface Cam { x: number; y: number; z: number }

/** Misure lette dalla pagina: schermo visibile, altezza del titolo e del riquadro di testo più alto. */
interface View { vw: number; vh: number; headH: number; cardH: number }
/** Dove si ferma il dispositivo alzato: centro e ingombro massimo. */
interface Spot { cx: number; cy: number; w: number; h: number }
interface Layout { cams: Cam[]; spot: Spot }

/** Schermo largo: testo a sinistra e dispositivo a destra. Altrimenti (telefono in verticale) testo sotto. */
const isWide = ({ vw, vh }: View) => vw >= 960 || vw > vh * 1.15;

function getLayout(view: View): Layout {
  const { vw, vh, headH, cardH } = view;
  const focus = (fx: number, fy: number, sx: number, sy: number, z: number): Cam =>
    ({ x: fx - (sx - vw / 2) / z, y: fy - (sy - vh / 2) / z, z });

  if (!isWide(view)) {
    // area libera tra navbar e riquadro di testo (margini come .showcase-frame.tall in index.css)
    const from = NAV_H + 16;
    const to = vh - 20 - cardH - 16;
    const mid = (from + to) / 2;
    const room = to - from;
    const headEnd = NAV_H + 24 + headH;
    const wide = focus(672, 369, vw / 2, headEnd + (vh - headEnd) * 0.46, Math.min(vw / 1230, (vh - headEnd - 32) / 492));
    const laptop = focus(421, 436, vw / 2, mid, Math.min((vw * 0.96) / 316, room / 256));
    const monitor = focus(841, 315, vw / 2, mid, Math.min((vw * 0.94) / 457, room / 390));
    const devices = focus(1112, 525, vw / 2, to - room * 0.1, Math.min(vw / 400, room / 300));
    return { cams: [wide, laptop, monitor, devices, wide], spot: { cx: vw / 2, cy: mid, w: vw * 0.86, h: room } };
  }

  const midY = (NAV_H + vh) / 2;
  // scrivania intera: sotto al titolo, dal bordo alto del monitor (123) a quello basso del piano (615)
  const low = vh < 480;
  const top = low ? NAV_H + 20 + headH : vh < 760 ? 194 : 212;
  const room = vh - top - (low ? 12 : 28);
  const wideZ = Math.min((vw * 0.96) / 1240, room / 492);
  const wide = focus(672, 369, vw / 2, top + room / 2, wideZ);

  const laptop = focus(421, 436, vw * 0.63, midY, Math.min((vw * 0.62) / 313, (vh - NAV_H - 56) / 253));
  const monitor = focus(841, 312, vw * 0.63, midY, Math.min((vw * 0.62) / 457, (vh - NAV_H - 56) / 384));
  const devices = focus(1112, 525, vw * 0.8, vh * 0.8, wideZ * 1.38);
  return {
    cams: [wide, laptop, monitor, devices, wide],
    spot: { cx: vw * 0.63, cy: midY, w: Infinity, h: (vh - NAV_H) * 0.84 },
  };
}

/** Zoom esponenziale verso un punto fisso: nessuna deriva laterale mentre ci si avvicina. */
function mixCam(a: Cam, b: Cam, t: number): Cam {
  const z = a.z * Math.pow(b.z / a.z, t);
  const same = Math.abs(b.z / a.z - 1) < 0.05;
  const k = same ? t : (1 / a.z - 1 / z) / (1 / a.z - 1 / b.z);
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z };
}

function camAt(cams: Cam[], v: number): Cam {
  let cam = cams[0];
  CAMERA_MOVES.forEach(([from, to], i) => {
    if (v > from) cam = mixCam(cams[i], cams[i + 1], ramp(v, from, to));
  });
  return cam;
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

/* ---------- Dispositivi in pixel art (disegnati in CSS, nitidi a ogni dimensione) ---------- */
type DeviceKind = 'phone' | 'tablet' | 'desktop';

/** Lato di un "pixel" della cornice (come --p in index.css) e profilo degli angoli. */
const DEVICE_CLIP: Record<DeviceKind, string> = {
  phone: steppedClip('round', '1.45cqw'),
  tablet: steppedClip('soft', '1.009cqw'),
  desktop: steppedClip('soft', '0.72cqw'),
};
const NOTCH_CLIP = steppedClip('nick', '1.45cqw');

const DeviceScreen: React.FC<{ kind: DeviceKind; alt: string; style?: React.CSSProperties }> = ({ kind, alt, style }) => {
  const shot = SHOTS[kind === 'desktop' ? 'monitor' : kind];
  return (
    <div className="device-screen" style={style}>
      {kind === 'phone' && <span className="device-status" aria-hidden="true"><i style={{ clipPath: NOTCH_CLIP }} /></span>}
      <img src={shot.src} alt={alt} width={shot.w} height={shot.h} loading="lazy" />
    </div>
  );
};

const DeviceFace: React.FC<{ kind: DeviceKind; alt: string }> = ({ kind, alt }) => {
  const clipPath = DEVICE_CLIP[kind];
  return (
    <div className={`device-face ${kind}`}>
      <span className="device-outline" style={{ clipPath }} aria-hidden="true">
        <span className="device-bezel" style={{ clipPath }} />
      </span>
      <DeviceScreen kind={kind} alt={alt} style={kind === 'phone' ? { clipPath } : undefined} />
    </div>
  );
};

/** Cambio tra dispositivo dell'illustrazione e livello che si alza: avviene nei primi istanti, a sagome sovrapposte. */
const raisedOpacity = (lift: number) => ramp(lift, 0, 0.015);
const restOpacity = (lift: number) => 1 - ramp(lift, 0.012, 0.03);

/** Telefono o tablet che dal piano si alza in verticale (e ritorno). */
const RisingDevice: React.FC<{
  kind: 'phone' | 'tablet';
  alt: string;
  time: MotionValue<number>;
  move: Window4;
  layout: Layout;
  vw: number;
  vh: number;
}> = ({ kind, alt, time, move, layout: { cams, spot }, vw, vh }) => {
  const body = kind === 'phone' ? PHONE_BODY : TABLET_BODY;
  const rest = RESTING[kind].body;
  const h = Math.round(Math.min(spot.h, (spot.w * body.h) / body.w));
  const w = Math.round((h * body.w) / body.h);
  const upright = rectQuad(spot.cx - w / 2, spot.cy - h / 2, w, h);

  const onView = (v: number, quad: Quad, drop = 0): Quad => {
    const cam = camAt(cams, v);
    return mapQuad(quad, ([x, y]) => [(x - cam.x) * cam.z + vw / 2, (y + drop - cam.y) * cam.z + vh / 2]);
  };
  const quadAt = (v: number, drop: number): Quad => lerpQuad(onView(v, rest, drop), upright, pulse(v, move));
  const place = (pw: number, ph: number, quad: Quad) => `${quadMatrix(pw, ph, quad)} translate(${-PAD}px, ${-PAD}px)`;

  const face = useTransform(time, (v) => place(w, h, quadAt(v, 0)));
  const side = useTransform(time, (v) => place(w, h, quadAt(v, EDGE)));
  const sideLight = useTransform(time, (v) => place(w, h, quadAt(v, EDGE_LIGHT)));
  const lift = useTransform(time, (v) => pulse(v, move));
  const faceOpacity = useTransform(lift, raisedOpacity);
  // chi si sta muovendo passa davanti a chi è sdraiato
  const zIndex = useTransform(time, (v) => (v > move[0] && v < move[3] ? 2 : 1));
  const size = { width: w + PAD * 2, height: h + PAD * 2 };

  return (
    <>
      <motion.div className="device device-side" style={{ ...size, transform: side, opacity: faceOpacity, zIndex }} aria-hidden="true">
        <span style={{ clipPath: DEVICE_CLIP[kind] }} />
      </motion.div>
      <motion.div className="device device-side light" style={{ ...size, transform: sideLight, opacity: faceOpacity, zIndex }} aria-hidden="true">
        <span style={{ clipPath: DEVICE_CLIP[kind] }} />
      </motion.div>
      <motion.div className="device" style={{ ...size, transform: face, opacity: faceOpacity, zIndex }}>
        <motion.span className="device-shadow" style={{ opacity: lift, clipPath: DEVICE_CLIP[kind] }} aria-hidden="true" />
        <DeviceFace kind={kind} alt={alt} />
      </motion.div>
    </>
  );
};

/** Telefono o tablet dell'illustrazione, sdraiato sul piano con ombra e schermata: lascia il posto a quello che si alza. */
const RestingDevice: React.FC<{ kind: 'phone' | 'tablet'; time: MotionValue<number>; move: Window4; unit: number }> = ({
  kind, time, move, unit,
}) => {
  const { art, shadow, screen } = RESTING[kind];
  const artOpacity = useTransform(time, (v) => restOpacity(pulse(v, move)));
  const shadowOpacity = useTransform(time, (v) => 1 - pulse(v, move));
  return (
    <>
      {[
        { ...shadow, className: 'desk-art', opacity: shadowOpacity },
        { ...art, className: 'desk-art', opacity: artOpacity },
        { ...screen, className: 'desk-screen', opacity: artOpacity },
      ].map(({ src, className, x, y, w, h, opacity }) => (
        <motion.img
          key={src}
          className={className}
          src={src}
          alt=""
          loading="lazy"
          style={{ left: x * unit, top: y * unit, width: w * unit, height: h * unit, opacity }}
        />
      ))}
    </>
  );
};

const StepCard: React.FC<{ time: MotionValue<number>; at: Window4; index: number; title: string; desc: string }> = ({
  time, at, index, title, desc,
}) => {
  const opacity = useTransform(time, (v) => pulse(v, at));
  const y = useTransform(time, (v) => 20 * (1 - ramp(v, at[0], at[1])) - 20 * ramp(v, at[2], at[3]));
  return (
    <motion.div className="showcase-card" style={{ opacity, y }}>
      <div className="px-frame v-light">
        <span className="px-badge">{index + 1} / {CARDS.length}</span>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </motion.div>
  );
};

const Head: React.FC<{ s: ShowcaseStrings }> = ({ s }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="showcase-head"
      variants={staggerParent(0.08)}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={viewportOnce}
    >
      <div>
        <motion.span className="px-badge" variants={popIn}>{s.kicker}</motion.span>
        <SplitText parts={[{ text: s.titleMuted, className: 'muted-lead' }, { text: s.title }]} />
      </div>
      <motion.p className="section-lead" variants={fadeRise}>{s.lead}</motion.p>
    </motion.div>
  );
};

/** Scena ferma sullo schermo, su computer e telefono: tutto è funzione dello scroll (quindi reversibile). */
const Scene: React.FC<{ s: ShowcaseStrings }> = ({ s }) => {
  const track = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>(() => ({
    vw: document.documentElement.clientWidth,
    vh: window.innerHeight,
    headH: 230,
    cardH: 180,
  }));

  useEffect(() => {
    const [el, head, cards] = [viewRef.current, headRef.current, cardsRef.current];
    if (!el || !head || !cards) return;
    const measure = () => setView({
      vw: el.clientWidth, vh: el.clientHeight, headH: head.offsetHeight, cardH: cards.offsetHeight,
    });
    const ro = new ResizeObserver(measure);
    [el, head, cards].forEach((node) => ro.observe(node));
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  const time = useTransform(scrollYProgress, (p) => p * LENGTH);

  const { vw, vh } = view;
  const layout = getLayout(view);
  const { cams } = layout;
  // il piano è impaginato alla scala massima: durante lo zoom si riduce soltanto, quindi resta nitido
  // ed è un numero intero di pixel fisici per pixel dell'illustrazione, così la griglia resta regolare
  const dpr = window.devicePixelRatio || 1;
  const unit = Math.ceil(Math.max(...cams.map((c) => c.z)) * dpr) / dpr;
  const stage = useTransform(time, (v) => {
    const c = camAt(cams, v);
    return `translate(${(vw / 2 - c.x * c.z).toFixed(3)}px, ${(vh / 2 - c.y * c.z).toFixed(3)}px) scale(${(c.z / unit).toFixed(6)})`;
  });
  const headOpacity = useTransform(time, (v) => 1 - ramp(v, 0.4, 0.75) + ramp(v, 6.15, 6.4));

  // niente transform proprio: come livello a sé il browser lo disegnerebbe piccolo e poi lo ingrandirebbe, sfocato
  const onDesk = (kind: 'laptop' | 'monitor', { x, y, w, h }: typeof LAPTOP_SCREEN) => (
    <img
      className="desk-screen"
      src={SHOTS[kind].src}
      alt={s.alts[kind]}
      loading="lazy"
      style={{ left: x * unit, top: y * unit, width: w * unit, height: h * unit }}
    />
  );
  const rising = { time, layout, vw, vh };

  return (
    <div ref={track} className="showcase-track" style={{ height: `${(LENGTH + 1) * 100}vh` }}>
      <div className={`showcase-frame ${isWide(view) ? 'side' : 'tall'}`}>
        <div ref={viewRef} className="showcase-view" aria-hidden="true" />
        <motion.div className="desk" style={{ width: IMG.w * unit, height: IMG.h * unit, transform: stage }}>
          <img className="desk-art" src="/showcase/desk.webp" alt="" loading="lazy" style={{ width: '100%', height: '100%' }} />
          <RestingDevice kind="tablet" time={time} move={TABLET_MOVE} unit={unit} />
          <RestingDevice kind="phone" time={time} move={PHONE_MOVE} unit={unit} />
          {onDesk('laptop', LAPTOP_SCREEN)}
          {onDesk('monitor', MONITOR_SCREEN)}
        </motion.div>
        <RisingDevice kind="tablet" alt={s.alts.tablet} move={TABLET_MOVE} {...rising} />
        <RisingDevice kind="phone" alt={s.alts.phone} move={PHONE_MOVE} {...rising} />
        <motion.div ref={headRef} className="container showcase-top" style={{ opacity: headOpacity }}>
          <Head s={s} />
        </motion.div>
        <div className="showcase-view showcase-over">
          <div ref={cardsRef} className="container showcase-cards">
            {CARDS.map((c, i) => (
              <StepCard key={c.key} time={time} at={c.at} index={i} {...s.steps[c.key]} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/** Movimento ridotto: i tre dispositivi uno sotto l'altro, senza blocco né zoom. */
const Stack: React.FC<{ s: ShowcaseStrings }> = ({ s }) => (
  <div className="container">
    <Head s={s} />
    <div className="showcase-stack">
      {([['desktop', 'monitor'], ['tablet', 'tablet'], ['phone', 'phone']] as const).map(([kind, key]) => (
        <figure key={key} className={`showcase-item ${kind}`}>
          <DeviceFace kind={kind} alt={s.alts[key]} />
          <figcaption>
            <h3>{s.steps[key].title}</h3>
            <p>{s.steps[key].desc}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  </div>
);

const DeviceShowcase: React.FC = () => {
  const { t } = useTranslation();
  const s = t('showcase') as ShowcaseStrings;
  const scene = useMediaQuery(SCENE_QUERY);
  return (
    <section id="showcase" className={scene ? 'showcase' : 'section showcase'}>
      {scene ? <Scene s={s} /> : <Stack s={s} />}
    </section>
  );
};

export default DeviceShowcase;
