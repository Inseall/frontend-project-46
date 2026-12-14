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
  it.each([
    ['nested1.json', 'nested2.json'],
    ['nested1.yml', 'nested2.yml'],
    ['nested1.json', 'nested2.yml'],
  ])('compares nested files %s and %s in stylish format', (first, second) => {
    const expected = readFileSync(fixture('nested-expected.txt'), 'utf8').trimEnd();
    expect(genDiff(fixture(first), fixture(second))).toBe(expected);
    expect(genDiff(fixture(first), fixture(second), 'stylish')).toBe(expected);
  });

  it('rejects unknown output formats', () => {
    expect(() => genDiff(fixture('file1.json'), fixture('file2.json'), 'unknown'))
      .toThrow('Unsupported output format: unknown');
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

describe('plain', () => {
  it.each(['json', 'yml'])('describes nested changes in %s files', (ext) => {
    const expected = readFileSync(fixture('plain.txt'), 'utf8').trimEnd().replaceAll('\r\n', '\n');
    expect(genDiff(fixture('nested1.' + ext), fixture('nested2.' + ext), 'plain')).toBe(expected);
  });

  it('omits unchanged properties', () => {
    const file = fixture('nested1.json');
    expect(genDiff(file, file, 'plain')).toBe('');
  });

  it('prints numbers without quotes', () => {
    expect(genDiff(fixture('file1.json'), fixture('file2.yaml'), 'plain'))
      .toContain("Property 'timeout' was updated. From 50 to 20");
  });
});

describe('json', () => {
  it.each(['json', 'yml'])('returns a structured diff for %s files', (ext) => {
    const result = genDiff(fixture(`nested1.${ext}`), fixture(`nested2.${ext}`), 'json');
    const diff = JSON.parse(result);
    expect(typeof result).toBe('string');
    expect(diff).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'group2', type: 'removed', value: { abc: 12345, deep: { id: 45 } } }),
      expect.objectContaining({ key: 'group3', type: 'added', value: { deep: { id: { number: 45 } }, fee: 100500 } }),
      expect.objectContaining({ key: 'common', type: 'nested', children: expect.arrayContaining([
        expect.objectContaining({ key: 'setting1', type: 'unchanged', value: 'Value 1' }),
        expect.objectContaining({ key: 'setting3', type: 'changed', oldValue: true, newValue: null }),
      ]) }),
    ]));
  });

  it('produces the same structured result for JSON and YAML inputs', () => {
    const json = genDiff(fixture('nested1.json'), fixture('nested2.json'), 'json');
    const yaml = genDiff(fixture('nested1.yml'), fixture('nested2.yml'), 'json');
    expect(JSON.parse(json)).toEqual(JSON.parse(yaml));
  });
});
