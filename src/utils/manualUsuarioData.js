export const MANUAL_METADATA = {
  titulo: "Manual de Usuario",
  subtitulo: "Sistema de Consulta de Tipificaciones 2026",
  organismo: "División de Fiscalización de Transporte",
  version: "Edición Operativa e Institucional · 2026",
  proposito:
    "Esta plataforma permite consultar en tiempo real el catálogo oficial de tipificaciones de infracciones de transporte, identificar con precisión el código aplicable según tipo de servicio y responsable legal, verificar el calendario vigente de Revisión Técnica y acceder directamente a los portales oficiales de fiscalización.",
};

export const MANUAL_SECCIONES = [
  {
    id: "inicio",
    numero: "01",
    tituloCorto: "Inicio Rápido",
    tituloFormal: "Descripción General y Flujo Operativo en Terreno",
    resumen:
      "Localiza la tipificación exacta para cursar o verificar una citación en menos de 15 segundos desde celular o computador.",
  },
  {
    id: "busqueda",
    numero: "02",
    tituloCorto: "Búsqueda y Filtros",
    tituloFormal: "Búsqueda Rápida Multi-Campo y Filtros Estructurados",
    resumen:
      "Combina texto libre con los selectores de Región, Responsable, Servicio y Tipo de Fiscalización para acotar miles de registros al instante.",
  },
  {
    id: "tarjetas",
    numero: "03",
    tituloCorto: "Lectura de Tarjetas",
    tituloFormal: "Interpretación de las Tarjetas de Tipificación",
    resumen:
      "Comprende cada elemento visual del resultado: código, distinción Conductor vs. Propietario, glosa oficial, servicio y base normativa.",
  },
  {
    id: "herramientas",
    numero: "04",
    tituloCorto: "Revisión y Portales",
    tituloFormal: "Calendario de Revisión Técnica y Portales Oficiales",
    resumen:
      "Verifica el dígito mensual obligatorio de Revisión Técnica y consulta antecedentes vehiculares en PRT, MTT y AutoSeguro.",
  },
  {
    id: "faq",
    numero: "05",
    tituloCorto: "Preguntas Frecuentes",
    tituloFormal: "Preguntas Frecuentes y Recomendaciones Operativas",
    resumen:
      "Respuestas rápidas a casos habituales en terreno, diferencias de navegación móvil/escritorio y exportación de este manual a PDF.",
  },
];

export const PASOS_INICIO_RAPIDO = [
  {
    paso: "1",
    titulo: "Acota el contexto del control",
    descripcion:
      "Selecciona el Servicio fiscalizado (ej. Transporte Escolar, Taxi Básico, Bus Interurbano) y el Responsable (Conductor o Propietario) si ya los tienes definidos.",
  },
  {
    paso: "2",
    titulo: "Ingresa una palabra clave o código",
    descripcion:
      "Escribe en Búsqueda rápida un término concreto (ej. \"tarjeta\", \"licencia\", \"extintor\", \"18.290\" o el código directo como \"1001\"). El listado se actualiza automáticamente sin presionar botones.",
  },
  {
    paso: "3",
    titulo: "Verifica glosa, responsable y norma",
    descripcion:
      "Confirma en la tarjeta que coincidan el Servicio exacto, la etiqueta CONDUCTOR/PROPIETARIO, el texto de la Tipificación y la Descripción Norma antes de registrar la citación.",
  },
];

