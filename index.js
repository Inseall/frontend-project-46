import readData from './src/readData.js';
import buildDiff from './src/buildDiff.js';
import format from './src/formatters/index.js';

export default function genDiff(filepath1, filepath2, formatName = 'stylish') {
  const first = readData(filepath1);
  const second = readData(filepath2);
  return format(buildDiff(first, second), formatName);
}
