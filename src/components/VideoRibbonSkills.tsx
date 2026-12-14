import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { skillCategories, type SkillCategory } from '../data/skills';
import { projects } from '../data/projects';
import { getShortProjectName, normalizeTechName } from '../lib/tech';
import { useTheme } from '../context/useTheme';
import './VideoRibbonSkills.css';

interface VideoRibbonSkillsProps {
  selectedSkill?: string | null;
  onSkillSelect?: (skill: string) => void;
}

interface RibbonDeckItem {
  title: string;
  accent: string;
  accentSecondary: string;
  skills: string[];
  indexLabel: string;
}

interface GridRect {
  x: number;
  y: number;
  w: number;
  h: number;
  vw: number;
  vh: number;
  c: number;
  r: number;
}

interface RibbonCard {
  i: number;
  title: string;
  tex: THREE.CanvasTexture;
  geo: THREE.PlaneGeometry;
  mat: THREE.ShaderMaterial;
  mesh: THREE.Mesh;
  rect: GridRect | null;
}

interface OverlayBox {
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const out = (t: number) => 1 - (1 - t) ** 3;
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

function drawSkillCardCanvas(
  item: RibbonDeckItem,
  isDark: boolean
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 1050;
  canvas.height = 660;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const w = canvas.width;
  const h = canvas.height;

  // Background surface
  const bg = ctx.createLinearGradient(0, 0, w, h);
  if (isDark) {
    bg.addColorStop(0, '#12101c');
    bg.addColorStop(1, '#090910');
  } else {
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(1, '#f4f4fa');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Corner radial accent glow
  const glow = ctx.createRadialGradient(w * 0.16, h * 0.14, 10, w * 0.16, h * 0.14, w * 0.68);
  glow.addColorStop(0, `${item.accent}44`);
  glow.addColorStop(0.55, `${item.accentSecondary}16`);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Top luminous accent bar
  const bar = ctx.createLinearGradient(0, 0, w, 0);
  bar.addColorStop(0, item.accent);
  bar.addColorStop(1, item.accentSecondary);
  ctx.fillStyle = bar;
  ctx.fillRect(0, 0, w, 10);

  // Subtle inner border
  ctx.strokeStyle = `${item.accent}66`;
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  // Header index & category title
  ctx.font = '600 24px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillStyle = item.accentSecondary;
  ctx.fillText(item.indexLabel, 56, 76);

  ctx.font = '600 48px "Inter Tight", Inter, sans-serif';
  ctx.fillStyle = isDark ? '#f4f1ea' : '#13131a';
  ctx.fillText(item.title, 56, 142);

  // Divider
  ctx.strokeStyle = isDark ? 'rgba(244,241,234,0.14)' : 'rgba(19,19,26,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(56, 178);
  ctx.lineTo(w - 56, 178);
  ctx.stroke();

  // Skill pills layout
  ctx.font = '500 28px "Inter Tight", Inter, sans-serif';
  let x = 56;
  let y = 232;
  const maxX = w - 56;
  const pillH = 62;
  const padX = 28;
  const gapX = 18;
  const gapY = 20;

  for (const skill of item.skills) {
    const tw = ctx.measureText(skill).width;
    const pw = tw + padX * 2;
    if (x + pw > maxX && x > 56) {
      x = 56;
      y += pillH + gapY;
    }
    if (y + pillH > h - 36) break;

    ctx.fillStyle = isDark ? `${item.accent}22` : `${item.accent}18`;
    ctx.strokeStyle = isDark ? `${item.accent}70` : `${item.accent}55`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, pw, pillH, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f4f1ea' : '#18181b';
    ctx.fillText(skill, x + padX, y + 40);

    x += pw + gapX;
  }

  return canvas;
}

const VideoRibbonSkills: React.FC<VideoRibbonSkillsProps> = ({
  selectedSkill = null,
  onSkillSelect,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const l1Ref = useRef<HTMLDivElement>(null);
  const l2Ref = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  const [gridSettled, setGridSettled] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [overlayBoxes, setOverlayBoxes] = useState<OverlayBox[]>([]);
  const [isPortraitMobile, setIsPortraitMobile] = useState(false);

  const projectsBySkill = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const category of skillCategories) {
      for (const skill of category.skills) {
        const normalizedSkill = normalizeTechName(skill);
        const matched = projects
          .filter((project) =>
            project.stack.some((tech) => normalizeTechName(tech) === normalizedSkill)
          )
          .map((project) => getShortProjectName(project.title));
        if (matched.length > 0) map.set(skill, matched);
      }
    }
    return map;
  }, []);

