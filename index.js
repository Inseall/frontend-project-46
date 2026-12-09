import readData from './src/readData.js';

export default function genDiff(filepath1, filepath2) {
  const first = readData(filepath1);
  const second = readData(filepath2);
  const keys = [...new Set([...Object.keys(first), ...Object.keys(second)])].sort();
  const lines = keys.flatMap((key) => {
    const inFirst = Object.hasOwn(first, key);
    const inSecond = Object.hasOwn(second, key);

    if (!inFirst) return [`  + ${key}: ${second[key]}`];
    if (!inSecond) return [`  - ${key}: ${first[key]}`];
    if (first[key] !== second[key]) {
      return [`  - ${key}: ${first[key]}`, `  + ${key}: ${second[key]}`];
    }
    return [`    ${key}: ${first[key]}`];
  });

  return ['{', ...lines, '}'].join('\n');
}
