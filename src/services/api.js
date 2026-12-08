/**
 * Obtiene las tipificaciones desde public/tipificaciones.json.
 * Evita empaquetar 7+ MB de JSON dentro del bundle de JavaScript.
 */
export const fetchTipificaciones = async () => {
  const response = await fetch(`${import.meta.env.BASE_URL}tipificaciones.json`);
  if (!response.ok) {
    throw new Error(`Error al cargar tipificaciones (${response.status})`);
  }
  const data = await response.json();
  return data.map((item) => ({
    CODIGO: item.CODIGO,
    RESPONSABLE: item.RESPONSABLE,
    SERVICIO: item.SERVICIO,
    TIPOFISCALIZACION: item.TIPOFISCALIZACION,
    TIPIFICACION: item.TIPIFICACION,
    DESCRIPCIONNORMA: item.DESCRIPCIONNORMA,
  }));
};
