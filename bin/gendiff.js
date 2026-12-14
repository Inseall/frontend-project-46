#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { readFileSync } from 'node:fs';
import genDiff from '../index.js';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    help: { type: 'boolean', short: 'h' },
    version: { type: 'boolean', short: 'V' },
    format: { type: 'string', short: 'f', default: 'stylish' },
  },
});

if (values.help) {
  console.log(`Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format
  -h, --help           display help for command`);
} else if (values.version) {
  const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  console.log(version);
} else if (positionals.length !== 2) {
  console.error('Please provide two file paths.');
  process.exitCode = 1;
} else {
  console.log(genDiff(positionals[0], positionals[1], values.format));
}


