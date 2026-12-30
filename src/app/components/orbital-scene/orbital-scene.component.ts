import { AfterViewInit, Component, ElementRef, Input, NgZone, OnDestroy, ViewChild } from '@angular/core';

type Point = { x: number; y: number; z: number; hue: number; light: number };
type Projected = { x: number; y: number; z: number; scale: number };

@Component({
  selector: 'app-orbital-scene',
  standalone: true,
  template: `
    <div class="scene" (pointermove)="aim($event)" (pointerleave)="resetAim()">
      <canvas #canvas aria-hidden="true"></canvas>
      <button type="button" class="motion" (click)="toggleMotion()"
        [attr.aria-label]="paused ? (language === 'de' ? 'Animation starten' : 'Play animation') : (language === 'de' ? 'Animation pausieren' : 'Pause animation')">
        <span aria-hidden="true" class="motion-icon" [class.play]="paused"></span>
      </button>
    </div>
  `,
  styles: [`
    :host{display:block;width:100%;height:100%;position:relative}
    .scene{position:relative;width:100%;height:100%;touch-action:pan-y}
    canvas{display:block;width:100%;height:100%}
    .motion{position:absolute;right:13px;top:13px;width:36px;height:36px;display:grid;place-items:center;border:1px solid #41627a;background:#0a1325cc;color:#d4e5f7;border-radius:50%;font:16px Arial;cursor:pointer;z-index:2}
    .motion-icon{width:11px;height:13px;border-inline:3px solid currentColor}.motion-icon.play{width:0;height:0;border:0;border-left:10px solid currentColor;border-block:6px solid transparent;margin-left:2px}
    .motion:hover{border-color:#8ce4ff;color:#8ce4ff}
    .motion:focus-visible{outline:2px solid #8ce4ff;outline-offset:3px}
  `]
})
export class OrbitalSceneComponent implements AfterViewInit, OnDestroy {
  @Input() language: 'de' | 'en' = 'de';
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;
  paused = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  private ctx?: CanvasRenderingContext2D;
  private size = { width: 0, height: 0 };
  private points: Point[] = [];
  private rings: Point[][] = [];
  private frame = 0;
  private last = 0;
  private time = 0;
  private visible = true;
  private observer?: ResizeObserver;
  private intersection?: IntersectionObserver;
  private motionPreference?: MediaQueryList;
  private target = { x: 0, y: 0 };
  private tilt = { x: 0, y: 0 };

  constructor(private zone: NgZone) {}

  ngAfterViewInit() {
    this.ctx = this.canvas.nativeElement.getContext('2d') ?? undefined;
    if (!this.ctx) return;
    this.motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
    this.paused = this.motionPreference.matches;
    this.motionPreference.addEventListener('change', this.preferenceChanged);
    // Real 3D torus surface sampled in local coordinates.
    for (let i = 0; i < 96; i++) {
      const u = i * Math.PI * 2 / 96;
      for (let j = 0; j < 20; j++) {
        const v = j * Math.PI * 2 / 20;
        const r = 1.05 + .37 * Math.cos(v);
        this.points.push({
          x: r * Math.cos(u), y: r * Math.sin(u), z: .37 * Math.sin(v),
          hue: 188 + 75 * (.5 + .5 * Math.sin(u + v * .6)),
          light: .5 + .5 * Math.cos(v)
        });
      }
    }
    for (let i = 0; i < 3; i++) {
      const ring: Point[] = [];
      const angle = (i - 1) * .8;
      for (let j = 0; j <= 100; j++) {
        const a = j * Math.PI * 2 / 100;
        const r = 1.66 + i * .12;
        ring.push({x: r * Math.cos(a), y: r * Math.sin(a) * Math.cos(angle), z: r * Math.sin(a) * Math.sin(angle), hue: 196 + i * 22, light: 1});
      }
      this.rings.push(ring);
    }
    this.zone.runOutsideAngular(() => {
      this.observer = new ResizeObserver(() => this.resize());
      this.observer.observe(this.canvas.nativeElement);
      this.intersection = new IntersectionObserver(entries => {
        this.visible = entries[0].isIntersecting;
        if (this.visible) this.start(); else this.stop();
      });
      this.intersection.observe(this.canvas.nativeElement);
      document.addEventListener('visibilitychange', this.visibilityChanged);
      this.resize();
      this.start();
    });
  }

  private preferenceChanged = (event: MediaQueryListEvent) => this.zone.run(() => {
    this.paused = event.matches;
    this.paused ? this.stop() : this.start();
  });
  private visibilityChanged = () => document.hidden ? this.stop() : this.start();

