import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { describe, expect, it } from "vitest";
import {
  normalizeSearchText,
  parseCsvObjects,
  parseCsvRows,
} from "../../utils/csvParser";
import {
  buildGeografiaDatabase,
  buildTipificacionesDatabase,
  getComunasByRegion,
  getServiciosForRegion,
  queryTipificaciones,
} from "../relationalDb";

const DATA_DIR = path.resolve(process.cwd(), "data");

function readDataCsv(fileName) {
  return fs.readFileSync(path.join(DATA_DIR, fileName), "utf8");
}

describe("csvParser", () => {
  it("elimina BOM UTF-8 y parsea campos con comas, saltos de línea y comillas escapadas", () => {
    const csv =
      '\uFEFFid,glosa,norma\r\n1,"CONDUCE CON ""TARJETA""\nNO VISIBLE","ART. 2, 15 Y 25"\r\n';
    const rows = parseCsvRows(csv);

    expect(rows).toEqual([
      ["id", "glosa", "norma"],
      ["1", 'CONDUCE CON "TARJETA"\nNO VISIBLE', "ART. 2, 15 Y 25"],
    ]);

    const objects = parseCsvObjects(csv);
    expect(objects).toEqual([
      {
        id: "1",
        glosa: 'CONDUCE CON "TARJETA"\nNO VISIBLE',
        norma: "ART. 2, 15 Y 25",
      },
    ]);
  });

  it("normaliza tildes y mayúsculas para búsquedas rápidas", () => {
    expect(normalizeSearchText("EVASIÓN Vehículo Tránsito")).toBe(
      "evasion vehiculo transito",
    );
  });
});

