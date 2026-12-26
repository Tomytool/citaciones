/* eslint-disable react/prop-types */
import {
  AiOutlineTag,
  AiOutlineFileText,
  AiOutlineEnvironment,
} from "react-icons/ai";

const RESPONSABLE_BADGE_STYLES = {
  CONDUCTOR: "bg-amber-100/90 text-amber-900",
  PROPIETARIO: "bg-sky-100/90 text-sky-900",
  PASAJERO: "bg-emerald-100/90 text-emerald-900",
};

function getResponsableBadgeClass(responsable) {
  return (
    RESPONSABLE_BADGE_STYLES[responsable] ?? "bg-slate-100 text-slate-800"
  );
}

export function TipificacionCard({ item }) {
  const mostrarResumen =
    Boolean(item.DESCRIPCION) && item.DESCRIPCION !== item.TIPIFICACION;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-700/30 hover:shadow-md">
      {/* Cabecera: Código + Responsable + Tipo + Jurisdicción regional si aplica */}
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
        <span className="inline-flex items-center rounded-lg border border-brand-800/15 bg-white px-2.5 py-1 font-mono text-sm font-black tracking-wide text-brand-800 shadow-2xs">
          #{item.CODIGO}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {item.REGION_EXCLUSIVA && (
            <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-indigo-800">
              <AiOutlineEnvironment size={12} aria-hidden="true" />
              {item.REGION_EXCLUSIVA}
            </span>
          )}
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${getResponsableBadgeClass(
              item.RESPONSABLE,
            )}`}
          >
            {item.RESPONSABLE}
          </span>
          <span className="inline-flex items-center rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-800">
            {item.TIPOFISCALIZACION}
          </span>
        </div>
      </header>

      {/* Cuerpo principal: Énfasis en la Tipificación */}
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="border-l-4 border-brand-800 pl-3.5">
          <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-600">
            Tipificación
          </span>
          <h3 className="mt-1 text-base font-extrabold leading-snug text-slate-900 sm:text-[17px]">
            {item.TIPIFICACION}
          </h3>
          {mostrarResumen && (
            <p className="mt-1.5 text-xs font-semibold text-slate-500">
              {item.DESCRIPCION}
            </p>
          )}
        </div>

        <div className="flex items-start gap-2 text-xs font-semibold text-slate-600">
          <AiOutlineTag
            size={15}
            className="mt-0.5 shrink-0 text-brand-600"
            aria-hidden="true"
          />
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Servicio:{" "}
            </span>
            <span className="text-slate-700">{item.SERVICIO}</span>
          </div>
        </div>

        {/* Norma al pie de la card */}
        <div className="mt-auto rounded-xl border border-slate-100 bg-slate-50/90 p-3.5">
          <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <AiOutlineFileText size={13} aria-hidden="true" />
            <span>Descripción Norma</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
            {item.DESCRIPCIONNORMA}
          </p>
        </div>
      </div>
    </article>
  );
}
