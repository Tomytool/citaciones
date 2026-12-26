export const CALENDARIO_REVISION_TECNICA = [
  { mes: "Enero", digito: "9" },
  { mes: "Febrero", digito: "0" },
  { mes: "Marzo", digito: null },
  { mes: "Abril", digito: "1" },
  { mes: "Mayo", digito: "2" },
  { mes: "Junio", digito: "3" },
  { mes: "Julio", digito: "4" },
  { mes: "Agosto", digito: "5" },
  { mes: "Septiembre", digito: "6" },
  { mes: "Octubre", digito: "7" },
  { mes: "Noviembre", digito: "8" },
  { mes: "Diciembre", digito: null },
];

export function obtenerMesActualRevision(fecha = new Date()) {
  const index = fecha.getMonth();
  const actual = CALENDARIO_REVISION_TECNICA[index];
  return {
    index,
    mes: actual.mes,
    digito: actual.digito,
  };
}
