import { readFileSync } from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';

export default function readData(filepath) {
  const absolutePath = path.resolve(process.cwd(), filepath);
  const extension = path.extname(absolutePath).toLowerCase();
  const content = readFileSync(absolutePath, 'utf8');
  return parse(content, extension);
}
