import assert from 'node:assert/strict'
import { test } from 'node:test'
import { galleryDistance, galleryIndex, nearestGalleryPosition, pointerVelocity } from '../lib/team-gallery'

test('a faixa mantém posições válidas ao percorrer a equipa nos dois sentidos', () => {
  assert.equal(galleryDistance(8, 8, 16), 0)
  assert.equal(galleryDistance(7, 8, 16), -1)
  assert.equal(galleryDistance(9, 8, 16), 1)
  for (const position of [-10000.3, -32, -0.5, 0, 8, 40000.8]) {
    for (let index = 0; index < 16; index++) {
      const distance = galleryDistance(index, position, 16)
      assert.ok(distance >= -8 && distance < 8)
      assert.ok(Math.abs(distance - galleryDistance(index, position + 16, 16)) < 0.000001)
    }
  }
})

test('o nome seleccionado acompanha o centro mesmo ao passar o início e o fim', () => {
  assert.equal(galleryIndex(8, 16), 8)
  assert.equal(galleryIndex(-1, 16), 15)
  assert.equal(galleryIndex(16, 16), 0)
  assert.equal(galleryIndex(16.6, 16), 1)
})

test('voltar ao centro após várias voltas usa o destino equivalente mais próximo', () => {
  assert.equal(nearestGalleryPosition(72, 8, 16), 72)
  assert.equal(nearestGalleryPosition(71.4, 8, 16), 72)
  assert.equal(nearestGalleryPosition(-72, 8, 16), -72)
  for (const position of [-1000.3, -72, 7, 35.8, 40000.8]) {
    for (let target = 0; target < 16; target++) {
      const next = nearestGalleryPosition(position, target, 16)
      assert.ok(Math.abs(next - position) <= 8)
      assert.ok(Math.abs(galleryDistance(target, next, 16)) < 0.000001)
    }
  }
})

test('o rato pára no centro e desloca a equipa em sentidos opostos nas laterais', () => {
  assert.equal(pointerVelocity(0), 0)
  assert.equal(pointerVelocity(0.12), 0)
  assert.equal(pointerVelocity(-0.12), 0)
  assert.ok(pointerVelocity(0.9) > 0)
  assert.equal(pointerVelocity(-0.9), -pointerVelocity(0.9))
  assert.equal(pointerVelocity(10), pointerVelocity(1))
  assert.equal(pointerVelocity(-10), pointerVelocity(-1))
})
