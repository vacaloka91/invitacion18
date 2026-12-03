/**
 * config.js
 * -------------------------------------------------
 * Configuración global del sitio de cumpleaños.
 * Aquí se centralizan todas las variables que podrían
 * necesitar ajuste: número de contacto, fecha del evento
 * y los mensajes de confirmación de asistencia.
 * -------------------------------------------------
 */

// Número de WhatsApp del cumpleañero (código de país + número, sin signos ni espacios)
const WHATSAPP_NUMBER = "542617679320";

// Fecha y hora exacta del inicio de la celebración
const FECHA_CELEBRACION = new Date("2026-12-06T11:00:00-03:00").getTime();

// Mensajes de confirmación según la opción elegida por el invitado en el formulario
const MENSAJES_RSVP = {
  si:    "¡Sí, si voyyy!!",
  no:    "No voy, la proxíma será. Gracias por la invitación",
  tarde: "Llego un poco tarde. Guárdame torta."
};

// Cantidad de partículas de confeti que caen en el fondo
const CANTIDAD_PARTICULAS = 45;

// Paleta de colores dorados para el confeti y serpentinas
const COLORES_DORADOS = [
  "#ffe066", // Dorado claro
  "#ffd000", // Dorado clásico
  "#d4af37", // Oro metálico
  "#aa7c11", // Oro oscuro
  "#f3e5ab"  // Crema de oro
];
