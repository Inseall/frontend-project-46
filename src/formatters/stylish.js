const isObject = (value) => value !== null && typeof value === 'object';

const stringify = (value, depth) => {
  if (!isObject(value)) return String(value);
  const entries = Object.entries(value);
  const lines = entries.map(([key, item]) => `${' '.repeat((depth + 1) * 4)}${key}: ${stringify(item, depth + 1)}`);
  return ['{', ...lines, `${' '.repeat(depth * 4)}}`].join('\n');
};

const render = (nodes, depth) => {
  const indent = ' '.repeat(depth * 4 - 2);
  const lines = nodes.flatMap((node) => {
    const line = (sign, value) => `${indent}${sign} ${node.key}: ${stringify(value, depth)}`;
    switch (node.type) {
      case 'nested': return [`${indent}  ${node.key}: ${render(node.children, depth + 1)}`];
      case 'added': return [line('+', node.value)];
      case 'removed': return [line('-', node.value)];
      case 'unchanged': return [line(' ', node.value)];
      case 'changed': return [line('-', node.oldValue), line('+', node.newValue)];
      default: throw new Error(`Unknown diff node: ${node.type}`);
    }
  });
  return ['{', ...lines, `${' '.repeat((depth - 1) * 4)}}`].join('\n');
};

export default (diff) => render(diff, 1);
