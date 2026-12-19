type Extension = `.${string}`;

function createExtensionMinimatch(extensions: ReadonlyArray<Extension>): string {
  return `{${extensions.map((it) => it.slice(1)).join(',')}}`;
}

// ================================================

interface Options {
  mode: 'main' | 'full';
}

function getJSExtensions(options: Options): Array<Extension> {
  const { mode } = options;

  const list: Array<`.${string}`> = ['.js'];
  if (mode === 'full') {
    list.push('.cjs', '.mjs');
  }

  return list;
}

function getJSXExtensions(): Array<Extension> {
  const list: Array<`.${string}`> = ['.tsx'];
  return list;
}

// ================================================

function getTSExtensions(options: Options): Array<Extension> {
  const { mode } = options;

  const list: Array<`.${string}`> = ['.ts'];
  if (mode === 'full') {
    list.push('.cts', '.mts');
  }

  return list;
}

function getTSXExtensions(): Array<Extension> {
  const list: Array<`.${string}`> = ['.tsx'];
  return list;
}

// ================================================

const ALL_EXTENSIONS = [
  ...getJSExtensions({ mode: 'full' }),
  ...getTSExtensions({ mode: 'full' }),
  ...getJSXExtensions(),
  ...getTSXExtensions(),
];

// ================================================

const ALL_EXTENSIONS_MINIMATCH = `**/*.${createExtensionMinimatch(ALL_EXTENSIONS)}`;

// ================================================

const ALL_TS_EXTENSIONS_MINIMATCH = `**/*.${createExtensionMinimatch([
  ...getTSExtensions({ mode: 'full' }),
  ...getTSXExtensions(),
])}`;

// ================================================

export {
  createExtensionMinimatch,
  getJSExtensions,
  getJSXExtensions,
  getTSExtensions,
  getTSXExtensions,
  ALL_EXTENSIONS,
  ALL_EXTENSIONS_MINIMATCH,
  ALL_TS_EXTENSIONS_MINIMATCH,
};
