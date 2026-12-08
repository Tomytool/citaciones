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

const MES_POR_DIGITO = new Map(
  CALENDARIO_REVISION_TECNICA.filter((item) => item.digito !== null).map(
    (item) => [item.digito, item.mes],
  ),
);

export function normalizarPatente(valor) {
  return valor.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
}

export function obtenerMesRevisionTecnica(patenteRaw) {
  const patente = normalizarPatente(patenteRaw);

  if (patente.length === 0) {
    return { estado: "vacio", patente };
  }

  if (patente.length < 6) {
    return {
      estado: "incompleto",
      patente,
      faltantes: 6 - patente.length,
    };
  }

  const ultimoCaracter = patente.charAt(5);
  const mes = MES_POR_DIGITO.get(ultimoCaracter);

  if (!mes) {
    return {
      estado: "error",
      patente,
      mensaje: `El último carácter ("${ultimoCaracter}") debe ser un dígito del 0 al 9.`,
    };
  }

  return {
    estado: "valido",
    patente,
    ultimoDigito: ultimoCaracter,
    mes,
  };
}