describe("Motor relacional con datos reales del directorio data/", () => {
  const db = buildTipificacionesDatabase({
    regionesCsv: readDataCsv("regiones.csv"),
    responsablesCsv: readDataCsv("responsables.csv"),
    tiposFiscalizacionCsv: readDataCsv("tipos_fiscalizacion.csv"),
    modosTransporteCsv: readDataCsv("modos_transporte.csv"),
    tipificacionesCsv: readDataCsv("tipificaciones.csv"),
    infraccionesCsv: readDataCsv("infracciones_tipificacion.csv"),
  });

  const geoDb = buildGeografiaDatabase({
    regionesCsv: readDataCsv("regiones.csv"),
    comunasCsv: readDataCsv("comunas.csv"),
    fiscalizacionesCsv: readDataCsv("fiscalizaciones_registro.csv"),
  });

  it("coincide exactamente en conteos e integridad referencial con data/tipificaciones_2023.db", () => {
    const sqlite = new DatabaseSync(
      path.join(DATA_DIR, "tipificaciones_2023.db"),
    );

    const countTable = (table) =>
      Number(
        sqlite.prepare(`SELECT COUNT(*) AS total FROM ${table}`).get().total,
      );

    expect(db.regiones).toHaveLength(countTable("regiones"));
    expect(db.responsables).toHaveLength(countTable("responsables"));
    expect(db.tiposFiscalizacion).toHaveLength(
      countTable("tipos_fiscalizacion"),
    );
    expect(db.modosTransporte).toHaveLength(countTable("modos_transporte"));
    expect(db.tipificaciones).toHaveLength(countTable("tipificaciones"));
    expect(db.infracciones).toHaveLength(
      countTable("infracciones_tipificacion"),
    );
    expect(geoDb.regiones).toHaveLength(countTable("regiones"));
    expect(geoDb.comunas).toHaveLength(countTable("comunas"));

    const sqlJoinedFirst = sqlite
      .prepare(
        `SELECT i.id, t.codigo AS CODIGO, r.nombre AS RESPONSABLE,
                m.nombre AS SERVICIO, tf.nombre AS TIPOFISCALIZACION,
                t.tipificacion AS TIPIFICACION, t.descripcion AS DESCRIPCION,
                t.descripcion_norma AS DESCRIPCIONNORMA
         FROM infracciones_tipificacion i
         JOIN tipificaciones t ON i.id_tipificacion = t.id_tipificacion
         JOIN responsables r ON i.id_responsable = r.id_responsable
         JOIN modos_transporte m ON i.id_modo_transporte = m.id_modo_transporte
         JOIN tipos_fiscalizacion tf ON i.id_tipo_fiscalizacion = tf.id_tipo_fiscalizacion
         ORDER BY i.id ASC
         LIMIT 5`,
      )
      .all();

    const { rows, totalResultados } = queryTipificaciones(db, {
      pageIndex: 0,
      pageSize: 5,
    });

    expect(totalResultados).toBe(14535);
    expect(rows).toEqual(sqlJoinedFirst.map((row) => ({ ...row })));
    sqlite.close();
  });

  it("expone dinámicamente todos los responsables relacionales incluyendo PASAJERO", () => {
    expect(db.filtros.responsables).toEqual([
      "TODOS",
      "CONDUCTOR",
      "PASAJERO",
      "PROPIETARIO",
    ]);

    const resPasajero = queryTipificaciones(db, {
      responsable: "PASAJERO",
      pageSize: 12,
    });
    expect(resPasajero.totalResultados).toBe(130);
    expect(
      resPasajero.rows.every((row) => row.RESPONSABLE === "PASAJERO"),
    ).toBe(true);
  });

  it("filtra por Región mostrando normativa nacional + exclusiva de la región elegida", () => {
    // Biobío ("08"): solo normativa nacional (sin reglas exclusivas de RM, Valparaíso ni Los Lagos)
    const resBiobio = queryTipificaciones(db, {
      region: "08",
      pageSize: 20000,
    });
    expect(resBiobio.totalResultados).toBe(13362);
    expect(
      resBiobio.rows.every((row) => row.REGION_EXCLUSIVA === undefined),
    ).toBe(true);

    // Valparaíso ("05"): 13.362 nacionales + 820 exclusivas (TMV / SEREMITT V Región)
    const resValpo = queryTipificaciones(db, {
      region: "05",
      pageSize: 20000,
    });
    expect(resValpo.totalResultados).toBe(14182);
    expect(
      resValpo.rows.some((row) => row.REGION_EXCLUSIVA === "Valparaíso"),
    ).toBe(true);
    expect(
      resValpo.rows.some(
        (row) => row.REGION_EXCLUSIVA === "Metropolitana de Santiago",
      ),
    ).toBe(false);
    expect(
      resValpo.rows.some((row) => row.REGION_EXCLUSIVA === "Los Lagos"),
    ).toBe(false);

    // Metropolitana ("13"): nacional + RM (Transantiago / SEREMITT Metropolitana), sin Valparaíso
    const resRm = queryTipificaciones(db, {
      region: "13",
      pageSize: 20000,
    });
    expect(resRm.totalResultados).toBeGreaterThan(resBiobio.totalResultados);
    expect(
      resRm.rows.some(
        (row) => row.REGION_EXCLUSIVA === "Metropolitana de Santiago",
      ),
    ).toBe(true);
    expect(
      resRm.rows.some((row) => row.REGION_EXCLUSIVA === "Valparaíso"),
    ).toBe(false);

    // Servicios filtrados dinámicamente por región
    const serviciosValpo = getServiciosForRegion(db, "05");
    expect(serviciosValpo).toContain("BUS URBANO LICITADO TMV");
    expect(serviciosValpo).not.toContain("BUS URBANO LICITADO TRANSANTIAGO");

    const serviciosRm = getServiciosForRegion(db, "13");
    expect(serviciosRm).toContain("BUS URBANO LICITADO TRANSANTIAGO");
    expect(serviciosRm).not.toContain("BUS URBANO LICITADO TMV");
  });

  it("filtra combinando claves foráneas y búsqueda global sin tildes", () => {
    const res = queryTipificaciones(db, {
      responsable: "CONDUCTOR",
      servicio: "TRANSPORTE ESCOLAR",
      tipofiscalizacion: "DOCUMENTACION",
      query: "identificatoria",
    });

    expect(res.totalResultados).toBeGreaterThan(0);
    for (const row of res.rows) {
      expect(row.RESPONSABLE).toBe("CONDUCTOR");
      expect(row.SERVICIO).toBe("TRANSPORTE ESCOLAR");
      expect(row.TIPOFISCALIZACION).toBe("DOCUMENTACION");
    }

    const resSinTilde = queryTipificaciones(db, {
      query: "evasion",
    });
    expect(resSinTilde.totalResultados).toBeGreaterThanOrEqual(84);
  });

  it("indexa comunas por región en O(1) para futuras operaciones territoriales", () => {
    const comunasArica = getComunasByRegion(geoDb, 1);
    expect(comunasArica.map((c) => c.nombre_comuna)).toEqual([
      "Arica",
      "Camarones",
      "General Lagos",
      "Putre",
    ]);
  });
});
