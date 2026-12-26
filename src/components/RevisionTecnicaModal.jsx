/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { AiOutlineCalendar, AiOutlineClose } from "react-icons/ai";
import {
  CALENDARIO_REVISION_TECNICA,
  obtenerMesActualRevision,
} from "../utils/revisionTecnica";

export function RevisionTecnicaModal({ onClose }) {
  const mesActual = obtenerMesActualRevision();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-revision-tecnica"
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-linear-to-r from-brand-900 via-brand-700 to-brand-400" />

        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
              <AiOutlineCalendar size={22} />
            </div>
            <div>
              <h3
                id="titulo-revision-tecnica"
                className="text-lg font-extrabold tracking-tight text-slate-900"
              >
                Calendario Revisión Técnica
              </h3>
              <p className="text-xs font-medium text-slate-500">
                Referencia anual por último dígito de la patente
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar calendario"
            className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <AiOutlineClose size={18} />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Resumen del mes actual */}
          <div className="rounded-2xl border border-brand-800/20 bg-linear-to-br from-brand-900 to-brand-700 p-4 text-white shadow-md">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-100">
                  Mes actual
                </p>
                <p className="mt-0.5 text-2xl font-black tracking-tight">
                  {mesActual.mes}
                </p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-right">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-brand-100">
                  Patentes
                </span>
                <span className="font-mono text-sm font-black">
                  {mesActual.digito === null
                    ? "Sin dígito"
                    : `Terminadas en ${mesActual.digito}`}
                </span>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Referencia anual por último dígito
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {CALENDARIO_REVISION_TECNICA.map((item, index) => {
                const esMesActual = index === mesActual.index;
                const sinDigito = item.digito === null;

                return (
                  <div
                    key={item.mes}
                    aria-current={esMesActual ? "date" : undefined}
                    className={`relative rounded-xl border px-2.5 py-2.5 text-center transition-all ${
                      esMesActual
                        ? "border-brand-900 bg-brand-900 text-white shadow-md ring-2 ring-brand-400/70"
                        : sinDigito
                          ? "border-slate-100 bg-slate-50/70 text-slate-400"
                          : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {esMesActual && (
                      <span className="mb-1 inline-block rounded-full bg-brand-400 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-brand-900">
                        Actual
                      </span>
                    )}
                    <div className="text-xs font-bold leading-tight">
                      {item.mes}
                    </div>
                    <div
                      className={`mt-0.5 font-mono text-xs font-extrabold ${
                        esMesActual
                          ? "text-brand-100"
                          : sinDigito
                            ? "text-[10px] font-normal text-slate-400"
                            : "text-brand-700"
                      }`}
                    >
                      {sinDigito ? "Sin dígito" : `Term. ${item.digito}`}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] cursor-pointer rounded-xl bg-brand-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-800"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
