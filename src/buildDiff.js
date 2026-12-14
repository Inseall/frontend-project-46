const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

export default function buildDiff(first, second) {
  const keys = [...new Set([...Object.keys(first), ...Object.keys(second)])].sort();
  return keys.map((key) => {
    if (!Object.hasOwn(first, key)) return { key, type: 'added', value: second[key] };
    if (!Object.hasOwn(second, key)) return { key, type: 'removed', value: first[key] };
    if (isObject(first[key]) && isObject(second[key])) {
      return { key, type: 'nested', children: buildDiff(first[key], second[key]) };
    }
    if (first[key] !== second[key]) {
      return { key, type: 'changed', oldValue: first[key], newValue: second[key] };
    }
    return { key, type: 'unchanged', value: first[key] };
  });
}
