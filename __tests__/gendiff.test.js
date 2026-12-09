import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import genDiff from '../index.js';

const fixture = (name) => path.resolve(import.meta.dirname, '..', '__fixtures__', name);

describe('genDiff', () => {
  it('compares flat JSON files and sorts the keys', () => {
    const expected = readFileSync(fixture('expected.txt'), 'utf8').trimEnd();
    expect(genDiff(fixture('file1.json'), fixture('file2.json'))).toBe(expected);
  });

  it.each([
    ['file1.yml', 'file2.yaml'],
    ['file1.json', 'file2.yaml'],
    ['file1.yml', 'file2.json'],
  ])('compares %s and %s', (first, second) => {
    const expected = readFileSync(fixture('expected.txt'), 'utf8').trimEnd();
    expect(genDiff(fixture(first), fixture(second))).toBe(expected);
  });
  it('shows all keys as unchanged for identical files', () => {
    expect(genDiff(fixture('file1.json'), fixture('file1.json'))).toBe([
      '{',
      '    follow: false',
      '    host: hexlet.io',
      '    proxy: 123.234.53.22',
      '    timeout: 50',
      '}',
    ].join('\n'));
  });

  it('reports an unsupported file format', () => {
    expect(() => genDiff(fixture('expected.txt'), fixture('file2.json')))
      .toThrow('Unsupported file format: .txt');
  });
});