export const CAMPOS_FILTRO = [
  {
    nombre: "Búsqueda rápida (Texto libre)",
    alcance:
      "Evalúa simultáneamente Código, Responsable, Servicio, Tipo de Fiscalización, Glosa de Tipificación y Descripción de la Norma.",
    ejemplo:
      "Escribir \"1002\", \"adulterada\" o \"D.S. 38/92\" muestra de inmediato todas las coincidencias sin distinguir mayúsculas.",
  },
  {
    nombre: "Selector: Región",
    alcance:
      "Permite elegir entre las 16 regiones del país para mostrar toda la normativa nacional más las resoluciones SEREMITT y servicios exclusivos de esa jurisdicción (ocultando reglas exclusivas de otras regiones).",
    ejemplo:
      "Al elegir Valparaíso se incluyen las resoluciones SEREMITT V Región y servicios TMV, ocultando automáticamente Transantiago (RM) y resoluciones de Los Lagos.",
  },
  {
    nombre: "Selector: Responsable",
    alcance:
      "Filtra dinámicamente entre Todos los responsables, CONDUCTOR (quien opera el vehículo), PROPIETARIO (titular o prestador del servicio) o PASAJERO.",
    ejemplo:
      "Clave cuando un mismo código posee redacción distinta según recaiga en el conductor (\"CONDUCE...\"), en el propietario (\"EFECTUA...\") o en el pasajero.",
  },
  {
    nombre: "Selector: Servicio",
    alcance:
      "Permite elegir entre las 55 modalidades oficiales de transporte del catálogo relacional (escolar, taxis en todas sus modalidades, buses urbanos/rurales/interurbanos, carga, motos, vehículo particular, etc.).",
    ejemplo:
      "Evita confundir una infracción aplicable a \"BUS URBANO ESCOLAR\" con otra de \"TRANSPORTE ESCOLAR\" o \"BUS PRIVADO\".",
  },
  {
    nombre: "Selector: Tipo de Fiscalización",
    alcance:
      "Clasifica las infracciones en los 11 ámbitos oficiales: Documentación, Condiciones Técnicas y de Seguridad, Elementos de Seguridad, Calidad de Servicios, Condiciones de Carga, Emisiones Contaminantes, Medidas de Seguridad, Restricción de Circulación, Señales y Órdenes de Tránsito, Restricciones Estacionamiento y Evasión.",
    ejemplo:
      "Útil durante operativos temáticos (ej. control exclusivo de emisiones o revisión documental).",
  },
];

export const EJEMPLO_TARJETA = {
  CODIGO: 1002,
  RESPONSABLE: "CONDUCTOR",
  TIPOFISCALIZACION: "DOCUMENTACION",
  TIPIFICACION:
    "CONDUCE SERVICIO DE TRANSPORTE ESCOLAR CON TARJETA IDENTIFICATORIA DE CONDUCTOR QUE NO CUMPLE CON FORMATO REGLAMENTARIO",
  SERVICIO: "TRANSPORTE ESCOLAR",
  DESCRIPCIONNORMA: "ART. 201 Nº 18 LEY 18.290. D.S. 38/92 MTT.",
};

export const ANATOMIA_TARJETA = [
  {
    numero: "1",
    campo: "Código (#1002)",
    explicacion:
      "Identificador numérico oficial de la infracción. Un mismo código puede repetirse en distintas tarjetas si aplica a múltiples tipos de servicio o a distintos responsables.",
  },
  {
    numero: "2",
    campo: "Etiqueta de Responsable",
    explicacion:
      "Diferenciada por color para lectura rápida en terreno: Ámbar para CONDUCTOR, Celeste para PROPIETARIO y Esmeralda para PASAJERO. Verifica siempre esta etiqueta antes de transcribir.",
  },
  {
    numero: "3",
    campo: "Tipo de Fiscalización",
    explicacion:
      "Insignia azul institucional que indica el ámbito normativo de la falta (ej. DOCUMENTACION, ELEMENTOS DE SEGURIDAD).",
  },
  {
    numero: "4",
    campo: "Glosa de Tipificación",
    explicacion:
      "Redacción oficial de la conducta infraccional. Si incluye textos entre corchetes como [NOMBRE ENTIDAD] o notas como (PROCEDIMIENTO CARABINEROS), deben completarse o considerarse según el procedimiento.",
  },
  {
    numero: "5",
    campo: "Servicio Asociado",
    explicacion:
      "Especifica la modalidad exacta de transporte a la que aplica esa tarjeta en particular.",
  },
  {
    numero: "6",
    campo: "Descripción Norma",
    explicacion:
      "Respaldo legal y reglamentario (artículos de la Ley de Tránsito N° 18.290, Ley N° 19.040 y Decretos Supremos MTT correspondientes).",
  },
];

