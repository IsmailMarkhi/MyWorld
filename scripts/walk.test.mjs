import { test } from "node:test";
import assert from "node:assert/strict";
import { place, roomAt, rise, move, rooms, height, stairs } from "../src/walk/layout.js";

function walkTo(p, x, z) {
  move(p, x - p.x, z - p.z);
  assert.ok(
    Math.abs(p.x - x) < 0.001 && Math.abs(p.z - z) < 0.001,
    `Blocked before (${x}, ${z}) at (${p.x}, ${p.z})`,
  );
}

test("each room shortcut places the visitor on a walkable floor", () => {
  rooms.forEach(({ x, z, level }, i) => {
    const p = place(i);
    assert.equal(roomAt(p), i);
    assert.equal(height(p), level * rise);
    walkTo(p, x + 0.05, z + 0.05);
  });
});
test("walk from the entrance through all five rooms and return downstairs", () => {
  const p = place();
  for (let level = 0; level < 2; level++) {
    walkTo(p, 0, 0.75);
    walkTo(p, -5.3, 0.75);
    assert.equal(roomAt(p), level ? 0 : 2);
    walkTo(p, 5.3, 0.75);
    assert.equal(roomAt(p), level ? 1 : 3);
    walkTo(p, -2, 0.75);
    walkTo(p, -2, (stairs.bottom + stairs.top) / 2);
    assert.equal(roomAt(p), -1);
    assert.ok(Math.abs(height(p) - (level + 0.5) * rise) < 0.001);
    walkTo(p, -2, -7);
    assert.equal(p.level, level + 1);
    walkTo(p, 0, -7);
  }
  walkTo(p, 4.6, -7);
  walkTo(p, 4.6, 3.05);
  assert.equal(roomAt(p), 4);
  walkTo(p, 4.6, -7);
  for (let level = 2; level > 0; level--) {
    walkTo(p, -2, -7);
    walkTo(p, -2, 0);
    assert.equal(p.level, level - 1);
    walkTo(p, 0, 0);
    if (level === 2) walkTo(p, 0, -7);
  }
  walkTo(p, 0, 4.32);
  assert.equal(roomAt(p), 5);
});
test("walls, stairs and roof edges stop visitors even on a long frame", () => {
  const p = place();
  move(p, 18, 0);
  assert.ok(p.x < 3.5);
  walkTo(p, 0, 4.32);
  walkTo(p, 0, -3);
  move(p, -7, 0);
  assert.ok(p.x > stairs.east);
  assert.equal(p.flight, null);
  const roof = place(4);
  walkTo(roof, 4.6, 0);
  walkTo(roof, -2, 0);
  move(roof, 0, -8);
  assert.ok(roof.z > stairs.bottom);
  walkTo(roof, -6, 0);
  walkTo(roof, -6, -4);
  move(roof, 0, -25);
  assert.ok(roof.z > -8);
  assert.equal(roof.level, 2);
});
