/**
 * Normaliza texto para búsquedas insensibles a mayúsculas y tildes/diacríticos.
 * @param {string | number | undefined} value
 * @returns {string}
 */
export function normalizeSearchText(value) {
  if (value === undefined || value === null) return "";
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Parser CSV compatible con RFC 4180 (maneja BOM UTF-8, comillas escapadas "",
 * comas internas y saltos de línea dentro de campos entrecomillados).
 * @param {string} csvText
 * @returns {string[][]}
 */
export function parseCsvRows(csvText) {
  if (!csvText) return [];

  const text =
    csvText.charCodeAt(0) === 0xfeff ? csvText.slice(1) : csvText;

  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const len = text.length;

  for (let i = 0; i < len; i += 1) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") {
        i += 1;
      }
      row.push(field);
      field = "";
      if (row.length > 1 || row[0] !== "") {
        rows.push(row);
      }
      row = [];
    } else {
      field += ch;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    if (row.length > 1 || row[0] !== "") {
      rows.push(row);
    }
  }

  return rows;
}

/**
 * Convierte texto CSV con cabecera en un arreglo de objetos tipados por columna.
 * @param {string} csvText
 * @returns {Record<string, string>[]}
 */
export function parseCsvObjects(csvText) {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0].map((header) => header.trim());
  const objects = [];

  for (let r = 1; r < rows.length; r += 1) {
    const values = rows[r];
    const record = {};
    for (let c = 0; c < headers.length; c += 1) {
      record[headers[c]] = values[c] ?? "";
    }
    objects.push(record);
  }

  return objects;
}
