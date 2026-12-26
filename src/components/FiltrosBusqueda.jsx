/* eslint-disable react/prop-types */
import {
  AiOutlineSearch,
  AiOutlineClose,
  AiOutlineFilter,
  AiOutlineReload,
  AiOutlineEnvironment,
} from "react-icons/ai";

const DEFAULT_OPCIONES = {
  regiones: [],
  responsables: ["TODOS"],
  servicios: ["TODOS"],
  tiposFiscalizacion: ["TODOS"],
};

export function FiltrosBusqueda({
  params,
  filtroGlobal,
  opcionesFiltro = DEFAULT_OPCIONES,
  totalResultados,
  isLoading = false,
  onParamChange,
  onFiltroGlobalChange,
  onReset,
}) {
  const regiones = opcionesFiltro?.regiones ?? DEFAULT_OPCIONES.regiones;
  const responsables =
    opcionesFiltro?.responsables ?? DEFAULT_OPCIONES.responsables;
  const servicios = opcionesFiltro?.servicios ?? DEFAULT_OPCIONES.servicios;
  const tiposFiscalizacion =
    opcionesFiltro?.tiposFiscalizacion ?? DEFAULT_OPCIONES.tiposFiscalizacion;

  const regionSeleccionada =
    params.region && params.region !== "TODAS"
      ? regiones.find((r) => r.codigo_region === params.region)
      : undefined;

  const hayFiltrosActivos =
    (params.region !== undefined && params.region !== "TODAS") ||
    params.responsable !== "TODOS" ||
    params.servicio !== "TODOS" ||
    params.tipofiscalizacion !== "TODOS" ||
    filtroGlobal.trim() !== "";

  return (
    <section
      aria-label="Filtros y búsqueda de tipificaciones"
      className="mx-auto mb-8 max-w-6xl overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm"
    >
      <div className="h-1.5 w-full bg-linear-to-r from-brand-900 via-brand-700 to-brand-400" />

      <div className="space-y-5 p-5 sm:p-7">
        {/* Búsqueda principal */}
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="filtrar"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600"
            >
              <AiOutlineSearch size={15} className="text-brand-700" />
              Búsqueda rápida
            </label>
            <span className="rounded-full bg-brand-50 px-3 py-0.5 text-xs font-bold text-brand-800">
              {isLoading
                ? "Cargando catálogo..."
                : `${totalResultados.toLocaleString("es-CL")} resultados`}
            </span>
          </div>

          <div className="relative flex items-center">
            <AiOutlineSearch
              size={20}
              className="pointer-events-none absolute left-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="filtrar"
              type="text"
              placeholder="Buscar por código, tipificación, norma o servicio (ej. tarjeta, licencia, 1001)..."
              value={filtroGlobal}
              onChange={(e) => onFiltroGlobalChange(e.target.value)}
              className="min-h-[48px] w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pr-11 pl-11 text-sm font-medium text-slate-900 transition-all outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-700 focus:bg-white focus:ring-4 focus:ring-brand-700/10"
            />
            {filtroGlobal && (
              <button
                type="button"
                onClick={() => onFiltroGlobalChange("")}
                aria-label="Limpiar búsqueda rápida"
                className="absolute right-3 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700"
              >
                <AiOutlineClose size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Selectores estructurados mobile-first (1 col móvil -> 2 cols sm -> 4 cols lg) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <label
              htmlFor="region"
              className="mb-1.5 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              <AiOutlineEnvironment
                size={14}
                className="shrink-0 text-brand-700"
                aria-hidden="true"
              />
              <span>Región</span>
            </label>
            <select
              id="region"
              value={params.region ?? "TODAS"}
              disabled={isLoading}
              onChange={(e) => onParamChange("region", e.target.value)}
              className="min-h-[44px] w-full cursor-pointer truncate rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition-all outline-none hover:border-slate-300 hover:bg-white focus:border-brand-700 focus:bg-white focus:ring-4 focus:ring-brand-700/10 disabled:cursor-wait disabled:opacity-60"
            >
              <option value="TODAS">Todas las regiones</option>
              {regiones.map((reg) => (
                <option key={reg.codigo_region} value={reg.codigo_region}>
                  {reg.nombre_region}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="responsable"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Responsable
            </label>
            <select
              id="responsable"
              value={params.responsable}
              disabled={isLoading}
              onChange={(e) => onParamChange("responsable", e.target.value)}
              className="min-h-[44px] w-full cursor-pointer truncate rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition-all outline-none hover:border-slate-300 hover:bg-white focus:border-brand-700 focus:bg-white focus:ring-4 focus:ring-brand-700/10 disabled:cursor-wait disabled:opacity-60"
            >
              {responsables.map((item) => (
                <option key={item} value={item}>
                  {item === "TODOS" ? "Todos los responsables" : item}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="servicio"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Servicio
            </label>
            <select
              id="servicio"
              value={params.servicio}
              disabled={isLoading}
              onChange={(e) => onParamChange("servicio", e.target.value)}
              className="min-h-[44px] w-full cursor-pointer truncate rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition-all outline-none hover:border-slate-300 hover:bg-white focus:border-brand-700 focus:bg-white focus:ring-4 focus:ring-brand-700/10 disabled:cursor-wait disabled:opacity-60"
            >
              {servicios.map((item) => (
                <option key={item} value={item}>
                  {item === "TODOS" ? "Todos los servicios" : item}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="tipofiscalizacion"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Tipo de Fiscalización
            </label>
            <select
              id="tipofiscalizacion"
              value={params.tipofiscalizacion}
              disabled={isLoading}
              onChange={(e) =>
                onParamChange("tipofiscalizacion", e.target.value)
              }
              className="min-h-[44px] w-full cursor-pointer truncate rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition-all outline-none hover:border-slate-300 hover:bg-white focus:border-brand-700 focus:bg-white focus:ring-4 focus:ring-brand-700/10 disabled:cursor-wait disabled:opacity-60"
            >
              {tiposFiscalizacion.map((item) => (
                <option key={item} value={item}>
                  {item === "TODOS" ? "Todos los tipos" : item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Barra inferior de estado y limpieza */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <AiOutlineFilter size={14} className="shrink-0 text-brand-600" />
            <span>
              {regionSeleccionada
                ? `Normativa nacional + exclusiva de ${regionSeleccionada.nombre_region}`
                : hayFiltrosActivos
                  ? "Filtros relacionales aplicados automáticamente"
                  : "Mostrando el catálogo completo de tipificaciones"}
            </span>
          </div>

          {hayFiltrosActivos && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition-all hover:bg-slate-100 active:scale-[0.98]"
            >
              <AiOutlineReload size={14} />
              Limpiar filtros
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
