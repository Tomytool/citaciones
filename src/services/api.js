import responsablesCsvUrl from "../../data/responsables.csv?url";
import tiposFiscalizacionCsvUrl from "../../data/tipos_fiscalizacion.csv?url";
import modosTransporteCsvUrl from "../../data/modos_transporte.csv?url";
import tipificacionesCsvUrl from "../../data/tipificaciones.csv?url";
import infraccionesCsvUrl from "../../data/infracciones_tipificacion.csv?url";
import regionesCsvUrl from "../../data/regiones.csv?url";
import comunasCsvUrl from "../../data/comunas.csv?url";
import fiscalizacionesCsvUrl from "../../data/fiscalizaciones_registro.csv?url";
import {
  buildGeografiaDatabase,
  buildTipificacionesDatabase,
} from "./relationalDb";

/**
 * Fábrica jerárquica de Query Keys (patrón qk-factory-pattern de TanStack Query).
 */
export const tipificacionesKeys = {
  all: ["tipificaciones"],
  catalog: () => [...tipificacionesKeys.all, "relational-catalog"],
  geografia: () => [...tipificacionesKeys.all, "relational-geografia"],
};

export const RELATIONAL_CSV_URLS = {
  responsables: responsablesCsvUrl,
  tiposFiscalizacion: tiposFiscalizacionCsvUrl,
  modosTransporte: modosTransporteCsvUrl,
  tipificaciones: tipificacionesCsvUrl,
  infracciones: infraccionesCsvUrl,
  regiones: regionesCsvUrl,
  comunas: comunasCsvUrl,
  fiscalizaciones: fiscalizacionesCsvUrl,
};

async function fetchCsvText(url, label, signal) {
  const response = await fetch(url, signal ? { signal } : undefined);
  if (!response.ok) {
    throw new Error(
      `Error al cargar tabla relacional ${label} (${response.status})`,
    );
  }
  return response.text();
}

/**
 * Carga en paralelo (Promise.all) las 6 tablas relacionales del catálogo de
 * tipificaciones y regiones desde data/ (~400 KB frente a >7.1 MB del antiguo JSON plano)
 * y construye los índices Map en memoria.
 */
export const fetchTipificacionesDatabase = async ({ signal } = {}) => {
  const [
    regionesCsv,
    responsablesCsv,
    tiposFiscalizacionCsv,
    modosTransporteCsv,
    tipificacionesCsv,
    infraccionesCsv,
  ] = await Promise.all([
    fetchCsvText(RELATIONAL_CSV_URLS.regiones, "regiones", signal),
    fetchCsvText(RELATIONAL_CSV_URLS.responsables, "responsables", signal),
    fetchCsvText(
      RELATIONAL_CSV_URLS.tiposFiscalizacion,
      "tipos_fiscalizacion",
      signal,
    ),
    fetchCsvText(
      RELATIONAL_CSV_URLS.modosTransporte,
      "modos_transporte",
      signal,
    ),
    fetchCsvText(RELATIONAL_CSV_URLS.tipificaciones, "tipificaciones", signal),
    fetchCsvText(
      RELATIONAL_CSV_URLS.infracciones,
      "infracciones_tipificacion",
      signal,
    ),
  ]);

  return buildTipificacionesDatabase({
    regionesCsv,
    responsablesCsv,
    tiposFiscalizacionCsv,
    modosTransporteCsv,
    tipificacionesCsv,
    infraccionesCsv,
  });
};

/**
 * Carga en paralelo las tablas relacionales territoriales y de registro
 * (regiones, comunas y fiscalizaciones_registro) desde data/.
 */
export const fetchGeografiaDatabase = async ({ signal } = {}) => {
  const [regionesCsv, comunasCsv, fiscalizacionesCsv] = await Promise.all([
    fetchCsvText(RELATIONAL_CSV_URLS.regiones, "regiones", signal),
    fetchCsvText(RELATIONAL_CSV_URLS.comunas, "comunas", signal),
    fetchCsvText(
      RELATIONAL_CSV_URLS.fiscalizaciones,
      "fiscalizaciones_registro",
      signal,
    ),
  ]);

  return buildGeografiaDatabase({
    regionesCsv,
    comunasCsv,
    fiscalizacionesCsv,
  });
};
