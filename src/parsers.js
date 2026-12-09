import { load } from 'js-yaml';

export default function parse(content, format) {
  if (format === '.json') return JSON.parse(content);
  if (format === '.yaml' || format === '.yml') return load(content);
  throw new Error(`Unsupported file format: ${format || '(none)'}`);
}

