export const keys: string[] = [
  // Current keywords (ES5+)
  'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
  'debugger', 'default', 'delete', 'do', 'else', 'export', 'extends',
  'finally', 'for', 'function', 'if', 'import', 'in', 'instanceof',
  'let', 'new', 'return', 'super', 'switch', 'this', 'throw',
  'try', 'typeof', 'var', 'void', 'while', 'with', 'yield',

  // Literals
  'null', 'true', 'false',

  // Future reserved (strict mode)
  'implements', 'interface', 'package', 'private', 'protected',
  'public', 'static',

  // Special identifiers (strict mode)
  'arguments', 'eval',

  // Contextual
  'async', 'enum',

  // Global objects to avoid
  'Array', 'Boolean', 'Date', 'Error', 'Function', 'Infinity',
  'JSON', 'Math', 'NaN', 'Number', 'Object', 'RegExp', 'String',
  'Symbol', 'undefined',

  // Common globals
  'console', 'window', 'document', 'process', 'require', 'module',
  'exports', 'Promise', 'Set', 'Map', 'WeakMap', 'WeakSet',
  'Proxy', 'Reflect', 'BigInt'
];