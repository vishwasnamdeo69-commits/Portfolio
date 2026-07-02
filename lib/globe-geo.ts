import * as THREE from "three";

const EARTH_RADIUS = 1;

/** Unit direction → sphere surface position */
export function sphereDirToVector3(
  dir: [number, number, number],
  radius = EARTH_RADIUS
) {
  return new THREE.Vector3(...dir).normalize().multiplyScalar(radius);
}

/** Geographic lat/lng → unit sphere position (Y-up, standard mapping). */
export function latLngToVector3(lat: number, lng: number, radius = EARTH_RADIUS) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lng + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/** Great-circle arc elevated above the globe surface. */
export function buildGlobeArc(
  from: THREE.Vector3,
  to: THREE.Vector3,
  segments = 64,
  lift = 0.12
) {
  const start = from.clone().normalize();
  const end = to.clone().normalize();
  const points: THREE.Vector3[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = new THREE.Vector3().copy(start).lerp(end, t).normalize();
    const h = EARTH_RADIUS + lift + Math.sin(t * Math.PI) * lift * 1.6;
    points.push(p.multiplyScalar(h));
  }

  return points;
}

export function buildGlobeArcCurve(
  from: THREE.Vector3,
  to: THREE.Vector3,
  segments = 64,
  lift = 0.12
) {
  return new THREE.CatmullRomCurve3(buildGlobeArc(from, to, segments, lift));
}

export { EARTH_RADIUS };