  const deckItems: RibbonDeckItem[] = useMemo(() => {
    const primary = skillCategories.map((cat, idx) => ({
      title: cat.title,
      accent: cat.accent,
      accentSecondary: cat.accentSecondary,
      skills: cat.skills,
      indexLabel: `0${idx + 1} / SKILLS`,
    }));
    // 2 extra ribbon-only cards (cards 7 & 8 exit before the 3x2 grid)
    const extras: RibbonDeckItem[] = [
      {
        title: 'AI / ML & Vision',
        accent: '#8b5cf6',
        accentSecondary: '#c084fc',
        skills: ['TensorFlow', 'scikit-learn', 'OpenCV', 'MediaPipe', 'YOLOv8'],
        indexLabel: '07 / RIBBON',
      },
      {
        title: 'Full-Stack Craft',
        accent: '#3b82f6',
        accentSecondary: '#60a5fa',
        skills: ['React.js', 'FastAPI', 'Node.js', 'PostgreSQL', 'Web Deployment'],
        indexLabel: '08 / RIBBON',
      },
    ];
    return [...primary, ...extras];
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!track || !stage || !canvas) return undefined;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    const scene = new THREE.Scene();
    const FOV = 35;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

    let path: THREE.CatmullRomCurve3 | null = null;
    let PATH_L = 1;
    const SAMPLES = 1200;
    const pathP: THREE.Vector3[] = [];
    const pathT: THREE.Vector3[] = [];
    const PH0 = -1.5;
    const PH1 = Math.PI * 2 + 1.35;

    function buildPath() {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 160; i++) {
        const t = i / 160;
        const ph = mix(PH0, PH1, t);
        const cs = Math.cos(ph);
        const u = 2 * t - 1;
        const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
        const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
        pts.push(
          new THREE.Vector3(
            edge * Math.sin(ph) * depth * 0.561,
            0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63,
            -depth
          )
        );
      }
      path = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      path.arcLengthDivisions = 1500;
      PATH_L = path.getLength();
      pathP.length = 0;
      pathT.length = 0;
      for (let i = 0; i <= SAMPLES; i++) {
        const u = i / SAMPLES;
        pathP.push(path.getPointAt(u));
        pathT.push(path.getTangentAt(u));
      }
    }

    const at = (s: number, op: THREE.Vector3, ot: THREE.Vector3) => {
      const f = clamp(s / PATH_L) * SAMPLES;
      const i = Math.min(SAMPLES - 1, Math.floor(f));
      const k = f - i;
      op.lerpVectors(pathP[i], pathP[i + 1], k);
      ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
    };

    const CARD_W = 2.1;
    const CARD_H = 1.32;
    const GAP = 0.03;
    const STEP = CARD_W + GAP;
    const NX = 28;
    const NY = 3;

    const vs = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
    const fs = `uniform sampler2D map;uniform float aspect,radius;varying vec2 vUv;
void main(){
  vec2 q=(abs(vUv-.5)-.5)*vec2(aspect,1.)+radius;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  float px=fwidth(d),a=1.-smoothstep(-px,px,d);
  if(a<.01)discard;
  vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
  vec3 c=texture2D(map,uv).rgb;
  float edge=smoothstep(-.014-px,-.014,d);
  gl_FragColor=vec4(mix(c,vec3(1.),edge*.14),a);
}`;