export const PORTALES_EXTERNOS = [
  {
    nombre: "Consultar Revisión Técnica (Integrado)",
    tipo: "Herramienta interna (sin salir de la app)",
    url: "Integrado en la plataforma",
    descripcion:
      "Muestra automáticamente el mes en curso y el último dígito de patente que debe cumplir con su Revisión Técnica anual, junto con la tabla completa de Enero a Diciembre (incluyendo meses sin dígito asignado como Marzo y Diciembre).",
  },
  {
    nombre: "Portal PRT",
    tipo: "Enlace oficial externo",
    url: "https://www.prt.cl/Paginas/Index.aspx",
    descripcion:
      "Acceso directo al portal de Plantas de Revisión Técnica para consultar plantas operativas, horarios, tarifas e información oficial de revisión vehicular.",
  },
  {
    nombre: "Consulta Web MTT",
    tipo: "Enlace oficial externo",
    url: "https://apps.mtt.cl/consultaweb/",
    descripcion:
      "Sistema oficial del Ministerio de Transportes y Telecomunicaciones para verificar inscripción en el Registro Nacional de Servicios de Transporte por placa patente.",
  },
  {
    nombre: "AutoSeguro",
    tipo: "Enlace oficial externo",
    url: "https://www.autoseguro.gob.cl/",
    descripcion:
      "Plataforma gubernamental de prevención y consulta de encargos por robo vehicular mediante placa patente, VIN o número de motor.",
  },
];

export const PREGUNTAS_FRECUENTES = [
  {
    pregunta: "¿Por qué aparece el mismo número de código varias veces?",
    respuesta:
      "Porque el catálogo oficial desglosa cada código según el Servicio específico al que aplica y según quién responde por la falta (CONDUCTOR con verbo \"CONDUCE...\" o PROPIETARIO con verbo \"EFECTUA...\"). Usa los selectores de Servicio y Responsable para quedarte únicamente con la tarjeta exacta.",
  },
  {
    pregunta: "¿Dónde están los accesos a Revisión Técnica y portales en el celular?",
    respuesta:
      "En teléfonos móviles (< 640 px), los botones superiores se transforman automáticamente en una barra flotante fija en la parte inferior de la pantalla para facilitar el uso con una sola mano: Calendario Revisión Técnica, Portal PRT, Consulta MTT, AutoSeguro y este Manual de Usuario.",
  },
  {
    pregunta: "¿Qué hago si aparece \"No se encontraron tipificaciones\"?",
    respuesta:
      "Ocurre cuando la combinación de los selectores (Responsable / Servicio / Tipo) y el texto escrito no tiene coincidencias. Presiona \"Limpiar filtros\" o \"Ver todas las tipificaciones\" para restablecer el catálogo completo e intenta con una palabra más breve (por ejemplo, sin tildes o solo la raíz del término).",
  },
  {
    pregunta: "¿Cómo navego cuando hay más de 12 resultados?",
    respuesta:
      "Para mantener velocidad en dispositivos móviles, los resultados se muestran en bloques de 12 tarjetas por página. Al final del listado dispones de los controles Inicio, Página anterior (<), indicador de página actual, Página siguiente (>) y Fin. Al cambiar cualquier filtro, el sistema vuelve automáticamente a la Página 1.",
  },
  {
    pregunta: "¿Cómo obtengo este manual en formato PDF formal para imprimir o enviar?",
    respuesta:
      "Haz clic o toca el botón \"Imprimir / Guardar PDF\" ubicado en la esquina superior derecha de esta ventana. Se generará automáticamente una versión institucional completa con todas las secciones expandidas; en el cuadro de impresión de tu navegador o celular, elige \"Guardar como PDF\" o selecciona una impresora.",
  },
];