  aim(event: PointerEvent) {
    if (this.paused || event.pointerType === 'touch') return;
    const rect = this.canvas.nativeElement.getBoundingClientRect();
    this.target = {x: (event.clientY - rect.top - rect.height / 2) / rect.height * .7,
      y: (event.clientX - rect.left - rect.width / 2) / rect.width * .9};
  }
  resetAim() { this.target = {x: 0, y: 0}; }
  toggleMotion() {
    this.paused = !this.paused;
    if (this.paused) { this.resetAim(); this.stop(); }
    else this.start();
  }
  private resize() {
    const canvas = this.canvas.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.size = {width: rect.width, height: rect.height};
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.draw();
  }
  private start() {
    if (this.frame || this.paused || !this.visible || document.hidden || !this.ctx) return;
    this.last = 0;
    this.zone.runOutsideAngular(() => { this.frame = requestAnimationFrame(this.tick); });
  }
  private stop() { if (this.frame) cancelAnimationFrame(this.frame); this.frame = 0; }
  private tick = (now: number) => {
    this.frame = 0;
    if (this.paused || !this.visible || document.hidden) return;
    if (!this.last || now - this.last >= 28) {
      this.time += this.last ? Math.min((now - this.last) / 1000, .08) : 0;
      this.last = now;
      this.tilt.x += (this.target.x - this.tilt.x) * .08;
      this.tilt.y += (this.target.y - this.tilt.y) * .08;
      this.draw();
    }
    this.frame = requestAnimationFrame(this.tick);
  };

  private draw() {
    const ctx = this.ctx;
    const {width: w, height: h} = this.size;
    if (!ctx || !w || !h) return;
    ctx.clearRect(0, 0, w, h);
    const unit = Math.min(w, h) * .208;
    const cx = w * .5, cy = h * .47;
    const ax = .75 + Math.sin(this.time * .24) * .23 + this.tilt.x;
    const ay = -.35 + this.time * .20 + this.tilt.y;
    const az = -.35 + Math.sin(this.time * .16) * .2;
    const sx = Math.sin(ax), cxr = Math.cos(ax), sy = Math.sin(ay), cyr = Math.cos(ay), sz = Math.sin(az), cz = Math.cos(az);
    const project = (p: Point): Projected => {
      const y = p.y * cxr - p.z * sx, z = p.y * sx + p.z * cxr;
      const x2 = p.x * cyr + z * sy, z2 = -p.x * sy + z * cyr;
      const x3 = x2 * cz - y * sz, y3 = x2 * sz + y * cz;
      const scale = 5 / (5 - z2);
      return {x: cx + x3 * unit * scale, y: cy + y3 * unit * scale, z: z2, scale};
    };
    const glow = ctx.createRadialGradient(cx, cy, 5, cx, cy, unit * 2.2);
    glow.addColorStop(0, 'rgba(34,107,174,.15)');
    glow.addColorStop(.65, 'rgba(47,64,174,.075)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < this.rings.length; i++) {
      const ring = this.rings[i];
      ctx.beginPath();
      for (let j = 0; j < ring.length; j++) {
        const p = project(ring[j]);
        if (j === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = `hsla(${ring[0].hue}, 95%, 73%, .23)`;
      ctx.lineWidth = .9;
      ctx.stroke();
      const p = project(ring[Math.floor((this.time * (12 + i * 4) + i * 31) % 100)]);
      ctx.beginPath(); ctx.arc(p.x, p.y, 3.2 * p.scale, 0, Math.PI * 2);
      ctx.fillStyle = '#b8eeff'; ctx.fill();
    }
    const dots = this.points.map(p => ({...project(p), hue: p.hue, light: p.light})).sort((a,b) => a.z-b.z);
    for (const p of dots) {
      const depth = Math.max(0, Math.min(1, (p.z + 1.5) / 3));
      ctx.beginPath();
      ctx.arc(p.x, p.y, (0.65 + depth * 1.3) * p.scale * Math.min(1, unit / 85), 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 92%, ${47 + depth * 30 + p.light * 9}%, ${.28 + depth * .67})`;
      ctx.fill();
    }
  }

  ngOnDestroy() {
    this.stop();
    this.observer?.disconnect();
    this.intersection?.disconnect();
    this.motionPreference?.removeEventListener('change', this.preferenceChanged);
    document.removeEventListener('visibilitychange', this.visibilityChanged);
  }
}
