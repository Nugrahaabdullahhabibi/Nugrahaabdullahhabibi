import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampDragOffset,
  computeCardTilt,
  computeStrapCurve,
  INITIAL_LANYARD_STATE,
  isClickInteraction,
  isLanyardSettled,
  stepLanyardSpring,
} from './lanyardPhysics';

test('clampDragOffset leaves small offsets untouched and soft-clamps far drags', () => {
  assert.deepEqual(clampDragOffset(40, -30, 175), { x: 40, y: -30 });

  const far = clampDragOffset(400, 0, 175);
  assert.ok(far.x > 175);
  assert.ok(far.x < 218);
  assert.equal(far.y, 0);
});

test('isClickInteraction differentiates tap/click from drag', () => {
  assert.equal(isClickInteraction(100, 100, 102, 103), true);
  assert.equal(isClickInteraction(100, 100, 110, 100), false);
});

test('stepLanyardSpring oscillates toward origin and settles cleanly', () => {
  let state = {
    ...INITIAL_LANYARD_STATE,
    x: 120,
    y: 40,
  };

  for (let i = 0; i < 180; i++) {
    state = stepLanyardSpring(state, 1 / 60);
  }

  assert.equal(isLanyardSettled(state), true);
  assert.ok(Math.abs(state.x) < 0.2);
  assert.ok(Math.abs(state.y) < 0.2);
});

test('stepLanyardSpring couples swing angle to horizontal drag displacement', () => {
  const stepped = stepLanyardSpring(
    { ...INITIAL_LANYARD_STATE, x: 100, y: 0 },
    1 / 60
  );
  assert.ok(stepped.vx < 0);
  assert.ok(Math.abs(stepped.angle) > 0);
});

test('computeStrapCurve generates valid SVG quadratic path and clasp angle', () => {
  const straight = computeStrapCurve(200, 0, 200, 120);
  assert.match(straight.pathD, /^M 200\.0 0\.0 Q /);
  assert.equal(Math.round(straight.strapRotationDeg), 0);

  const pulledRight = computeStrapCurve(200, 0, 310, 130);
  assert.ok(pulledRight.ctrlX > 200);
  assert.ok(pulledRight.ctrlX < 310);
  assert.ok(pulledRight.strapRotationDeg < 0);
});

test('computeCardTilt clamps pointer coordinates and maps gloss percentage', () => {
  const center = computeCardTilt(0, 0);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0, glossX: 50, glossY: 50 });

  const corner = computeCardTilt(1, -1);
  assert.equal(corner.glossX, 100);
  assert.equal(corner.glossY, 0);
  assert.equal(corner.rotateX, 11);
  assert.equal(corner.rotateY, 13);
});
