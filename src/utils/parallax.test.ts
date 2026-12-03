import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampValue,
  computeCameraScrollZ,
  computeClickWorldPoint,
  computeParallaxTransform,
  computeScrollLayerState,
  formatJakartaClock,
  stepSpringImpulse,
} from './parallax';

test('clampValue bounds input correctly', () => {
  assert.equal(clampValue(150, -100, 100), 100);
  assert.equal(clampValue(-250, -100, 100), -100);
  assert.equal(clampValue(42, -100, 100), 42);
});

test('computeParallaxTransform returns neutral transform when disabled', () => {
  const result = computeParallaxTransform(
    {
      pointerX: 1200,
      pointerY: 200,
      viewportWidth: 1440,
      viewportHeight: 900,
      elementCenterX: 720,
      enabled: false,
    },
    { speedX: 0.15, speedY: 0.12, speedZ: 0.45, rotation: 0.85, distance: 650 }
  );

  assert.equal(result.translateX, 0);
  assert.equal(result.translateY, 0);
  assert.equal(result.translateZ, 0);
  assert.equal(result.rotateY, 0);
  assert.equal(
    result.cssTransform,
    'perspective(1850px) translateZ(0px) rotateY(0deg) translateX(0px) translateY(0px)'
  );
});

test('computeParallaxTransform applies 4-axis parallax depth proportional to speed factors', () => {
  const bg = computeParallaxTransform(
    {
      pointerX: 1440,
      pointerY: 900,
      viewportWidth: 1440,
      viewportHeight: 900,
      elementCenterX: 720,
      enabled: true,
    },
    { speedX: 0.03, speedY: 0.03, speedZ: 0, rotation: 0, distance: -150 }
  );

  const fg = computeParallaxTransform(
    {
      pointerX: 1440,
      pointerY: 900,
      viewportWidth: 1440,
      viewportHeight: 900,
      elementCenterX: 720,
      enabled: true,
    },
    { speedX: 0.22, speedY: 0.18, speedZ: 0.55, rotation: 1.1, distance: 850 }
  );

  assert.ok(Math.abs(fg.translateX) > Math.abs(bg.translateX));
  assert.ok(Math.abs(fg.translateY) > Math.abs(bg.translateY));
  assert.equal(bg.translateZ, 0);
  assert.notEqual(fg.translateZ, 0);
  assert.equal(bg.rotateY, 0);
  assert.ok(fg.rotateY > 0);
  assert.match(fg.cssTransform, /^perspective\(1850px\) translateZ\(-?\d+(\.\d+)?px\)/);
});

test('computeScrollLayerState sinks monumental headline behind rising ridge and disperses butterflies', () => {
  const startText = computeScrollLayerState(0, 'text');
  assert.deepEqual(startText, { xPercent: 0, yPercent: 0, scale: 1, opacity: 1 });

  const midText = computeScrollLayerState(0.5, 'text');
  const midRidge = computeScrollLayerState(0.5, 'ridge');
  const midLeftButterfly = computeScrollLayerState(0.5, 'butterflyLeft');
  const midRightButterfly = computeScrollLayerState(0.5, 'butterflyRight');

  assert.ok(midText.yPercent > 0);
  assert.ok(midRidge.yPercent < 0);
  assert.ok(midLeftButterfly.xPercent < 0);
  assert.ok(midRightButterfly.xPercent > 0);
  assert.ok(midLeftButterfly.yPercent < midRidge.yPercent);

  assert.deepEqual(computeScrollLayerState(2.5, 'ridge'), computeScrollLayerState(1, 'ridge'));
  assert.deepEqual(computeScrollLayerState(-0.4, 'bg'), computeScrollLayerState(0, 'bg'));
});

test('computeCameraScrollZ flies camera forward smoothly along Z axis', () => {
  assert.equal(computeCameraScrollZ(0), 38);
  assert.equal(computeCameraScrollZ(0.5), 30);
  assert.equal(computeCameraScrollZ(1), 22);
  assert.equal(computeCameraScrollZ(1.5), 22);
});

test('computeClickWorldPoint projects normalized pointer coordinates symmetrically onto z=0 plane', () => {
  const center = computeClickWorldPoint(0, 0, 16 / 9, 60, 38);
  assert.deepEqual(center, { x: 0, y: 0 });

  const topRight = computeClickWorldPoint(1, 1, 16 / 9, 60, 38);
  const bottomLeft = computeClickWorldPoint(-1, -1, 16 / 9, 60, 38);
  assert.ok(topRight.x > 30 && topRight.y > 20);
  assert.equal(bottomLeft.x, -topRight.x);
  assert.equal(bottomLeft.y, -topRight.y);
});

test('stepSpringImpulse responds to initial click velocity and decays back toward zero', () => {
  let state = { value: 0, velocity: 18 };
  state = stepSpringImpulse(state.value, state.velocity, 0.016);
  assert.ok(state.value > 0);

  for (let i = 0; i < 120; i++) {
    state = stepSpringImpulse(state.value, state.velocity, 0.016);
  }
  assert.ok(Math.abs(state.value) < 0.05);
});

test('formatJakartaClock formats UTC timestamp into Jakarta WIB clock string', () => {
  const sample = new Date('2026-12-03T11:06:00Z');
  assert.equal(formatJakartaClock(sample), '6:06 PM WIB');
});
