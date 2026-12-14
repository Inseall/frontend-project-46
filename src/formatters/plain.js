const formatValue = (value) => {
  if (value !== null && typeof value === 'object') return '[complex value]';
  if (typeof value === 'string') return `'${value}'`;
  return String(value);
};

const collectChanges = (nodes, prefix) => nodes.flatMap((node) => {
  const path = `${prefix}${node.key}`;
  const property = `Property '${path}'`;

  switch (node.type) {
    case 'nested': return collectChanges(node.children, `${path}.`);
    case 'unchanged': return [];
    case 'added': return [`${property} was added with value: ${formatValue(node.value)}`];
    case 'removed': return [`${property} was removed`];
    case 'changed':
      return [`${property} was updated. From ${formatValue(node.oldValue)} to ${formatValue(node.newValue)}`];
    default: throw new Error(`Unknown diff node: ${node.type}`);
  }
});

export default function plain(diff) {
  return collectChanges(diff, '').join('\n');
}
