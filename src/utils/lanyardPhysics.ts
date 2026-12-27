export interface LanyardState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
}

export interface SpringParams {
  stiffness: number;
  damping: number;
  angleStiffness: number;
  angleDamping: number;
}

export const DEFAULT_SPRING: SpringParams = {
  stiffness: 185,
  damping: 11.5,
  angleStiffness: 165,
  angleDamping: 9.5,
};

export const INITIAL_LANYARD_STATE: LanyardState = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  angle: 0,
  vAngle: 0,
};

/** Soft rubber-band clamp so dragging feels tactile and elastic. */
export function clampDragOffset(
  dx: number,
  dy: number,
  maxRadius = 175
): { x: number; y: number } {
  const dist = Math.hypot(dx, dy);
  if (dist === 0 || dist <= maxRadius) {
    return { x: dx, y: dy };
  }
  const excess = dist - maxRadius;
  const softDist = maxRadius + Math.tanh(excess / 90) * 42;
  const scale = softDist / dist;
  return {
    x: dx * scale,
    y: dy * scale,
  };
}

/** Distinguish a deliberate click/tap (flip) from a drag gesture. */
export function isClickInteraction(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  thresholdPx = 6
): boolean {
  return Math.hypot(endX - startX, endY - startY) < thresholdPx;
}

/** Step semi-implicit Euler spring simulation toward (0, 0) rest point. */
export function stepLanyardSpring(
  state: LanyardState,
  dt: number,
  params: SpringParams = DEFAULT_SPRING
): LanyardState {
  const safeDt = Math.min(Math.max(dt, 0), 0.04);
  if (safeDt === 0) return state;

  const ax = -params.stiffness * state.x - params.damping * state.vx;
  const ay = -params.stiffness * state.y - params.damping * state.vy;

  const vx = state.vx + ax * safeDt;
  const vy = state.vy + ay * safeDt;
  const x = state.x + vx * safeDt;
  const y = state.y + vy * safeDt;

  // Pendulum swing couples naturally with horizontal displacement and velocity.
  const targetAngle = Math.max(-32, Math.min(32, -x * 0.14 - vx * 0.011));
  const aAngle =
    params.angleStiffness * (targetAngle - state.angle) -
    params.angleDamping * state.vAngle;

  const vAngle = state.vAngle + aAngle * safeDt;
  const angle = state.angle + vAngle * safeDt;

  return { x, y, vx, vy, angle, vAngle };
}

export function isLanyardSettled(
  state: LanyardState,
  posEpsilon = 0.2,
  velEpsilon = 0.5
): boolean {
  return (
    Math.abs(state.x) < posEpsilon &&
    Math.abs(state.y) < posEpsilon &&
    Math.abs(state.vx) < velEpsilon &&
    Math.abs(state.vy) < velEpsilon &&
    Math.abs(state.angle) < 0.08 &&
    Math.abs(state.vAngle) < 0.2
  );
}

/** Compute dynamic SVG quadratic Bézier curve for the woven lanyard strap. */
export function computeStrapCurve(
  anchorX: number,
  anchorY: number,
  endX: number,
  endY: number
): { pathD: string; ctrlX: number; ctrlY: number; strapRotationDeg: number } {
  const dx = endX - anchorX;
  const dy = endY - anchorY;
  const dist = Math.hypot(dx, dy);

  // Subtle horizontal lag gives the strap realistic flexible weight
  const ctrlX = anchorX + dx * 0.42;
  const sag = Math.max(0, 18 - dist * 0.06);
  const ctrlY = anchorY + dy * 0.54 + sag;

  const pathD = `M ${anchorX.toFixed(1)} ${anchorY.toFixed(1)} Q ${ctrlX.toFixed(
    1
  )} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;

  // Clasp tangent angle at the card attachment point
  const tangentX = endX - ctrlX;
  const tangentY = endY - ctrlY;
  const strapRotationDeg = ((Math.atan2(tangentX, tangentY) * -180) / Math.PI) || 0;

  return { pathD, ctrlX, ctrlY, strapRotationDeg };
}

/** Compute 3D perspective tilt + moving hologram gloss coordinates. */
export function computeCardTilt(normX: number, normY: number): {
  rotateX: number;
  rotateY: number;
  glossX: number;
  glossY: number;
} {
  const cx = Math.max(-0.5, Math.min(0.5, normX));
  const cy = Math.max(-0.5, Math.min(0.5, normY));
  return {
    rotateX: Number((-cy * 22).toFixed(2)),
    rotateY: Number((cx * 26).toFixed(2)),
    glossX: Number(((cx + 0.5) * 100).toFixed(1)),
    glossY: Number(((cy + 0.5) * 100).toFixed(1)),
  };
}