    const cards: RibbonCard[] = deckItems.map((item, i) => {
      const cardCanvas = drawSkillCardCanvas(item, isDark);
      const tex = new THREE.CanvasTexture(cardCanvas);
      tex.colorSpace = THREE.NoColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;

      const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
      const mat = new THREE.ShaderMaterial({
        vertexShader: vs,
        fragmentShader: fs,
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {
          map: { value: tex },
          aspect: { value: CARD_W / CARD_H },
          radius: { value: 0.025 },
        },
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);
      return { i, title: item.title, tex, geo, mat, mesh, rect: null };
    });

    const GZ = 8;
    let W = 1;
    let H = 1;
    let asp = 1;
    let cols = 3;
    let rows = 2;
    let tanH = 0.3153;

    function grid(i: number): GridRect {
      const vh = 2 * GZ * tanH;
      const vw = vh * asp;
      const gw = vw * (cols === 3 ? 0.78 : 0.9);
      const gap = gw * 0.018;
      const cw = (gw - gap * (cols - 1)) / cols;
      const ch = cw / (CARD_W / CARD_H);
      const gh = ch * rows + gap * 1.6 * (rows - 1);
      const c = i % cols;
      const r = Math.floor(i / cols);
      return {
        x: -gw / 2 + cw / 2 + c * (cw + gap),
        y: gh / 2 - ch / 2 - r * (ch + gap * 1.6),
        w: cw,
        h: ch,
        vw,
        vh,
        c,
        r,
      };
    }

    function syncOverlayBoxes() {
      setIsPortraitMobile(asp < 0.9);
      const boxes: OverlayBox[] = [];
      for (let i = 0; i < 6; i++) {
        const g = grid(i);
        boxes.push({
          leftPct: ((g.x - g.w / 2) / g.vw + 0.5) * 100,
          topPct: (0.5 - (g.y + g.h / 2) / g.vh) * 100,
          widthPct: (g.w / g.vw) * 100,
          heightPct: (g.h / g.vh) * 100,
        });
      }
      setOverlayBoxes(boxes);
    }

    function resize() {
      W = stage?.clientWidth || window.innerWidth;
      H = stage?.clientHeight || window.innerHeight;
      asp = W / Math.max(1, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(W, H, false);
      camera.aspect = asp;
      camera.fov = asp < 16 / 9 ? (Math.atan(0.561 / asp) * 360) / Math.PI : FOV;
      camera.updateProjectionMatrix();
      tanH = Math.tan((camera.fov * Math.PI) / 360);
      cols = asp < 0.9 ? 2 : 3;
      rows = asp < 0.9 ? 3 : 2;
      syncOverlayBoxes();
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();
    buildPath();

    let target = 0;
    let p = 0;
    let lastSettled = false;

    const readScroll = () => {
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      target = clamp(-rect.top / maxScroll);
    };
    window.addEventListener('scroll', readScroll, { passive: true });
    readScroll();

    const op = new THREE.Vector3();
    const ot = new THREE.Vector3();
    const up = new THREE.Vector3();
    const Y = new THREE.Vector3(0, 1, 0);
    const vp = new THREE.Vector3();

    function poseRibbon(c: RibbonCard, head: number) {
      const pos = c.geo.attributes.position;
      const centre = head - c.i * STEP;
      for (let iy = 0; iy <= NY; iy++) {
        for (let ix = 0; ix <= NX; ix++) {
          const k = iy * (NX + 1) + ix;
          const lu = ix / NX - 0.5;
          const lv = 0.5 - iy / NY;
          at(centre + lu * CARD_W, op, ot);
          up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
          vp.copy(op).addScaledVector(up, lv * CARD_H);
          pos.setXYZ(k, vp.x, vp.y, vp.z);
        }
      }
      pos.needsUpdate = true;
    }

    function poseGrid(c: RibbonCard, q: number) {
      const g = grid(c.i);
      const pos = c.geo.attributes.position;
      const dx = (g.c - (cols - 1) / 2) * 1.2;
      const dy = g.r < rows / 2 ? 1 : -1;
      const ox = dx * g.vw * 0.62 * (1 - q);
      const oy = dy * g.vh * (g.c === 1 ? 0.95 : 0.34) * (1 - q);
      const tilt = (1 - q) * 0.22 * (g.c - 1 || 0.5) * dy;
      const cs = Math.cos(tilt);
      const sn = Math.sin(tilt);
      for (let iy = 0; iy <= NY; iy++) {
        for (let ix = 0; ix <= NX; ix++) {
          const k = iy * (NX + 1) + ix;
          const x = (ix / NX - 0.5) * g.w;
          const y = (0.5 - iy / NY) * g.h;
          pos.setXYZ(
            k,
            g.x + ox + x * cs - y * sn,
            g.y + oy + x * sn + y * cs,
            -GZ - (1 - q) * 0.6 * Math.sin((ix / NX) * Math.PI)
          );
        }
      }
      pos.needsUpdate = true;
      c.rect = g;
    }

    const RIB_A = 0.14;
    const RIB_B = 0.63;

    function renderFrame() {
      const pp = p;
      const rise = 1 - out(span(pp, 0, 0.12));
      const run = mix(-50, 76, span(pp, 0, 0.58));
      const hlFade = 1 - span(pp, 0.55, 0.66);

      if (l1Ref.current) {
        l1Ref.current.style.transform = `translate3d(${run}vw,${rise * 34}vh,0)`;
        l1Ref.current.style.opacity = String(hlFade);
      }
      if (l2Ref.current) {
        l2Ref.current.style.transform = `translate3d(${-run}vw,${rise * 34}vh,0)`;
        l2Ref.current.style.opacity = String(hlFade);
      }

      if (ruleRef.current) {
        ruleRef.current.style.transform = `scaleX(${ease(span(pp, 0.72, 0.86))})`;
        ruleRef.current.style.top = '50%';
      }

      const settledNow = pp >= 0.85;
      if (settledNow !== lastSettled) {
        lastSettled = settledNow;
        setGridSettled(settledNow);
      }

      const pr = span(pp, RIB_A, RIB_B);
      const head = mix(0, PATH_L + cards.length * STEP, pr);

      for (const c of cards) {
        const s = head - c.i * STEP;
        const end = PATH_L - CARD_W;
        if (s < end) {
          c.mesh.visible = s > CARD_W;
          c.rect = null;
          if (c.mesh.visible) poseRibbon(c, head);
        } else if (c.i < cols * rows) {
          const st = mix(RIB_A, RIB_B, (end + c.i * STEP) / (PATH_L + cards.length * STEP));
          const q = out(span(pp, st, st + 0.13));
          // Once settled, DOM interactive glowing cards sit seamlessly over the 3x2 grid
          c.mesh.visible = !settledNow && q > 0.001;
          if (c.mesh.visible) poseGrid(c, q);
        } else {
          c.mesh.visible = false;
          c.rect = null;
        }
      }
      renderer.render(scene, camera);
    }

    let raf = 0;
    let alive = true;
    const loop = () => {
      if (!alive) return;
      p += (target - p) * 0.09;
      if (Math.abs(target - p) < 0.00005) p = target;
      renderFrame();
      raf = window.requestAnimationFrame(loop);
    };
    renderFrame();
    raf = window.requestAnimationFrame(loop);

    return () => {
      alive = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', readScroll);
      for (const c of cards) {
        c.tex.dispose();
        c.geo.dispose();
        c.mat.dispose();
      }
      renderer.dispose();
    };
  }, [deckItems, isDark]);

  const normalizedSelected = selectedSkill ? normalizeTechName(selectedSkill) : null;

  const renderCategoryCard = (cat: SkillCategory, idx: number, style?: React.CSSProperties) => {
    const isHovered = hoveredCard === idx;
    return (
      <div
        key={cat.title}
        style={{
          ...style,
          borderColor: isHovered ? cat.accent : undefined,
          boxShadow: isHovered
            ? `0 0 36px -6px ${cat.glow}, inset 0 1px 0 0 ${cat.accent}88`
            : undefined,
        }}
        onMouseEnter={() => setHoveredCard(idx)}
        onMouseLeave={() => setHoveredCard(null)}
        className="group relative rounded-2xl border border-border bg-card/90 dark:bg-[#0e0c18]/90 backdrop-blur-md p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 overflow-visible"
      >
        {/* Top glowing accent strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl transition-opacity duration-300"
          style={{
            background: `linear-gradient(90deg, ${cat.accent}, ${cat.accentSecondary})`,
            opacity: isHovered ? 1 : 0.65,
          }}
        />
        {/* Radial hover glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(240px circle at 20% 15%, ${cat.glow}, transparent 70%)`,
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-border/80">
          <h3 className="font-editorial text-sm sm:text-base lg:text-lg font-semibold tracking-tight text-card-foreground">
            {cat.title}
          </h3>
          <span
            className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border"
            style={{
              color: cat.accentSecondary,
              borderColor: `${cat.accent}55`,
              backgroundColor: `${cat.accent}18`,
            }}
          >
            0{idx + 1}
          </span>
        </div>

        <div className="relative z-10 flex flex-wrap gap-1.5 sm:gap-2 my-auto">
          {cat.skills.map((skill) => {
            const usedIn = projectsBySkill.get(skill);
            const tooltipText = usedIn ? `Used in: ${usedIn.join(', ')}` : null;
            const isSelected =
              normalizedSelected !== null &&
              normalizeTechName(skill) === normalizedSelected;

            return (
              <div key={skill} className="relative group/chip inline-flex">
                <button
                  type="button"
                  onClick={() => onSkillSelect?.(skill)}
                  aria-pressed={isSelected}
                  aria-label={
                    tooltipText ? `${skill} (${tooltipText})` : `Filter projects by ${skill}`
                  }
                  style={
                    isSelected
                      ? {
                          backgroundColor: cat.accent,
                          borderColor: cat.accent,
                          color: '#ffffff',
                          boxShadow: `0 0 14px ${cat.glow}`,
                        }
                      : undefined
                  }
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-md border transition-all ${
                    isSelected
                      ? ''
                      : tooltipText
                        ? 'bg-muted/60 border-border text-card-foreground hover:border-current'
                        : 'bg-muted/40 border-border/80 text-muted-foreground hover:text-card-foreground hover:border-border'
                  }`}
                >
                  <span>{skill}</span>
                  {tooltipText && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: isSelected ? '#ffffff' : cat.accentSecondary,
                      }}
                    />
                  )}
                </button>

                {tooltipText && (
                  <div
                    role="tooltip"
                    className="pointer-events-none opacity-0 translate-y-1 group-hover/chip:opacity-100 group-hover/chip:translate-y-0 transition-all duration-150 absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 rounded-md bg-foreground text-background text-[10px] font-mono whitespace-nowrap shadow-lg z-40"
                  >
                    {tooltipText}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div ref={trackRef} id="vante-track" className="vante-track">
      <div ref={stageRef} className="vante-stage" id="vante-stage">
        <h2 aria-label="Technical Skills">
          <div ref={l1Ref} className="hl" id="vante-l1" aria-hidden="true">
            <span>TECHNICAL</span>
          </div>
          <div ref={l2Ref} className="hl" id="vante-l2" aria-hidden="true">
            <span>SKILLS</span>
          </div>
        </h2>
        <div ref={ruleRef} id="vante-rule" />
        <canvas ref={canvasRef} id="vante-gl" />

        {/* Interactive 3x2 glowing skill cards aligned to landed WebGL slots */}
        <div
          aria-hidden={!gridSettled}
          className={`absolute inset-0 z-20 transition-opacity duration-500 ${
            gridSettled ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          {isPortraitMobile ? (
            <div className="h-full overflow-y-auto px-4 pt-20 pb-8 flex items-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl mx-auto">
                {skillCategories.map((cat, idx) => renderCategoryCard(cat, idx))}
              </div>
            </div>
          ) : (
            overlayBoxes.length === skillCategories.length &&
            skillCategories.map((cat, idx) => {
              const box = overlayBoxes[idx];
              return renderCategoryCard(cat, idx, {
                position: 'absolute',
                left: `${box.leftPct}%`,
                top: `${box.topPct}%`,
                width: `${box.widthPct}%`,
                height: `${box.heightPct}%`,
              });
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoRibbonSkills;
