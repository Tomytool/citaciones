import { normalizeSearchText, parseCsvRows } from "../utils/csvParser.js";

const COLLATOR_ES = new Intl.Collator("es", { sensitivity: "base" });

function pushToIndexMap(map, key, item) {
  const bucket = map.get(key);
  if (bucket) {
    bucket.push(item);
  } else {
    map.set(key, [item]);
  }
}

/**
 * Reglas jurisdiccionales por código oficial de región (data/regiones.csv)
 * para identificar modos de transporte o resoluciones SEREMITT exclusivas
 * de una región específica frente a normativa de alcance nacional.
 */
const REGIONAL_JURISDICTION_PATTERNS = [
  {
    codigo_region: "15",
    pattern:
      /\b(arica y parinacota|seremitt\s+(?:de\s+)?(?:region\s+de\s+)?arica|\bxv\s+region)\b/,
  },
  {
    codigo_region: "01",
    pattern:
      /\b(seremitt\s+(?:de\s+)?(?:region\s+de\s+)?tarapaca|region\s+de\s+tarapaca|\bi\s+region)\b/,
  },
  {
    codigo_region: "02",
    pattern:
      /\b(seremitt\s+(?:de\s+)?(?:region\s+de\s+)?antofagasta|region\s+de\s+antofagasta|\bii\s+region)\b/,
  },
  {
    codigo_region: "03",
    pattern:
      /\b(seremitt\s+(?:de\s+)?(?:region\s+de\s+)?atacama|region\s+de\s+atacama|\biii\s+region)\b/,
  },
  {
    codigo_region: "04",
    pattern:
      /\b(seremitt\s+(?:de\s+)?(?:region\s+de\s+)?coquimbo|region\s+de\s+coquimbo|\biv\s+region)\b/,
  },
  {
    codigo_region: "05",
    pattern: /\b(valparaiso|\btmv\b|\bv\s+region)\b/,
  },
  {
    codigo_region: "13",
    pattern:
      /\b(transantiago|seremitt\s+metropolitana|region\s+metropolitana)\b/,
  },
  {
    codigo_region: "06",
    pattern: /\b(o'higgins|ohiggins|\bvi\s+region)\b/,
  },
  {
    codigo_region: "07",
    pattern:
      /\b(seremitt\s+(?:de\s+)?(?:region\s+del?\s+)?maule|region\s+del?\s+maule|\bvii\s+region)\b/,
  },
  {
    codigo_region: "16",
    pattern:
      /\b(seremitt\s+(?:de\s+)?(?:region\s+de\s+)?nuble|region\s+de\s+nuble|\bxvi\s+region)\b/,
  },
  {
    codigo_region: "08",
    pattern: /\b(biobio|bio-bio|\bviii\s+region)\b/,
  },
  {
    codigo_region: "09",
    pattern: /\b(araucania|\bix\s+region)\b/,
  },
  {
    codigo_region: "14",
    pattern:
      /\b(region\s+de\s+los\s+rios|seremitt\s+(?:de\s+)?(?:region\s+de\s+)?los\s+rios|\bxiv\s+region)\b/,
  },
  {
    codigo_region: "10",
    pattern:
      /\b(region\s+de\s+los\s+lagos|seremitt\s+(?:de\s+)?(?:region\s+de\s+)?los\s+lagos|\bx\s+region)\b/,
  },
  {
    codigo_region: "11",
    pattern: /\b(aysen|\bxi\s+region)\b/,
  },
  {
    codigo_region: "12",
    pattern: /\b(magallanes|\bxii\s+region)\b/,
  },
];

/**
 * Determina si un texto normativo/servicio corresponde exclusivamente a una
 * región específica. Retorna el codigo_region (ej. "05", "13", "10") o
 * undefined cuando la norma es de alcance nacional.
 */
export function inferExclusiveRegionCodigo(normalizedText) {
  if (!normalizedText) return undefined;
  for (let i = 0; i < REGIONAL_JURISDICTION_PATTERNS.length; i += 1) {
    const rule = REGIONAL_JURISDICTION_PATTERNS[i];
    if (rule.pattern.test(normalizedText)) {
      return rule.codigo_region;
    }
  }
  return undefined;
}

function parseRegionesTable(regionesCsv = "") {
  const regiones = [];
  const regionesById = new Map();
  const regionesByCodigo = new Map();

  if (!regionesCsv) {
    return { regiones, regionesById, regionesByCodigo };
  }

  const regRows = parseCsvRows(regionesCsv);
  for (let i = 1; i < regRows.length; i += 1) {
    const [idRaw, codigoRaw, nombreRaw] = regRows[i];
    const id_region = Number(idRaw);
    const codigo_region = (codigoRaw ?? "").trim();
    const nombre_region = (nombreRaw ?? "").trim();
    if (!id_region || !nombre_region) continue;

    const region = {
      id_region,
      codigo_region,
      nombre_region,
    };
    regiones.push(region);
    regionesById.set(id_region, region);
    if (codigo_region) {
      regionesByCodigo.set(codigo_region, region);
    }
  }

  return { regiones, regionesById, regionesByCodigo };
}

/**
 * Construye la base de datos relacional normalizada en memoria a partir de las
 * tablas CSV del directorio data/ (esquema definido en data/schema.sql).
 *
 * Mantiene integridad referencial e índices Map/Set O(1) por clave primaria,
 * claves foráneas y alcance jurisdiccional por región.
 */
export function buildTipificacionesDatabase({
  regionesCsv = "",
  responsablesCsv,
  tiposFiscalizacionCsv,
  modosTransporteCsv,
  tipificacionesCsv,
  infraccionesCsv,
}) {
  const { regiones, regionesById, regionesByCodigo } =
    parseRegionesTable(regionesCsv);

  const resolveExclusiveRegionId = (normalizedText) => {
    const codigo = inferExclusiveRegionCodigo(normalizedText);
    if (!codigo) return undefined;
    return regionesByCodigo.get(codigo)?.id_region;
  };

  const responsablesById = new Map();
  const responsableIdByNombre = new Map();
  const responsables = [];

  const respRows = parseCsvRows(responsablesCsv);
  for (let i = 1; i < respRows.length; i += 1) {
    const [idRaw, nombreRaw] = respRows[i];
    const id_responsable = Number(idRaw);
    const nombre = (nombreRaw ?? "").trim();
    if (!id_responsable || !nombre) continue;

    const record = {
      id_responsable,
      nombre,
      searchText: normalizeSearchText(nombre),
    };
    responsables.push(record);
    responsablesById.set(id_responsable, record);
    responsableIdByNombre.set(nombre, id_responsable);
  }
  responsables.sort((a, b) => COLLATOR_ES.compare(a.nombre, b.nombre));

  const tiposById = new Map();
  const tipoIdByNombre = new Map();
  const tiposFiscalizacion = [];

  const tipoRows = parseCsvRows(tiposFiscalizacionCsv);
  for (let i = 1; i < tipoRows.length; i += 1) {
    const [idRaw, nombreRaw] = tipoRows[i];
    const id_tipo_fiscalizacion = Number(idRaw);
    const nombre = (nombreRaw ?? "").trim();
    if (!id_tipo_fiscalizacion || !nombre) continue;

    const record = {
      id_tipo_fiscalizacion,
      nombre,
      searchText: normalizeSearchText(nombre),
    };
    tiposFiscalizacion.push(record);
    tiposById.set(id_tipo_fiscalizacion, record);
    tipoIdByNombre.set(nombre, id_tipo_fiscalizacion);
  }
  tiposFiscalizacion.sort((a, b) => COLLATOR_ES.compare(a.nombre, b.nombre));

  const modosById = new Map();
  const modoIdByNombre = new Map();
  const modosTransporte = [];

  const modoRows = parseCsvRows(modosTransporteCsv);
  for (let i = 1; i < modoRows.length; i += 1) {
    const [idRaw, nombreRaw] = modoRows[i];
    const id_modo_transporte = Number(idRaw);
    const nombre = (nombreRaw ?? "").trim();
    if (!id_modo_transporte || !nombre) continue;

    const searchText = normalizeSearchText(nombre);
    const record = {
      id_modo_transporte,
      nombre,
      searchText,
      id_region_exclusiva: resolveExclusiveRegionId(searchText),
    };
    modosTransporte.push(record);
    modosById.set(id_modo_transporte, record);
    modoIdByNombre.set(nombre, id_modo_transporte);
  }
  modosTransporte.sort((a, b) => COLLATOR_ES.compare(a.nombre, b.nombre));

  const tipificacionesById = new Map();
  const tipificaciones = [];

  const tipRows = parseCsvRows(tipificacionesCsv);
  for (let i = 1; i < tipRows.length; i += 1) {
    const [idRaw, codigoRaw, tipificacionRaw, descripcionRaw, normaRaw] =
      tipRows[i];
    const id_tipificacion = Number(idRaw);
    if (!id_tipificacion) continue;

    const codigo = Number(codigoRaw);
    const tipificacion = (tipificacionRaw ?? "").trim();
    const descripcion = (descripcionRaw ?? "").trim();
    const descripcion_norma = (normaRaw ?? "").trim();
    const searchText = normalizeSearchText(
      `${codigo} ${tipificacion} ${descripcion} ${descripcion_norma}`,
    );

    const record = {
      id_tipificacion,
      codigo,
      tipificacion,
      descripcion,
      descripcion_norma,
      searchText,
      id_region_exclusiva: resolveExclusiveRegionId(searchText),
    };
    tipificaciones.push(record);
    tipificacionesById.set(id_tipificacion, record);
  }

  const infracciones = [];
  const infraccionesByModo = new Map();
  const infraccionesByTipo = new Map();
  const infraccionesByResponsable = new Map();

  const infRows = parseCsvRows(infraccionesCsv);
  for (let i = 1; i < infRows.length; i += 1) {
    const [idRaw, idTipRaw, idRespRaw, idModoRaw, idTipoRaw] = infRows[i];
    const id = Number(idRaw);
    const id_tipificacion = Number(idTipRaw);
    const id_responsable = Number(idRespRaw);
    const id_modo_transporte = Number(idModoRaw);
    const id_tipo_fiscalizacion = Number(idTipoRaw);

    const tip = tipificacionesById.get(id_tipificacion);
    const modo = modosById.get(id_modo_transporte);

    if (
      !tip ||
      !modo ||
      !responsablesById.has(id_responsable) ||
      !tiposById.has(id_tipo_fiscalizacion)
    ) {
      continue;
    }

    const row = {
      id,
      id_tipificacion,
      id_responsable,
      id_modo_transporte,
      id_tipo_fiscalizacion,
      id_region_exclusiva: tip.id_region_exclusiva ?? modo.id_region_exclusiva,
    };

    infracciones.push(row);
    pushToIndexMap(infraccionesByModo, id_modo_transporte, row);
    pushToIndexMap(infraccionesByTipo, id_tipo_fiscalizacion, row);
    pushToIndexMap(infraccionesByResponsable, id_responsable, row);
  }

  const filtros = {
    regiones,
    responsables: ["TODOS", ...responsables.map((r) => r.nombre)],
    servicios: ["TODOS", ...modosTransporte.map((m) => m.nombre)],
    tiposFiscalizacion: ["TODOS", ...tiposFiscalizacion.map((t) => t.nombre)],
  };

  return {
    regiones,
    regionesById,
    regionesByCodigo,
    responsables,
    responsablesById,
    responsableIdByNombre,
    tiposFiscalizacion,
    tiposById,
    tipoIdByNombre,
    modosTransporte,
    modosById,
    modoIdByNombre,
    tipificaciones,
    tipificacionesById,
    infracciones,
    infraccionesByModo,
    infraccionesByTipo,
    infraccionesByResponsable,
    filtros,
  };
}

/**
 * Devuelve la lista de servicios disponibles para una región dada:
 * incluye todos los modos nacionales más los modos exclusivos de esa región
 * (ej. Transantiago en RM o TMV en Valparaíso).
 */
export function getServiciosForRegion(db, regionCodigo = "TODAS") {
  if (!db) return ["TODOS"];
  if (!regionCodigo || regionCodigo === "TODAS") {
    return db.filtros.servicios;
  }

  const region = db.regionesByCodigo.get(regionCodigo);
  if (!region) {
    return db.filtros.servicios;
  }

  const disponibles = ["TODOS"];
  for (let i = 0; i < db.modosTransporte.length; i += 1) {
    const modo = db.modosTransporte[i];
    if (
      modo.id_region_exclusiva === undefined ||
      modo.id_region_exclusiva === region.id_region
    ) {
      disponibles.push(modo.nombre);
    }
  }
  return disponibles;
}

/**
 * Ejecuta el JOIN relacional O(1) de una fila de infracciones_tipificacion
 * hacia sus tablas maestras para proyectar el DTO consumido por la interfaz.
 */
export function joinInfraccionRow(db, row) {
  const tip = db.tipificacionesById.get(row.id_tipificacion);
  const resp = db.responsablesById.get(row.id_responsable);
  const modo = db.modosById.get(row.id_modo_transporte);
  const tipo = db.tiposById.get(row.id_tipo_fiscalizacion);
  const regionExclusiva =
    row.id_region_exclusiva !== undefined
      ? db.regionesById.get(row.id_region_exclusiva)?.nombre_region
      : undefined;

  return {
    id: row.id,
    CODIGO: tip.codigo,
    RESPONSABLE: resp.nombre,
    SERVICIO: modo.nombre,
    TIPOFISCALIZACION: tipo.nombre,
    TIPIFICACION: tip.tipificacion,
    DESCRIPCION: tip.descripcion,
    DESCRIPCIONNORMA: tip.descripcion_norma,
    ...(regionExclusiva ? { REGION_EXCLUSIVA: regionExclusiva } : {}),
  };
}

/**
 * Selecciona el índice secundario más selectivo (como un query planner SQL)
 * para evitar escanear las 14.535 filas cuando hay filtros estructurados activos.
 */
function pickCandidateRows(db, targetModoId, targetTipoId, targetRespId) {
  const candidates = [];

  if (targetModoId !== undefined) {
    candidates.push(db.infraccionesByModo.get(targetModoId) ?? []);
  }
  if (targetTipoId !== undefined) {
    candidates.push(db.infraccionesByTipo.get(targetTipoId) ?? []);
  }
  if (targetRespId !== undefined) {
    candidates.push(db.infraccionesByResponsable.get(targetRespId) ?? []);
  }

  if (candidates.length === 0) {
    return db.infracciones;
  }

  candidates.sort((a, b) => a.length - b.length);
  return candidates[0];
}

/**
 * Consulta relacional indexada con soporte de:
 * - Filtro por Región (muestra normativa Nacional + exclusiva de la Región elegida)
 * - Filtros estructurados por clave foránea (Responsable, Servicio, Tipo)
 * - Búsqueda global insensible a tildes sobre tablas maestras
 * - JOIN diferido únicamente para la página solicitada
 */
export function queryTipificaciones(
  db,
  {
    region = "TODAS",
    responsable = "TODOS",
    servicio = "TODOS",
    tipofiscalizacion = "TODOS",
    query = "",
    pageIndex = 0,
    pageSize = 12,
  } = {},
) {
  if (!db) {
    return {
      rows: [],
      totalResultados: 0,
      pageCount: 1,
    };
  }

  let targetRegionId;
  if (region && region !== "TODAS") {
    const regionRecord = db.regionesByCodigo.get(region);
    if (!regionRecord) {
      return { rows: [], totalResultados: 0, pageCount: 1 };
    }
    targetRegionId = regionRecord.id_region;
  }

  let targetRespId;
  if (responsable !== "TODOS") {
    targetRespId = db.responsableIdByNombre.get(responsable);
    if (targetRespId === undefined) {
      return { rows: [], totalResultados: 0, pageCount: 1 };
    }
  }

  let targetModoId;
  if (servicio !== "TODOS") {
    targetModoId = db.modoIdByNombre.get(servicio);
    if (targetModoId === undefined) {
      return { rows: [], totalResultados: 0, pageCount: 1 };
    }
  }

  let targetTipoId;
  if (tipofiscalizacion !== "TODOS") {
    targetTipoId = db.tipoIdByNombre.get(tipofiscalizacion);
    if (targetTipoId === undefined) {
      return { rows: [], totalResultados: 0, pageCount: 1 };
    }
  }

  const normalizedQuery = normalizeSearchText(query);
  let matchingTipIds;
  let matchingModoIds;
  let matchingTipoIds;
  let matchingRespIds;

  if (normalizedQuery) {
    matchingTipIds = new Set();
    for (const tip of db.tipificaciones) {
      if (tip.searchText.includes(normalizedQuery)) {
        matchingTipIds.add(tip.id_tipificacion);
      }
    }

    matchingModoIds = new Set();
    for (const modo of db.modosTransporte) {
      if (modo.searchText.includes(normalizedQuery)) {
        matchingModoIds.add(modo.id_modo_transporte);
      }
    }

    matchingTipoIds = new Set();
    for (const tipo of db.tiposFiscalizacion) {
      if (tipo.searchText.includes(normalizedQuery)) {
        matchingTipoIds.add(tipo.id_tipo_fiscalizacion);
      }
    }

    matchingRespIds = new Set();
    for (const resp of db.responsables) {
      if (resp.searchText.includes(normalizedQuery)) {
        matchingRespIds.add(resp.id_responsable);
      }
    }

    if (
      matchingTipIds.size === 0 &&
      matchingModoIds.size === 0 &&
      matchingTipoIds.size === 0 &&
      matchingRespIds.size === 0
    ) {
      return { rows: [], totalResultados: 0, pageCount: 1 };
    }
  }

  const candidates = pickCandidateRows(
    db,
    targetModoId,
    targetTipoId,
    targetRespId,
  );

  const hasNoFilters =
    targetRegionId === undefined &&
    targetRespId === undefined &&
    targetModoId === undefined &&
    targetTipoId === undefined &&
    !normalizedQuery;

  let matchedRows;
  if (hasNoFilters) {
    matchedRows = candidates;
  } else {
    matchedRows = [];
    for (let i = 0; i < candidates.length; i += 1) {
      const row = candidates[i];

      if (
        targetRegionId !== undefined &&
        row.id_region_exclusiva !== undefined &&
        row.id_region_exclusiva !== targetRegionId
      ) {
        continue;
      }
      if (targetRespId !== undefined && row.id_responsable !== targetRespId) {
        continue;
      }
      if (
        targetModoId !== undefined &&
        row.id_modo_transporte !== targetModoId
      ) {
        continue;
      }
      if (
        targetTipoId !== undefined &&
        row.id_tipo_fiscalizacion !== targetTipoId
      ) {
        continue;
      }

      if (
        normalizedQuery &&
        !matchingTipIds.has(row.id_tipificacion) &&
        !matchingModoIds.has(row.id_modo_transporte) &&
        !matchingTipoIds.has(row.id_tipo_fiscalizacion) &&
        !matchingRespIds.has(row.id_responsable)
      ) {
        continue;
      }

      matchedRows.push(row);
    }
  }

  const totalResultados = matchedRows.length;
  const safePageSize = Math.max(1, pageSize);
  const pageCount = Math.max(1, Math.ceil(totalResultados / safePageSize));
  const safePageIndex = Math.min(Math.max(0, pageIndex), pageCount - 1);
  const start = safePageIndex * safePageSize;
  const slice = matchedRows.slice(start, start + safePageSize);

  const rows = slice.map((row) => joinInfraccionRow(db, row));

  return {
    rows,
    totalResultados,
    pageCount,
  };
}

/**
 * Construye las tablas relacionales territoriales y transaccionales
 * (regiones, comunas y fiscalizaciones_registro) listas en la capa de datos.
 */
export function buildGeografiaDatabase({
  regionesCsv,
  comunasCsv,
  fiscalizacionesCsv = "",
}) {
  const { regiones, regionesById, regionesByCodigo } =
    parseRegionesTable(regionesCsv);

  const comunas = [];
  const comunasById = new Map();
  const comunasByRegionId = new Map();

  const comRows = parseCsvRows(comunasCsv);
  for (let i = 1; i < comRows.length; i += 1) {
    const [idRaw, idRegionRaw, codigoRaw, nombreRaw] = comRows[i];
    const id_comuna = Number(idRaw);
    const id_region = Number(idRegionRaw);
    if (!id_comuna || !regionesById.has(id_region)) continue;

    const comuna = {
      id_comuna,
      id_region,
      codigo_comuna: (codigoRaw ?? "").trim(),
      nombre_comuna: (nombreRaw ?? "").trim(),
    };
    comunas.push(comuna);
    comunasById.set(id_comuna, comuna);
    pushToIndexMap(comunasByRegionId, id_region, comuna);
  }

  for (const listaComunas of comunasByRegionId.values()) {
    listaComunas.sort((a, b) =>
      COLLATOR_ES.compare(a.nombre_comuna, b.nombre_comuna),
    );
  }

  const fiscalizaciones = [];
  if (fiscalizacionesCsv) {
    const fiscRows = parseCsvRows(fiscalizacionesCsv);
    for (let i = 1; i < fiscRows.length; i += 1) {
      const [idRaw, fecha, idInfRaw, idComRaw, patente, observaciones] =
        fiscRows[i];
      const id_fiscalizacion = Number(idRaw);
      if (!id_fiscalizacion) continue;

      fiscalizaciones.push({
        id_fiscalizacion,
        fecha: (fecha ?? "").trim(),
        id_infraccion: Number(idInfRaw),
        id_comuna: Number(idComRaw),
        patente: (patente ?? "").trim(),
        observaciones: (observaciones ?? "").trim(),
      });
    }
  }

  return {
    regiones,
    regionesById,
    regionesByCodigo,
    comunas,
    comunasById,
    comunasByRegionId,
    fiscalizaciones,
  };
}

/**
 * Obtiene las comunas asociadas a una región por clave foránea id_region en O(1).
 */
export function getComunasByRegion(geografiaDb, idRegion) {
  if (!geografiaDb || idRegion === undefined) return [];
  return geografiaDb.comunasByRegionId.get(Number(idRegion)) ?? [];
}
