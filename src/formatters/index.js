import json from './json.js';
import plain from './plain.js';
import stylish from './stylish.js';

export default function format(diff, formatName) {
  if (formatName === 'stylish') return stylish(diff);
  if (formatName === 'plain') return plain(diff);
  if (formatName === 'json') return json(diff);
  throw new Error(`Unsupported output format: ${formatName}`);
}
