import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'

const source = readFileSync(new URL('../src/IconButton.tsx', import.meta.url), 'utf8')
const base = source.match(/const baseClass = ([\s\S]*?)\n\nconst IconButton:/)?.[1]

test('icon button defaults preserve inherited foreground, including when disabled', () => {
    assert.ok(base, 'base class exists')
    assert.doesNotMatch(base, /text-\[rgba\(0,0,0/)
    assert.doesNotMatch(base, /fill-\[rgba\(0,0,0/)
    assert.match(base, /\[&_svg\]:fill-current/)
    assert.match(base, /disabled:opacity-50/)
})
