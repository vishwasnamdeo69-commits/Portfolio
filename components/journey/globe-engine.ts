import * as THREE from "three";
import { journeyNodes, journeyRoute, getJourneyNode } from "@/lib/journey-nodes";
import { sphereDirToVector3, buildGlobeArc, EARTH_RADIUS } from "@/lib/globe-geo";

const EARTH_TEXTURE =
  "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg";
const CAMERA_DEFAULT = new THREE.Vector3(0, 0.48, 2.75);
const LOOK_DEFAULT = new THREE.Vector3(0, -0.05, 0);

type Callbacks = {
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
};

type MarkerState = {
  id: string;
  group: THREE.Group;
  pulse: THREE.Mesh | null;
  highlight: boolean;
  phase: number;
  stem: THREE.Mesh;
  head: THREE.Mesh;
  ring: THREE.Mesh;
};

type RouteState = {
  id: string;
  fromId: string;
  toId: string;
  points: THREE.Vector3[];
  lit: boolean;
  win: boolean;
  glowLine: THREE.Line;
  coreLine: THREE.Line;
  glowOpacity: number;
  coreOpacity: number;
  glowTarget: number;
  coreTarget: number;
  pulses: { mesh: THREE.Mesh; t: number; speed: number }[];
};

function nodePosition(dir: [number, number, number]) {
  return sphereDirToVector3(dir, EARTH_RADIUS);
}

function rotationToFace(dir: [number, number, number]) {
  const p = new THREE.Vector3(...dir).normalize();
  if (!Number.isFinite(p.x) || !Number.isFinite(p.z)) return 0;
  return Math.atan2(-p.x, p.z);
}

function lerpAngle(from: number, to: number, t: number) {
  let delta = to - from;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return from + delta * t;
}

function isRouteLit(focusId: string | null, fromId: string, toId: string) {
  return !focusId || focusId === fromId || focusId === toId;
}

function createStars(count: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 40 + Math.random() * 40;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.04,
    transparent: true,
    opacity: 0.55,
    sizeAttenuation: true,
  });
  return new THREE.Points(geo, mat);
}

function createLine(points: THREE.Vector3[], color: number, opacity: number, width = 1) {
  const geo = new THREE.BufferGeometry().setFromPoints(points);
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    linewidth: width,
    depthWrite: false,
  });
  return new THREE.Line(geo, mat);
}

function createMarker(
  node: (typeof journeyNodes)[0],
  position: THREE.Vector3,
  callbacks: Callbacks
): MarkerState {
  const group = new THREE.Group();
  group.position.copy(position);

  const normal = position.clone().normalize();
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

  const color = node.highlight ? 0x836fff : 0x5d8eff;

  const ringGeo = new THREE.RingGeometry(0.012, 0.018, 32);
  const ringMat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.002;

  const stemGeo = new THREE.CylinderGeometry(0.003, 0.006, 0.05, 8);
  const stemMat = new THREE.MeshStandardMaterial({
    color: 0xeef4ff,
    emissive: color,
    emissiveIntensity: 1.1,
    metalness: 0.4,
    roughness: 0.3,
    transparent: true,
  });
  const stem = new THREE.Mesh(stemGeo, stemMat);
  stem.position.y = 0.032;
  stem.userData.markerId = node.id;

  const headGeo = new THREE.SphereGeometry(0.009, 12, 12);
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: color,
    emissiveIntensity: 1.2,
  });
  const head = new THREE.Mesh(headGeo, headMat);
  head.position.y = 0.062;
  head.userData.markerId = node.id;

  group.add(ring, stem, head);

  let pulse: THREE.Mesh | null = null;
  if (node.highlight) {
    const pulseGeo = new THREE.RingGeometry(0.02, 0.035, 32);
    const pulseMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    pulse = new THREE.Mesh(pulseGeo, pulseMat);
    pulse.rotation.x = -Math.PI / 2;
    pulse.position.y = 0.001;
    group.add(pulse);
  }

  stem.userData.onSelect = () => callbacks.onSelect(node.id);
  head.userData.onSelect = () => callbacks.onSelect(node.id);

  return {
    id: node.id,
    group,
    pulse,
    highlight: !!node.highlight,
    phase: node.phase,
    stem,
    head,
    ring,
  };
}

