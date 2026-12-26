/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import {
  AiOutlineBook,
  AiOutlineClose,
  AiOutlinePrinter,
  AiOutlineSearch,
  AiOutlineTag,
  AiOutlineFileText,
  AiOutlineCalendar,
  AiOutlineExport,
  AiOutlineCheckCircle,
  AiOutlineQuestionCircle,
  AiOutlineMobile,
  AiOutlineDesktop,
  AiFillCaretLeft,
  AiFillCaretRight,
} from "react-icons/ai";
import {
  MANUAL_METADATA,
  MANUAL_SECCIONES,
  PASOS_INICIO_RAPIDO,
  CAMPOS_FILTRO,
  EJEMPLO_TARJETA,
  ANATOMIA_TARJETA,
  PORTALES_EXTERNOS,
  PREGUNTAS_FRECUENTES,
} from "../utils/manualUsuarioData";
import {
  CALENDARIO_REVISION_TECNICA,
  obtenerMesActualRevision,
} from "../utils/revisionTecnica";

function SeccionInicio() {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-brand-800/15 bg-brand-50/70 p-4 sm:p-5 print:border-slate-300 print:bg-slate-50">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
          Propósito de la aplicación
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
          {MANUAL_METADATA.proposito}
        </p>
      </div>

      <div>
        <h4 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">
          Flujo rápido de consulta en 3 pasos
        </h4>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {PASOS_INICIO_RAPIDO.map((item) => (
            <div
              key={item.paso}
              className="manual-avoid-break rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs print:shadow-none"
            >
              <div className="mb-2.5 flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-900 font-mono text-xs font-black text-white print:border print:border-slate-800">
                  {item.paso}
                </span>
                <h5 className="text-sm font-extrabold leading-snug text-slate-900">
                  {item.titulo}
                </h5>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                {item.descripcion}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="manual-avoid-break flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
            <AiOutlineDesktop size={19} />
          </div>
          <div>
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
              En computador o tablet
            </h5>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Los accesos a Revisión Técnica, portales externos y este Manual se
              ubican como botones con texto en el encabezado azul superior.
            </p>
          </div>
        </div>

        <div className="manual-avoid-break flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
            <AiOutlineMobile size={19} />
          </div>
          <div>
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
              En teléfono móvil (terreno)
            </h5>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Los accesos pasan automáticamente a una barra flotante inferior de
              íconos para operar con una sola mano durante la fiscalización.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SeccionBusqueda() {
  return (
    <div className="space-y-5">
      <div className="space-y-3">
        {CAMPOS_FILTRO.map((campo) => (
          <div
            key={campo.nombre}
            className="manual-avoid-break rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs print:shadow-none"
          >
            <div className="flex items-center gap-2">
              <AiOutlineSearch
                size={16}
                className="shrink-0 text-brand-700"
                aria-hidden="true"
              />
              <h5 className="text-sm font-extrabold text-slate-900">
                {campo.nombre}
              </h5>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {campo.alcance}
            </p>
            <p className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 border border-slate-100">
              <span className="font-bold text-brand-800">Ejemplo práctico: </span>
              {campo.ejemplo}
            </p>
          </div>
        ))}
      </div>

      <div className="manual-avoid-break rounded-2xl border border-brand-800/15 bg-brand-50/60 p-4 print:border-slate-300 print:bg-slate-50">
        <div className="flex items-start gap-2.5">
          <AiOutlineCheckCircle
            size={18}
            className="mt-0.5 shrink-0 text-brand-800"
            aria-hidden="true"
          />
          <div className="text-xs leading-relaxed text-slate-700">
            <p className="font-extrabold text-slate-900">
              Filtrado acumulativo y restablecimiento inmediato
            </p>
            <p className="mt-1">
              Todos los filtros actúan de manera combinada y en tiempo real: el
              contador superior derecho indica cuántos resultados cumplen los
              criterios. Para iniciar una nueva consulta desde cero, utiliza el
              botón <span className="font-bold text-slate-900">Limpiar filtros</span>{" "}
              (o la <span className="font-bold text-slate-900">X</span> dentro
              del cuadro de búsqueda).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SeccionTarjetas() {
  return (
    <div className="space-y-5">
      {/* Muestra visual fiel a TipificacionCard */}
      <div className="manual-avoid-break">
        <p className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-500">
          Modelo de tarjeta de resultado (ejemplo real)
        </p>
        <div className="overflow-hidden rounded-2xl border border-brand-700/30 bg-white shadow-xs print:border-slate-300 print:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-900 font-mono text-[10px] font-black text-white">
                1
              </span>
              <span className="inline-flex items-center rounded-lg border border-brand-800/15 bg-white px-2.5 py-1 font-mono text-sm font-black tracking-wide text-brand-800">
                #{EJEMPLO_TARJETA.CODIGO}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-900">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-amber-900 font-mono text-[9px] font-black text-white">
                  2
                </span>
                {EJEMPLO_TARJETA.RESPONSABLE}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-800">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-900 font-mono text-[9px] font-black text-white">
                  3
                </span>
                {EJEMPLO_TARJETA.TIPOFISCALIZACION}
              </span>
            </div>
          </div>

          <div className="space-y-3.5 p-5">
            <div className="border-l-4 border-brand-800 pl-3.5">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-900 font-mono text-[9px] font-black text-white">
                  4
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-600">
                  Tipificación
                </span>
              </div>
              <p className="mt-1 text-sm font-extrabold leading-snug text-slate-900">
                {EJEMPLO_TARJETA.TIPIFICACION}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-900 font-mono text-[9px] font-black text-white">
                5
              </span>
              <AiOutlineTag
                size={14}
                className="shrink-0 text-brand-600"
                aria-hidden="true"
              />
              <span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Servicio:{" "}
                </span>
                <span className="text-slate-800">{EJEMPLO_TARJETA.SERVICIO}</span>
              </span>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/90 p-3">
              <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-900 font-mono text-[9px] font-black text-white">
                  6
                </span>
                <AiOutlineFileText size={13} aria-hidden="true" />
                <span>Descripción Norma</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-700">
                {EJEMPLO_TARJETA.DESCRIPCIONNORMA}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Leyenda numerada + clave de colores */}
      <div className="manual-avoid-break flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
        <span className="font-extrabold text-slate-800">
          Código visual de Responsable:
        </span>
        <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-amber-900">
          CONDUCTOR (Ámbar)
        </span>
        <span className="inline-flex items-center rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-sky-900">
          PROPIETARIO (Celeste)
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {ANATOMIA_TARJETA.map((bloque) => (
          <div
            key={bloque.numero}
            className="manual-avoid-break rounded-2xl border border-slate-200 bg-white p-3.5"
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-900 font-mono text-[10px] font-black text-white">
                {bloque.numero}
              </span>
              <h5 className="text-xs font-extrabold text-slate-900">
                {bloque.campo}
              </h5>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {bloque.explicacion}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SeccionHerramientas() {
  const mesActual = obtenerMesActualRevision();

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PORTALES_EXTERNOS.map((portal) => (
          <div
            key={portal.nombre}
            className="manual-avoid-break flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs print:shadow-none"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h5 className="text-sm font-extrabold text-slate-900">
                  {portal.nombre}
                </h5>
                {portal.url.startsWith("http") ? (
                  <AiOutlineExport
                    size={16}
                    className="mt-0.5 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                ) : (
                  <AiOutlineCalendar
                    size={16}
                    className="mt-0.5 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                )}
              </div>
              <span className="mt-1 inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-800">
                {portal.tipo}
              </span>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {portal.descripcion}
              </p>
            </div>

            {portal.url.startsWith("http") && (
              <p className="mt-3 truncate border-t border-slate-100 pt-2 font-mono text-[11px] text-slate-500">
                {portal.url}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Tabla de referencia anual de Revisión Técnica */}
      <div className="manual-avoid-break rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
              Tabla Anual de Revisión Técnica por Último Dígito
            </h5>
            <p className="text-xs text-slate-500">
              La herramienta integrada destaca automáticamente el mes en curso (
              <span className="font-bold text-slate-700">{mesActual.mes}</span>:{" "}
              {mesActual.digito === null
                ? "sin dígito asignado"
                : `patentes terminadas en ${mesActual.digito}`}
              ).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {CALENDARIO_REVISION_TECNICA.map((item, idx) => {
            const esActual = idx === mesActual.index;
            return (
              <div
                key={item.mes}
                className={`rounded-xl border px-2.5 py-2 text-center ${
                  esActual
                    ? "border-brand-900 bg-brand-900 text-white print:border-slate-900 print:bg-slate-200 print:text-slate-900"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                <div className="text-[11px] font-bold">{item.mes}</div>
                <div
                  className={`mt-0.5 font-mono text-[11px] font-extrabold ${
                    esActual
                      ? "text-brand-100 print:text-slate-900"
                      : item.digito === null
                        ? "font-normal text-slate-400"
                        : "text-brand-700"
                  }`}
                >
                  {item.digito === null ? "Sin dígito" : `Dígito ${item.digito}`}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SeccionFaq() {
  return (
    <div className="space-y-3">
      {PREGUNTAS_FRECUENTES.map((item) => (
        <div
          key={item.pregunta}
          className="manual-avoid-break rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs print:shadow-none"
        >
          <div className="flex items-start gap-2.5">
            <AiOutlineQuestionCircle
              size={18}
              className="mt-0.5 shrink-0 text-brand-700"
              aria-hidden="true"
            />
            <div>
              <h5 className="text-sm font-extrabold text-slate-900">
                {item.pregunta}
              </h5>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.respuesta}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const RENDER_SECCION = {
  inicio: SeccionInicio,
  busqueda: SeccionBusqueda,
  tarjetas: SeccionTarjetas,
  herramientas: SeccionHerramientas,
  faq: SeccionFaq,
};

export function ManualUsuarioModal({ onClose }) {
  const [seccionActiva, setSeccionActiva] = useState(MANUAL_SECCIONES[0].id);

  const indiceActivo = MANUAL_SECCIONES.findIndex(
    (s) => s.id === seccionActiva,
  );
  const seccionActual =
    MANUAL_SECCIONES[indiceActivo] || MANUAL_SECCIONES[0];
  const ComponenteSeccion =
    RENDER_SECCION[seccionActual.id] || SeccionInicio;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handlePrint = () => {
    window.print();
  };

  const irAnterior = () => {
    if (indiceActivo > 0) {
      setSeccionActiva(MANUAL_SECCIONES[indiceActivo - 1].id);
    }
  };

  const irSiguiente = () => {
    if (indiceActivo < MANUAL_SECCIONES.length - 1) {
      setSeccionActiva(MANUAL_SECCIONES[indiceActivo + 1].id);
    }
  };

  return (
    <>
      {/* =====================================================================
          VISTA INTERACTIVA EN PANTALLA (Oculta al imprimir / guardar PDF)
          ===================================================================== */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-5 print:hidden"
        onClick={onClose}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-manual-usuario"
          className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="h-1.5 w-full shrink-0 bg-linear-to-r from-brand-900 via-brand-700 to-brand-400" />

          {/* Cabecera del modal */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
                <AiOutlineBook size={22} />
              </div>
              <div>
                <h2
                  id="titulo-manual-usuario"
                  className="text-lg font-extrabold tracking-tight text-slate-900"
                >
                  {MANUAL_METADATA.titulo}
                </h2>
                <p className="text-xs font-medium text-slate-500">
                  {MANUAL_METADATA.subtitulo} · Guía rápida e institucional
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-brand-800/20 bg-brand-50 px-3.5 py-2 text-xs font-extrabold text-brand-900 transition-all hover:bg-brand-100 active:scale-[0.98]"
                title="Imprimir o guardar documento formal completo en PDF"
              >
                <AiOutlinePrinter size={16} />
                <span>Imprimir / Guardar PDF</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar manual de usuario"
                className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <AiOutlineClose size={18} />
              </button>
            </div>
          </div>

          {/* Barra de pestañas por tema (ideal en celular) */}
          <div
            role="tablist"
            aria-label="Secciones del manual de usuario"
            className="flex shrink-0 gap-1.5 overflow-x-auto border-b border-slate-100 bg-slate-50/80 px-5 py-2.5 sm:px-6"
          >
            {MANUAL_SECCIONES.map((sec) => {
              const activa = sec.id === seccionActual.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  id={`tab-${sec.id}`}
                  aria-selected={activa}
                  aria-controls={`panel-${sec.id}`}
                  onClick={() => setSeccionActiva(sec.id)}
                  className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                    activa
                      ? "bg-brand-900 text-white shadow-xs"
                      : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      activa ? "text-brand-400" : "text-slate-400"
                    }`}
                  >
                    {sec.numero}
                  </span>
                  <span>{sec.tituloCorto}</span>
                </button>
              );
            })}
          </div>

          {/* Contenido desplazable de la pestaña activa */}
          <div
            role="tabpanel"
            id={`panel-${seccionActual.id}`}
            aria-labelledby={`tab-${seccionActual.id}`}
            className="flex-1 overflow-y-auto p-5 sm:p-6"
          >
            <div className="mb-4">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-brand-600">
                Sección {seccionActual.numero} de {MANUAL_SECCIONES.length}
              </span>
              <h3 className="mt-0.5 text-base font-extrabold text-slate-900 sm:text-lg">
                {seccionActual.tituloFormal}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {seccionActual.resumen}
              </p>
            </div>

            <ComponenteSeccion />
          </div>

          {/* Pie del modal: navegación secuencial + cerrar */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={irAnterior}
                disabled={indiceActivo === 0}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <AiFillCaretLeft size={13} />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={irSiguiente}
                disabled={indiceActivo === MANUAL_SECCIONES.length - 1}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span>Siguiente</span>
                <AiFillCaretRight size={13} />
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] cursor-pointer rounded-xl bg-brand-900 px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-800"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
          DOCUMENTO FORMAL COMPLETO PARA IMPRESIÓN / PDF (@media print)
          Flujo normal de página para paginación limpia sin recortes
          ===================================================================== */}
      <article
        aria-label="Versión imprimible del Manual de Usuario"
        className="hidden print:block print:w-full print:bg-white print:text-slate-900"
      >
        {/* Encabezado institucional formal */}
        <header className="mb-6 border-b-2 border-slate-900 pb-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                {MANUAL_METADATA.organismo} · {MANUAL_METADATA.version}
              </p>
              <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900">
                {MANUAL_METADATA.titulo} — {MANUAL_METADATA.subtitulo}
              </h1>
            </div>
            <span className="rounded-lg border border-slate-300 px-3 py-1 font-mono text-xs font-bold text-slate-700">
              DOC-MTT-2026
            </span>
          </div>

          {/* Índice formal de secciones */}
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
              Índice de Contenidos
            </p>
            <ol className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-700">
              {MANUAL_SECCIONES.map((sec) => (
                <li key={sec.id} className="flex items-baseline gap-2">
                  <span className="font-mono font-bold text-slate-900">
                    {sec.numero}.
                  </span>
                  <span>{sec.tituloFormal}</span>
                </li>
              ))}
            </ol>
          </div>
        </header>

        {/* Secciones completas expandidas en secuencia */}
        <div className="space-y-8">
          {MANUAL_SECCIONES.map((sec) => {
            const SeccionPrint = RENDER_SECCION[sec.id];
            return (
              <section key={sec.id} className="space-y-3">
                <div className="manual-avoid-break border-b border-slate-200 pb-2">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-sm font-black text-brand-800">
                      {sec.numero}.
                    </span>
                    <h2 className="text-base font-extrabold text-slate-900">
                      {sec.tituloFormal}
                    </h2>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">{sec.resumen}</p>
                </div>

                <SeccionPrint />
              </section>
            );
          })}
        </div>

        <footer className="mt-8 border-t border-slate-300 pt-3 text-center text-[11px] text-slate-500">
          {MANUAL_METADATA.subtitulo} · {MANUAL_METADATA.organismo} — Documento
          de referencia operativa e institucional.
        </footer>
      </article>
    </>
  );
}
