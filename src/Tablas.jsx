import { useState, useDeferredValue } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  AiFillCaretRight,
  AiFillCaretLeft,
  AiOutlineCalendar,
  AiOutlineExport,
  AiOutlineBook,
  AiOutlineReload,
} from "react-icons/ai";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import {
  fetchTipificacionesDatabase,
  tipificacionesKeys,
} from "./services/api";
import {
  getServiciosForRegion,
  queryTipificaciones,
} from "./services/relationalDb";
import { RevisionTecnicaModal } from "./components/RevisionTecnicaModal";
import { ManualUsuarioModal } from "./components/ManualUsuarioModal";
import { FiltrosBusqueda } from "./components/FiltrosBusqueda";
import { TipificacionCard } from "./components/TipificacionCard";
import {
  RevisionTecnicaIcon,
  PortalPrtIcon,
  ConsultaMttIcon,
  AutoSeguroIcon,
  ManualUsuarioIcon,
} from "./components/AppIcons";

const PAGE_SIZE = 12;
const DEFAULT_PARAMS = {
  region: "TODAS",
  responsable: "TODOS",
  servicio: "TODOS",
  tipofiscalizacion: "TODOS",
};

const COLUMNAS = [
  { accessorKey: "CODIGO", header: "Codigo" },
  { accessorKey: "RESPONSABLE", header: "Responsable" },
  { accessorKey: "SERVICIO", header: "Servicio" },
  { accessorKey: "TIPOFISCALIZACION", header: "Tipo Fiscalizacion" },
  { accessorKey: "TIPIFICACION", header: "Tipificacion" },
  { accessorKey: "DESCRIPCION", header: "Descripcion" },
  { accessorKey: "DESCRIPCIONNORMA", header: "Descripcion Norma" },
];