function buildEarthGroup(earthMap: THREE.Texture) {
  const group = new THREE.Group();

  earthMap.colorSpace = THREE.SRGBColorSpace;
  earthMap.anisotropy = 16;

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(1, 92, 92),
    new THREE.MeshStandardMaterial({
      map: earthMap,
      roughness: 0.82,
      metalness: 0.06,
      emissive: 0x1a2848,
      emissiveIntensity: 0.15,
    })
  );
  group.add(earth);

  const wire = new THREE.Mesh(
    new THREE.SphereGeometry(1.004, 36, 24),
    new THREE.MeshBasicMaterial({
      color: 0x6b9aff,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    })
  );
  group.add(wire);

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(1, 60, 60),
    new THREE.MeshBasicMaterial({
      color: 0x5d8eff,
      transparent: true,
      opacity: 0.07,
      side: THREE.BackSide,
      depthWrite: false,
    })
  );
  atmosphere.scale.setScalar(1.045);
  group.add(atmosphere);

  const bloom = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 32),
    new THREE.MeshBasicMaterial({
      color: 0x4f7cff,
      transparent: true,
      opacity: 0.04,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  bloom.scale.setScalar(1.08);
  group.add(bloom);

  for (let i = 0; i < 8; i++) {
    const lat = -70 + i * 20;
    const r = Math.cos((lat * Math.PI) / 180);
    const y = Math.sin((lat * Math.PI) / 180);
    const latRing = new THREE.Mesh(
      new THREE.TorusGeometry(Math.max(r, 0.05), 0.0008, 4, 96),
      new THREE.MeshBasicMaterial({
        color: 0x7aa8ff,
        transparent: true,
        opacity: 0.12,
      })
    );
    latRing.rotation.x = Math.PI / 2;
    latRing.position.y = y;
    group.add(latRing);
  }

  const scanRing = new THREE.Mesh(
    new THREE.RingGeometry(1.02, 1.06, 128),
    new THREE.MeshBasicMaterial({
      color: 0x6b9aff,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scanRing.rotation.x = Math.PI / 2;
  scanRing.position.y = -0.02;
  scanRing.name = "scanRing";
  group.add(scanRing);

  const baseRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.12, 0.012, 16, 128),
    new THREE.MeshStandardMaterial({
      color: 0x9eb8e8,
      emissive: 0x4f7cff,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.25,
    })
  );
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = -0.05;
  baseRing.name = "baseRing";
  group.add(baseRing);

  const baseDisc = new THREE.Mesh(
    new THREE.RingGeometry(1.08, 1.18, 64),
    new THREE.MeshBasicMaterial({
      color: 0x4f7cff,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
    })
  );
  baseDisc.rotation.x = Math.PI / 2;
  baseDisc.position.y = -0.06;
  group.add(baseDisc);

  const groundGlow = new THREE.Mesh(
    new THREE.CircleGeometry(1.35, 64),
    new THREE.MeshBasicMaterial({
      color: 0x4f7cff,
      transparent: true,
      opacity: 0.06,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  groundGlow.rotation.x = Math.PI / 2;
  groundGlow.position.y = -0.08;
  group.add(groundGlow);

  return group;
}

export class GlobeEngine {
  private container: HTMLElement;
  private callbacks: Callbacks;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private globeGroup: THREE.Group;
  private markers: MarkerState[] = [];
  private routes: RouteState[] = [];
  private routeGroup = new THREE.Group();
  private raf = 0;
  private clock = new THREE.Clock();
  private rotY = -1.65;
  private rotTarget = -1.65;
  private focusId: string | null = "tit-shrijan";
  private focusLockUntil = 0;
  private camPos = CAMERA_DEFAULT.clone();
  private camLook = LOOK_DEFAULT.clone();
  private camPosTarget = CAMERA_DEFAULT.clone();
  private camLookTarget = LOOK_DEFAULT.clone();
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private hoveredId: string | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private scanRing: THREE.Mesh | null = null;
  private baseRing: THREE.Mesh | null = null;
  private running = false;

  constructor(container: HTMLElement, callbacks: Callbacks) {
    this.container = container;
    this.callbacks = callbacks;

    const w = container.clientWidth;
    const h = container.clientHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h);
    this.renderer.setClearColor(0x060912, 1);
    container.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.renderer.domElement.style.touchAction = "none";

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x060912, 4.5, 14);

    this.camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    this.camera.position.copy(CAMERA_DEFAULT);
    this.camera.lookAt(LOOK_DEFAULT);

    this.scene.add(new THREE.AmbientLight(0x8eb4ff, 0.35));
    const key = new THREE.DirectionalLight(0xc8dcff, 1.6);
    key.position.set(4, 2.5, 3);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0x4f7cff, 0.25);
    fill.position.set(-3, -1, -2);
    this.scene.add(fill);
    const accent = new THREE.PointLight(0x836fff, 0.6, 8);
    accent.position.set(0, 1.5, 2);
    this.scene.add(accent);

    this.scene.add(createStars(1200));

    this.globeGroup = new THREE.Group();
    this.globeGroup.position.y = -0.51;
    this.globeGroup.scale.setScalar(1.14);
    this.scene.add(this.globeGroup);

    const loader = new THREE.TextureLoader();
    loader.load(EARTH_TEXTURE, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy());
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
      const earth = buildEarthGroup(tex);
      this.scanRing = earth.getObjectByName("scanRing") as THREE.Mesh;
      this.baseRing = earth.getObjectByName("baseRing") as THREE.Mesh;
      this.globeGroup.add(earth);
    });

    const nodePositions = Object.fromEntries(
      journeyNodes.map((n) => [n.id, nodePosition(n.dir)])
    );

    this.markers = journeyNodes.map((node) => {
      const m = createMarker(node, nodePositions[node.id], callbacks);
      this.globeGroup.add(m.group);
      return m;
    });

    this.globeGroup.add(this.routeGroup);
    this.rebuildRoutes();
    this.applyFocus("tit-shrijan", true);

    this.bindEvents();
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);
  }

  setFocusId(id: string | null) {
    this.applyFocus(id);
  }

  setCallbacks(callbacks: Callbacks) {
    this.callbacks = callbacks;
  }

  attachTo(container: HTMLElement) {
    if (this.container === container) return;
    this.disposeEvents?.();
    this.resizeObserver?.disconnect();
    this.container = container;
    if (this.renderer.domElement.parentElement !== container) {
      container.appendChild(this.renderer.domElement);
    }
    this.bindEvents();
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);
    this.handleResize();
  }

  private applyFocus(id: string | null, instant = false) {
    if (!instant && id === this.focusId) return;
    const node = getJourneyNode(id);
    if (!node || !node.dir.every((v) => Number.isFinite(v))) {
      if (id !== null) return;
      this.focusId = id;
      this.camPosTarget.copy(CAMERA_DEFAULT);
      this.camLookTarget.copy(LOOK_DEFAULT);
      this.updateRouteTargets();
      this.updateMarkerVisuals();
      return;
    }
    this.focusId = id;

    this.rotTarget = rotationToFace(node.dir);
    if (!Number.isFinite(this.rotTarget)) return;
    this.focusLockUntil = performance.now() + 4800;

    const n = new THREE.Vector3(...node.dir).normalize();
    this.camPosTarget.set(
      CAMERA_DEFAULT.x + n.x * 0.07,
      CAMERA_DEFAULT.y + n.y * 0.02,
      CAMERA_DEFAULT.z
    );
    this.camLookTarget.set(
      LOOK_DEFAULT.x + n.x * 0.05,
      LOOK_DEFAULT.y + n.y * 0.015,
      LOOK_DEFAULT.z
    );

    if (instant) {
      this.rotY = this.rotTarget;
      this.camPos.copy(this.camPosTarget);
      this.camLook.copy(this.camLookTarget);
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(this.camLook);
    }
    this.updateRouteTargets();
    this.updateMarkerVisuals();
  }

  private rebuildRoutes() {
    while (this.routeGroup.children.length) {
      const child = this.routeGroup.children[0];
      this.routeGroup.remove(child);
      if (child instanceof THREE.Line) {
        child.geometry.dispose();
        (child.material as THREE.Material).dispose();
      }
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        (child.material as THREE.Material).dispose();
      }
    }
    this.routes = [];

    const nodePositions = Object.fromEntries(
      journeyNodes.map((n) => [n.id, nodePosition(n.dir)])
    );

    journeyRoute.slice(0, -1).forEach((fromId, i) => {
      const toId = journeyRoute[i + 1];
      const from = nodePositions[fromId];
      const to = nodePositions[toId];
      if (!from || !to) return;

      const lit = isRouteLit(this.focusId, fromId, toId);
      const win = toId === "tit-shrijan";
      const points = buildGlobeArc(from, to, 72, lit ? 0.14 : 0.08);
      const color = win ? 0xa898ff : 0x6b9aff;

      const glowTarget = lit ? 0.35 : 0.08;
      const coreTarget = lit ? 0.85 : 0.2;
      const glowLine = createLine(points, color, glowTarget);
      const coreLine = createLine(points, lit ? 0xc8dcff : 0x3a5080, coreTarget);

      this.routeGroup.add(glowLine, coreLine);

      const pulses: RouteState["pulses"] = [0, 0.5].map((phase) => {
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.008, 8, 8),
          new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: lit ? 0.85 : 0,
            depthWrite: false,
          })
        );
        this.routeGroup.add(mesh);
        return { mesh, t: phase, speed: 0.1 };
      });

      this.routes.push({
        id: `${fromId}-${toId}`,
        fromId,
        toId,
        points,
        lit,
        win,
        glowLine,
        coreLine,
        glowOpacity: glowTarget,
        coreOpacity: coreTarget,
        glowTarget,
        coreTarget,
        pulses,
      });
    });
  }

  private updateRouteTargets() {
    for (const route of this.routes) {
      const lit = isRouteLit(this.focusId, route.fromId, route.toId);
      route.lit = lit;
      route.glowTarget = lit ? 0.35 : 0.08;
      route.coreTarget = lit ? 0.85 : 0.2;
      for (const pulse of route.pulses) {
        const pulseMat = pulse.mesh.material as THREE.MeshBasicMaterial;
        pulseMat.opacity = lit ? 0.85 : 0;
      }
    }
  }

  private updateMarkerVisuals() {
    for (const m of this.markers) {
      const active = this.focusId === m.id;
      const dimmed = !!this.focusId && this.focusId !== m.id;
      const color = m.highlight ? 0x836fff : 0x5d8eff;
      const scale = active ? 1.35 : dimmed ? 0.75 : 1;
      m.group.userData.baseScale = scale;

      (m.ring.material as THREE.MeshBasicMaterial).opacity = active
        ? 0.95
        : dimmed
        ? 0.25
        : 0.55;

      const stemMat = m.stem.material as THREE.MeshStandardMaterial;
      stemMat.emissiveIntensity = active ? 2.2 : dimmed ? 0.4 : 1.1;
      stemMat.opacity = dimmed ? 0.45 : 0.95;
      m.stem.scale.y = active ? 1.4 : 1;
      m.stem.position.y = active ? 0.045 : 0.032;

      const headMat = m.head.material as THREE.MeshStandardMaterial;
      headMat.emissiveIntensity = active ? 3 : 1.2;
      headMat.opacity = dimmed ? 0.4 : 1;
      m.head.position.y = active ? 0.082 : 0.062;
      m.head.scale.setScalar(active ? 1.33 : 1);

      stemMat.emissive.setHex(color);
      headMat.emissive.setHex(color);
      (m.ring.material as THREE.MeshBasicMaterial).color.setHex(color);
    }
  }

  private bindEvents() {
    const el = this.renderer.domElement;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(
        this.markers.flatMap((m) => [m.stem, m.head]),
        false
      );

      const hit = hits[0]?.object.userData.markerId as string | undefined;
      if (hit !== this.hoveredId) {
        this.hoveredId = hit ?? null;
        this.callbacks.onHover(this.hoveredId);
        el.style.cursor = hit ? "pointer" : "";
      }
    };

    const onClick = () => {
      if (!this.hoveredId) return;
      this.applyFocus(this.hoveredId);
      this.callbacks.onSelect(this.hoveredId);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("click", onClick);
    el.addEventListener("pointerleave", () => {
      this.hoveredId = null;
      this.callbacks.onHover(null);
      el.style.cursor = "";
    });

    this.disposeEvents = () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("click", onClick);
    };
  }

  private disposeEvents: (() => void) | null = null;

  private handleResize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w === 0 || h === 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.updateMarkerVisuals();
    const tick = () => {
      try {
        const delta = this.clock.getDelta();
        const t = this.clock.elapsedTime;

        const focusT = 1 - Math.exp(-1.15 * delta);
        if (performance.now() < this.focusLockUntil) {
          this.rotY = lerpAngle(this.rotY, this.rotTarget, focusT);
        } else {
          this.rotY += delta * 0.006;
        }
        if (!Number.isFinite(this.rotY)) this.rotY = 0;
        this.globeGroup.rotation.y = this.rotY;
        this.globeGroup.rotation.x = THREE.MathUtils.lerp(
          this.globeGroup.rotation.x,
          0.38,
          1 - Math.exp(-2 * delta)
        );

        const camT = 1 - Math.exp(-2.2 * delta);
        this.camPos.lerp(this.camPosTarget, camT);
        this.camLook.lerp(this.camLookTarget, camT);
        if (Number.isFinite(this.camPos.x + this.camPos.y + this.camPos.z)) {
          this.camera.position.copy(this.camPos);
        }
        if (Number.isFinite(this.camLook.x + this.camLook.y + this.camLook.z)) {
          this.camera.lookAt(this.camLook);
        }

        if (this.scanRing) {
          this.scanRing.rotation.z = t * 0.12;
          (this.scanRing.material as THREE.MeshBasicMaterial).opacity =
            0.12 + Math.sin(t * 0.8) * 0.04;
        }
        if (this.baseRing) {
          this.baseRing.rotation.z = -t * 0.06;
        }

        for (const m of this.markers) {
          const base = (m.group.userData.baseScale as number) ?? 1;
          const breathe = 1 + Math.sin(t * 1.6 + m.phase) * 0.04;
          m.group.scale.setScalar(base * breathe);

          if (m.pulse) {
            const active = this.focusId === m.id;
            (m.pulse.material as THREE.MeshBasicMaterial).opacity = active
              ? 0.35 + Math.sin(t * 2.5) * 0.15
              : 0.15;
            m.pulse.scale.setScalar(1 + Math.sin(t * 2) * 0.12);
          }
        }

        for (const route of this.routes) {
          const routeT = 1 - Math.exp(-4 * delta);
          route.glowOpacity = THREE.MathUtils.lerp(route.glowOpacity, route.glowTarget, routeT);
          route.coreOpacity = THREE.MathUtils.lerp(route.coreOpacity, route.coreTarget, routeT);
          (route.glowLine.material as THREE.LineBasicMaterial).opacity = route.glowOpacity;
          (route.coreLine.material as THREE.LineBasicMaterial).opacity = route.coreOpacity;

          for (const pulse of route.pulses) {
            if (!route.lit || route.points.length < 2) continue;
            pulse.t = (pulse.t + delta * pulse.speed) % 1;
            const idx = Math.floor(pulse.t * (route.points.length - 1));
            const frac = pulse.t * (route.points.length - 1) - idx;
            const a = route.points[idx];
            const b = route.points[Math.min(idx + 1, route.points.length - 1)];
            if (!a || !b) continue;
            pulse.mesh.position.lerpVectors(a, b, frac);
          }
        }

        this.renderer.render(this.scene, this.camera);
      } catch {
        // Keep RAF alive even if a transition update fails once.
      }
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.disposeEvents?.();
    this.resizeObserver?.disconnect();
  }

  dispose() {
    this.stop();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
