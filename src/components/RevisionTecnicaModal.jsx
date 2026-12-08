/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { AiOutlineCalendar, AiOutlineClose } from "react-icons/ai";
import {
  CALENDARIO_REVISION_TECNICA,
  normalizarPatente,
  obtenerMesRevisionTecnica,
} from "../utils/revisionTecnica";

function ResultadoRevision({ resultado }) {
  if (resultado.estado === "vacio") {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-5 py-4 text-center text-sm text-slate-500">
        Ingresa los 6 caracteres de la patente (ej.{" "}
        <span className="font-mono font-bold text-slate-700">ABCD19</span>) para
        ver el mes correspondiente.
      </div>
    );
  }

  if (resultado.estado === "incompleto") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-center text-sm text-slate-600">
        Faltan{" "}
        <span className="font-bold text-[#25362b]">{resultado.faltantes}</span>{" "}
        caracteres para completar la patente de 6 dígitos.
      </div>
    );
  }

  if (resultado.estado === "error") {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700"
      >
        {resultado.mensaje}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#25362b]/20 bg-linear-to-br from-[#25362b] to-[#354d3d] p-5 text-white shadow-lg">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200/90">
            Mes de Revisión Técnica
          </p>
          <p className="mt-1 text-3xl font-black tracking-tight">
            {resultado.mes}
          </p>
        </div>
        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-200">
            Dígito
          </span>
          <span className="font-mono text-2xl font-black leading-none">
            {resultado.ultimoDigito}
          </span>
        </div>
      </div>
      <p className="mt-3 border-t border-white/15 pt-3 text-xs text-emerald-100/90">
        Patente{" "}
        <span className="font-mono font-bold text-white">
          {resultado.patente}
        </span>{" "}
        terminada en <span className="font-bold">{resultado.ultimoDigito}</span>{" "}
        corresponde a <span className="font-bold">{resultado.mes}</span>.
      </p>
    </div>
  );
}

export function RevisionTecnicaModal({ onClose }) {
  const [patente, setPatente] = useState("");
  const resultado = obtenerMesRevisionTecnica(patente);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
  };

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
        <div className="h-1.5 w-full bg-linear-to-r from-[#25362b] via-[#405c4a] to-emerald-600" />

        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25362b]/10 text-[#25362b]">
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
                Consulta según el último dígito de la patente (6 caracteres)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario"
            className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <AiOutlineClose size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="input-patente"
                className="text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                Patente del vehículo
              </label>
              <span className="font-mono text-xs font-semibold text-slate-400">
                {patente.length}/6
              </span>
            </div>

            <div className="relative rounded-2xl border-2 border-slate-800 bg-slate-50 p-1.5 shadow-inner focus-within:border-[#25362b] focus-within:ring-4 focus-within:ring-[#25362b]/15">
              <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5">
                <span className="rounded bg-[#25362b] px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-white">
                  CL
                </span>
                <input
                  id="input-patente"
                  type="text"
                  autoFocus
                  maxLength={6}
                  value={patente}
                  onChange={(event) =>
                    setPatente(normalizarPatente(event.target.value))
                  }
                  placeholder="ABCD19"
                  className="w-full bg-transparent text-center font-mono text-2xl font-black uppercase tracking-[0.28em] text-slate-900 outline-none placeholder:text-slate-300"
                />
              </div>
            </div>
          </div>

          <ResultadoRevision resultado={resultado} />

          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Referencia anual por último dígito
            </p>
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
              {CALENDARIO_REVISION_TECNICA.map((item) => {
                const activo =
                  resultado.estado === "valido" &&
                  resultado.mes === item.mes;
                const sinDigito = item.digito === null;

                return (
                  <div
                    key={item.mes}
                    className={`rounded-xl border px-2.5 py-2 text-center transition-all ${
                      activo
                        ? "border-[#25362b] bg-[#25362b] text-white shadow-sm"
                        : sinDigito
                          ? "border-slate-100 bg-slate-50/70 text-slate-400"
                          : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <div className="text-[11px] font-bold leading-tight">
                      {item.mes}
                    </div>
                    <div
                      className={`mt-0.5 font-mono text-xs font-extrabold ${
                        activo
                          ? "text-emerald-200"
                          : sinDigito
                            ? "text-slate-400 font-normal text-[10px]"
                            : "text-[#25362b]"
                      }`}
                    >
                      {sinDigito ? "Sin dígito" : `Term. ${item.digito}`}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            {patente.length > 0 && (
              <button
                type="button"
                onClick={() => setPatente("")}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-50"
              >
                Limpiar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#25362b] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1a261e]"
            >
              Cerrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
