const appendNamedExport = (exportsMap, exportName, referenceName) => {
  if (!exportsMap.has(exportName)) {
    exportsMap.set(exportName, referenceName);
  }
};

export const toExecutableModule = (sourceCode) => {
  const exportsMap = new Map();
  let transformed = sourceCode;

  transformed = transformed.replace(
    /export\s+(async\s+function|function|class)\s+([A-Za-z_$][\w$]*)/g,
    (_match, declarationType, name) => {
      appendNamedExport(exportsMap, name, name);
      return `${declarationType} ${name}`;
    },
  );

  transformed = transformed.replace(
    /export\s+(const|let|var)\s+([A-Za-z_$][\w$]*)/g,
    (_match, declarationType, name) => {
      appendNamedExport(exportsMap, name, name);
      return `${declarationType} ${name}`;
    },
  );

  transformed = transformed.replace(/export\s*\{([^}]+)\};?/g, (_match, exportsList) => {
    exportsList.split(",").forEach((segment) => {
      const [referenceName, exportName] = segment.trim().split(/\s+as\s+/);

      if (referenceName) {
        appendNamedExport(exportsMap, exportName || referenceName, referenceName);
      }
    });

    return "";
  });

  if (/export\s+default\s+/.test(transformed)) {
    transformed = transformed.replace(/export\s+default\s+/g, "module.exports.default = ");
  }

  if (exportsMap.size === 0) {
    return transformed;
  }

  const exportAssignments = [...exportsMap.entries()]
    .map(([exportName, referenceName]) => `module.exports.${exportName} = ${referenceName};`)
    .join("\n");

  return `${transformed}\n${exportAssignments}`;
};
