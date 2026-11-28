/**
 * calendar.js
 * -------------------------------------------------
 * Módulo del sistema de recordatorio de calendario.
 * Permite agregar el evento del cumpleaños directamente
 * a Google Calendar, Apple Calendar u otras apps mediante
 * la descarga de un archivo .ics estándar.
 * -------------------------------------------------
 */

const DATOS_EVENTO_CUMPLE = {
  titulo: "18 de Valentín",
  descripcion: "Quincho con pileta, asi que lleva: ropa de baño, protector solar y toallón. Se puede llevar alcohol pero no te zarpes",
  ubicacion: "Calle Champagnat Nte., El Challao",
  inicioUTC: "20261206T140000Z",
  finUTC: "20261206T230000Z",
};

function crearEnlaceGoogleCalendar() {
  const parametros = new URLSearchParams({
    action: "TEMPLATE",
    text: DATOS_EVENTO_CUMPLE.titulo,
    dates: `${DATOS_EVENTO_CUMPLE.inicioUTC}/${DATOS_EVENTO_CUMPLE.finUTC}`,
    details: DATOS_EVENTO_CUMPLE.descripcion,
    location: DATOS_EVENTO_CUMPLE.ubicacion,
  });

  return `https://calendar.google.com/calendar/render?${parametros.toString()}`;
}

function iniciarCalendario() {
  const botonCalendario   = document.getElementById("calendar-btn");
  const dropdownCalendario = document.getElementById("calendar-dropdown");
  const botonDescargarICS = document.getElementById("ical-download-btn");
  const enlaceGoogle = document.getElementById("google-calendar-link");

  if (!botonCalendario || !dropdownCalendario) return;

  if (enlaceGoogle) {
    enlaceGoogle.href = crearEnlaceGoogleCalendar();
  }

  // Mostrar u ocultar el menú desplegable al hacer clic en el botón
  botonCalendario.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownCalendario.classList.toggle("show");
  });

  // Cerrar el menú si el usuario hace clic en cualquier otra zona de la página
  document.addEventListener("click", () => {
    dropdownCalendario.classList.remove("show");
  });

  // Descarga del archivo iCalendar (.ics) para compatibilidad universal
  if (botonDescargarICS) {
    botonDescargarICS.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropdownCalendario.classList.remove("show");

      // Hora del evento en UTC:
      // Inicio: 13:00 hora Chile (UTC-3) = 16:00 UTC
      // Fin: 18:00 hora Chile (UTC-3) = 21:00 UTC
      const contenidoICS = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//ValenCumple//NONSGML v1.0//EN",
        "BEGIN:VEVENT",
        "UID:" + new Date().getTime() + "@valencumple.cl",
        "DTSTAMP:20260810T200000Z",
        "DTSTART:" + DATOS_EVENTO_CUMPLE.inicioUTC,
        "DTEND:" + DATOS_EVENTO_CUMPLE.finUTC,
        "SUMMARY:" + DATOS_EVENTO_CUMPLE.titulo,
        "DESCRIPTION:" + DATOS_EVENTO_CUMPLE.descripcion,
        "LOCATION:" + DATOS_EVENTO_CUMPLE.ubicacion,
        "BEGIN:VALARM",
        "TRIGGER:-PT15M",   // Recordatorio 15 minutos antes del evento
        "ACTION:DISPLAY",
        "DESCRIPTION:" + DATOS_EVENTO_CUMPLE.descripcion,
        "END:VALARM",
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      // Crear y descargar el archivo automáticamente sin abrir nueva pestaña
      const blob = new Blob([contenidoICS], { type: "text/calendar;charset=utf-8;" });
      const enlace = document.createElement("a");
      enlace.href = URL.createObjectURL(blob);
      enlace.setAttribute("download", "recordatorio-cumple-valen.ics");
      document.body.appendChild(enlace);
      enlace.click();
      document.body.removeChild(enlace);
    });
  }
}
