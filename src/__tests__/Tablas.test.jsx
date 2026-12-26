import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Tablas } from "../Tablas";
import { RELATIONAL_CSV_URLS } from "../services/api";
import { renderWithProviders } from "../test/testUtils";

const FIXTURE_CSVS = {
  [RELATIONAL_CSV_URLS.regiones]: [
    "id_region,codigo_region,nombre_region",
    "6,05,Valparaíso",
    "7,13,Metropolitana de Santiago",
    "11,08,Biobío",
  ].join("\n"),
  [RELATIONAL_CSV_URLS.responsables]: [
    "id_responsable,nombre",
    "1,CONDUCTOR",
    "2,PASAJERO",
    "3,PROPIETARIO",
  ].join("\n"),
  [RELATIONAL_CSV_URLS.tiposFiscalizacion]: [
    "id_tipo_fiscalizacion,nombre",
    "4,DOCUMENTACION",
    "7,EVASIÓN",
  ].join("\n"),
  [RELATIONAL_CSV_URLS.modosTransporte]: [
    "id_modo_transporte,nombre",
    "10,AUTOMÓVIL URBANO TAXI BÁSICO",
    "30,BUS URBANO LICITADO TMV",
    "31,BUS URBANO LICITADO TRANSANTIAGO",
    "52,TRANSPORTE ESCOLAR",
  ].join("\n"),
  [RELATIONAL_CSV_URLS.tipificaciones]: [
    "id_tipificacion,codigo,tipificacion,descripcion,descripcion_norma",
    '1,1001,CONDUCE SERVICIO DE TRANSPORTE ESCOLAR SIN PORTAR TARJETA,NO PORTA TARJETA IDENTIFICATORIA,"ART. 201 Nº 18 LEY 18.290"',
    '2,1088,CONDUCE TAXI CON CREDENCIAL NO REGLAMENTARIA,CREDENCIAL NO REGLAMENTARIA,"ART. 201 N°18 LEY 18.290 RES. N° 542/2008 SEREMITT V REGIÓN"',
    '3,7001,NO PAGA TARIFA EN TRANSPORTE PÚBLICO URBANO,EVASIÓN DE PASAJE,"ART. 201 Nº 20 LEY 18.290"',
  ].join("\n"),
  [RELATIONAL_CSV_URLS.infracciones]: [
    "id,id_tipificacion,id_responsable,id_modo_transporte,id_tipo_fiscalizacion",
    "10,1,1,52,4",
    "11,2,1,10,4",
    "12,3,2,31,7",
  ].join("\n"),
};

describe("Tablas - integración UI con base de datos relacional y Región", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    globalThis.fetch = vi.fn(async (input) => {
      const url = typeof input === "string" ? input : input.url;
      const body = FIXTURE_CSVS[url];
      if (body === undefined) {
        return {
          ok: false,
          status: 404,
          text: async () => "Not Found",
        };
      }
      return {
        ok: true,
        status: 200,
        text: async () => body,
      };
    });
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it("carga las tablas relacionales en paralelo, puebla Región y Responsable dinámicamente", async () => {
    renderWithProviders(<Tablas />);

    expect(
      await screen.findByText(
        "CONDUCE SERVICIO DE TRANSPORTE ESCOLAR SIN PORTAR TARJETA",
      ),
    ).toBeInTheDocument();

    expect(screen.getByText("3 resultados")).toBeInTheDocument();

    const selectRegion = screen.getByLabelText(/región/i);
    const opcionesRegion = within(selectRegion)
      .getAllByRole("option")
      .map((opt) => opt.textContent);

    expect(opcionesRegion).toEqual([
      "Todas las regiones",
      "Valparaíso",
      "Metropolitana de Santiago",
      "Biobío",
    ]);

    const selectResponsable = screen.getByLabelText(/responsable/i);
    const opcionesResp = within(selectResponsable)
      .getAllByRole("option")
      .map((opt) => opt.textContent);

    expect(opcionesResp).toEqual([
      "Todos los responsables",
      "CONDUCTOR",
      "PASAJERO",
      "PROPIETARIO",
    ]);
  });

  it("filtra por Región mostrando nacional + exclusiva regional y sincroniza servicios disponibles", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Tablas />);

    await screen.findByText("3 resultados");

    const selectRegion = screen.getByLabelText(/región/i);
    const selectServicio = screen.getByLabelText(/servicio/i);

    // En RM ("13"): nacional (#10) + Transantiago (#12), excluye SEREMITT V Región (#11)
    await user.selectOptions(selectRegion, "13");
    expect(screen.getByText("2 resultados")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Normativa nacional + exclusiva de Metropolitana de Santiago",
      ),
    ).toBeInTheDocument();
    expect(
      screen.queryByText("CONDUCE TAXI CON CREDENCIAL NO REGLAMENTARIA"),
    ).not.toBeInTheDocument();

    // Seleccionamos servicio exclusivo de RM (Transantiago)
    await user.selectOptions(
      selectServicio,
      "BUS URBANO LICITADO TRANSANTIAGO",
    );
    expect(screen.getByText("1 resultados")).toBeInTheDocument();

    // Al cambiar Región a Valparaíso ("05"), restablece servicio incompatible a TODOS
    // y muestra nacional (#10) + SEREMITT V Región (#11)
    await user.selectOptions(selectRegion, "05");
    expect(selectServicio).toHaveValue("TODOS");
    expect(screen.getByText("2 resultados")).toBeInTheDocument();
    expect(
      screen.getByText("CONDUCE TAXI CON CREDENCIAL NO REGLAMENTARIA"),
    ).toBeInTheDocument();
    expect(
      screen.queryByText("NO PAGA TARIFA EN TRANSPORTE PÚBLICO URBANO"),
    ).not.toBeInTheDocument();

    // En Biobío ("08"): solo queda la normativa nacional (#10)
    await user.selectOptions(selectRegion, "08");
    expect(screen.getByText("1 resultados")).toBeInTheDocument();
  });

  it("filtra por responsable (PASAJERO), búsqueda sin tildes y restablece filtros", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Tablas />);

    await screen.findByText("3 resultados");

    await user.selectOptions(
      screen.getByLabelText(/responsable/i),
      "PASAJERO",
    );

    expect(screen.getByText("1 resultados")).toBeInTheDocument();
    expect(
      screen.getByText("NO PAGA TARIFA EN TRANSPORTE PÚBLICO URBANO"),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /limpiar filtros/i }));
    expect(screen.getByText("3 resultados")).toBeInTheDocument();

    await user.type(screen.getByLabelText(/búsqueda rápida/i), "evasion");
    expect(screen.getByText("1 resultados")).toBeInTheDocument();
    expect(
      screen.getByText("NO PAGA TARIFA EN TRANSPORTE PÚBLICO URBANO"),
    ).toBeInTheDocument();
  });

  it("muestra alerta con botón de reintento si falla una tabla relacional y se recupera al reintentar", async () => {
    let failFirstAttempt = true;
    globalThis.fetch = vi.fn(async (input) => {
      const url = typeof input === "string" ? input : input.url;
      if (failFirstAttempt) {
        return { ok: false, status: 500, text: async () => "Server Error" };
      }
      return {
        ok: true,
        status: 200,
        text: async () => FIXTURE_CSVS[url] ?? "",
      };
    });

    const user = userEvent.setup();
    renderWithProviders(<Tablas />);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(
      /error al cargar la base de datos de tipificaciones/i,
    );

    failFirstAttempt = false;
    await user.click(screen.getByRole("button", { name: /reintentar carga/i }));

    expect(await screen.findByText("3 resultados")).toBeInTheDocument();
  });
});