export const Tablas = () => {
  const [mostrarRevisionTecnica, setMostrarRevisionTecnica] = useState(false);
  const [mostrarManualUsuario, setMostrarManualUsuario] = useState(false);
  const [params, setParams] = useState(DEFAULT_PARAMS);
  const [filtroGlobal, setFiltroGlobal] = useState("");
  const deferredFiltroGlobal = useDeferredValue(filtroGlobal);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: PAGE_SIZE,
  });

  const {
    data: relationalDb,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: tipificacionesKeys.catalog(),
    queryFn: ({ signal }) => fetchTipificacionesDatabase({ signal }),
    staleTime: Infinity,
  });

  const {
    rows: datosPagina,
    totalResultados,
    pageCount,
  } = queryTipificaciones(relationalDb, {
    region: params.region,
    responsable: params.responsable,
    servicio: params.servicio,
    tipofiscalizacion: params.tipofiscalizacion,
    query: deferredFiltroGlobal,
    pageIndex: pagination.pageIndex,
    pageSize: pagination.pageSize,
  });

  const opcionesFiltro = relationalDb
    ? {
        ...relationalDb.filtros,
        servicios: getServiciosForRegion(relationalDb, params.region),
      }
    : undefined;

  const tabla = useReactTable({
    columns: COLUMNAS,
    data: datosPagina,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => String(row.id),
    manualPagination: true,
    pageCount,
    state: {
      pagination,
    },
    onPaginationChange: setPagination,
  });

  const handleParamChange = (campo, valor) => {
    setParams((prev) => {
      if (campo === "region" && relationalDb && prev.servicio !== "TODOS") {
        const serviciosPermitidos = getServiciosForRegion(relationalDb, valor);
        if (!serviciosPermitidos.includes(prev.servicio)) {
          return { ...prev, region: valor, servicio: "TODOS" };
        }
      }
      return { ...prev, [campo]: valor };
    });
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  const handleFiltroGlobalChange = (valor) => {
    setFiltroGlobal(valor);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  const handleReset = () => {
    setParams(DEFAULT_PARAMS);
    setFiltroGlobal("");
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  if (isError) {
    return (
      <div
        role="alert"
        className="mx-auto my-12 max-w-md rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm"
      >
        <p className="text-base font-bold text-red-700">
          Error al cargar la base de datos de tipificaciones.
        </p>
        <p className="mt-1.5 text-sm text-slate-600">
          Verifica tu conexión e intenta cargar nuevamente las tablas
          relacionales.
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-brand-800 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-900"
        >
          <AiOutlineReload size={16} aria-hidden="true" />
          Reintentar carga
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 pt-6 pb-24 sm:py-10 print:block print:min-h-0 print:max-w-none print:p-0">
      <div
        className={
          mostrarManualUsuario
            ? "flex flex-1 flex-col print:hidden"
            : "flex flex-1 flex-col"
        }
      >
        <header className="mb-6 rounded-3xl bg-brand-900 px-5 py-6 text-center text-white shadow-lg sm:mb-8 sm:px-8 sm:py-8">
          <h1 className="mb-1.5 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Tipificaciones <span className="text-brand-400">2026</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm font-medium text-brand-100/90 sm:text-base">
            Tipificaciones de la División de Fiscalización de Transporte
          </p>

          {/* Botones superiores: visibles solo en pantallas >= sm (en móvil van fijos abajo como íconos) */}
          <nav
            aria-label="Accesos rápidos de consulta"
            className="mt-6 hidden flex-wrap items-center justify-center gap-3 sm:flex"
          >
            <button
              type="button"
              onClick={() => setMostrarRevisionTecnica(true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-brand-400 px-5 py-2.5 text-sm font-bold text-brand-900 shadow-md transition-all hover:bg-brand-100 active:scale-[0.98]"
            >
              <AiOutlineCalendar size={18} />
              Consultar Revisión Técnica
            </button>
            <a
              href="https://www.prt.cl/Paginas/Index.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-white/20 active:scale-[0.98]"
            >
              <span>Portal PRT</span>
              <AiOutlineExport size={16} aria-hidden="true" />
            </a>
            <a
              href="https://apps.mtt.cl/consultaweb/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-white/20 active:scale-[0.98]"
            >
              <span>Consulta Web MTT</span>
              <AiOutlineExport size={16} aria-hidden="true" />
            </a>
            <a
              href="https://www.autoseguro.gob.cl/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-white/20 active:scale-[0.98]"
            >
              <span>AutoSeguro</span>
              <AiOutlineExport size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMostrarManualUsuario(true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-brand-400/45 bg-brand-800 px-5 py-2.5 text-sm font-bold text-brand-100 transition-all hover:border-brand-400 hover:bg-brand-700 hover:text-white active:scale-[0.98]"
            >
              <AiOutlineBook size={18} aria-hidden="true" />
              <span>Manual de Uso</span>
            </button>
          </nav>
        </header>

        {mostrarRevisionTecnica && (
          <RevisionTecnicaModal
            onClose={() => setMostrarRevisionTecnica(false)}
          />
        )}

        <FiltrosBusqueda
          params={params}
          filtroGlobal={filtroGlobal}
          opcionesFiltro={opcionesFiltro}
          totalResultados={totalResultados}
          isLoading={isLoading}
          onParamChange={handleParamChange}
          onFiltroGlobalChange={handleFiltroGlobalChange}
          onReset={handleReset}
        />

        <div>
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-brand-800" />
              <p className="mt-4 font-medium text-brand-800">
                Cargando tipificaciones...
              </p>
            </div>
          ) : datosPagina.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xs">
              <p className="text-base font-bold text-slate-800">
                No se encontraron tipificaciones
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Prueba ajustando los filtros o limpiando la búsqueda rápida.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-xl bg-brand-800 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-900"
              >
                Ver todas las tipificaciones
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-5">
              {tabla.getRowModel().rows.map((row) => (
                <TipificacionCard key={row.id} item={row.original} />
              ))}
            </div>
          )}

          {!isLoading && datosPagina.length > 0 && (
            <nav
              aria-label="Paginación de tipificaciones"
              className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:flex-row sm:p-5"
            >
              <div className="flex w-full gap-2 sm:w-auto">
                <button
                  type="button"
                  className="min-h-[44px] flex-1 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-bold uppercase tracking-tight text-slate-700 transition-all hover:bg-slate-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                  onClick={() => tabla.firstPage()}
                  disabled={!tabla.getCanPreviousPage()}
                >
                  Inicio
                </button>
                <button
                  type="button"
                  aria-label="Página anterior"
                  className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-slate-700 transition-all hover:bg-slate-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                  onClick={() => tabla.previousPage()}
                  disabled={!tabla.getCanPreviousPage()}
                >
                  <AiFillCaretLeft size={16} />
                </button>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-5 py-2.5">
                <span className="text-sm font-medium text-slate-500">
                  Página{" "}
                  <span className="mx-1 font-bold text-slate-900">
                    {tabla.getState().pagination.pageIndex + 1}
                  </span>{" "}
                  de{" "}
                  <span className="ml-1 font-bold text-slate-900">
                    {tabla.getPageCount()}
                  </span>
                </span>
              </div>

              <div className="flex w-full gap-2 sm:w-auto">
                <button
                  type="button"
                  aria-label="Página siguiente"
                  className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-slate-700 transition-all hover:bg-slate-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                  onClick={() => tabla.nextPage()}
                  disabled={!tabla.getCanNextPage()}
                >
                  <AiFillCaretRight size={16} />
                </button>
                <button
                  type="button"
                  className="min-h-[44px] flex-1 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-bold uppercase tracking-tight text-slate-700 transition-all hover:bg-slate-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                  onClick={() => tabla.lastPage()}
                  disabled={!tabla.getCanNextPage()}
                >
                  Fin
                </button>
              </div>
            </nav>
          )}
        </div>

        {/* Barra inferior fija de íconos: solo visible en móvil (< 640px) */}
        <nav
          aria-label="Accesos rápidos móviles"
          className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-sm items-center justify-between gap-1 rounded-full border border-slate-200/90 bg-white/95 p-1.5 shadow-[0_12px_32px_rgba(10,25,47,0.18)] backdrop-blur-md sm:hidden"
        >
          <button
            type="button"
            onClick={() => setMostrarRevisionTecnica(true)}
            aria-label="Consultar Revisión Técnica"
            title="Consultar Revisión Técnica"
            className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-full bg-brand-900 px-3 py-2 text-white shadow-sm transition-transform active:scale-95"
          >
            <RevisionTecnicaIcon className="h-6 w-6" />
          </button>

          <a
            href="https://www.prt.cl/Paginas/Index.aspx"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Portal PRT"
            title="Portal PRT"
            className="flex min-h-[44px] flex-1 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-brand-50 hover:text-brand-900 active:scale-95"
          >
            <PortalPrtIcon className="h-6 w-6" />
          </a>

          <a
            href="https://apps.mtt.cl/consultaweb/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Consulta Web MTT"
            title="Consulta Web MTT"
            className="flex min-h-[44px] flex-1 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-brand-50 hover:text-brand-900 active:scale-95"
          >
            <ConsultaMttIcon className="h-6 w-6" />
          </a>

          <a
            href="https://www.autoseguro.gob.cl/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="AutoSeguro"
            title="AutoSeguro"
            className="flex min-h-[44px] flex-1 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-brand-50 hover:text-brand-900 active:scale-95"
          >
            <AutoSeguroIcon className="h-6 w-6" />
          </a>

          <button
            type="button"
            onClick={() => setMostrarManualUsuario(true)}
            aria-label="Manual de Uso"
            title="Manual de Uso"
            className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-full text-brand-800 transition-colors hover:bg-brand-50 hover:text-brand-900 active:scale-95"
          >
            <ManualUsuarioIcon className="h-6 w-6" />
          </button>
        </nav>
      </div>

      {mostrarManualUsuario && (
        <ManualUsuarioModal onClose={() => setMostrarManualUsuario(false)} />
      )}
    </div>
  );
};
