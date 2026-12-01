/* ============================================================
   FUENTE ÚNICA DE DATOS DE LA MAQUETA
   Todo dato que se muestra sale de aquí (o de socias.js).
   - pendiente: true     → dato que no tenemos; se muestra marcado
   - porConfirmar: true  → dato tomado del sitio actual o de prensa
   Las cifras (socias, empresas, giros, eventos) NO se capturan:
   se calculan del padrón y del calendario.
   En el sitio final esto vive en la base de datos y se edita
   desde el panel del Consejo.
   ============================================================ */
window.DATOS = {
  organizacion: {
    nombre: "AMEXME Capítulo Yucatán",
    nombreLargo: "Asociación Mexicana de Mujeres Empresarias, A.C. · Capítulo Yucatán",
    lema: "Solas invisibles, unidas invencibles",
    fundacionNacional: 1965,
    redNacional: { valor: "más de 6,000 asociadas en más de 75 capítulos", fuente: "amexme.org" },
    redMundial: { valor: "FCEM: más de 5 millones de empresas en 120 países", fuente: "Sitio actual" }
  },

  contacto: {
    direccion: { valor: "Av. Andrés García Lavín #390, Local 6, Col. Montebello, Mérida, Yuc. 97113", porConfirmar: true, etiqueta: "Dirección de oficina" },
    telefono:  { valor: "(999) 947-6201", enlace: "tel:+529999476201", porConfirmar: true, etiqueta: "Teléfono de oficina" },
    horario:   { valor: "Lunes a viernes, 9:00 a 17:00", porConfirmar: true, etiqueta: "Horario de oficina" },
    whatsapp:  { valor: null, pendiente: true, etiqueta: "WhatsApp oficial del capítulo" },
    correo:    { valor: null, pendiente: true, etiqueta: "Correo oficial del capítulo" },
    contactoConsejo: { valor: null, pendiente: true, etiqueta: "Persona de contacto en el Consejo" }
  },

  redes: {
    facebook:  { valor: "https://www.facebook.com/141269671332149", porConfirmar: true, etiqueta: "Página de Facebook" },
    instagram: { valor: null, pendiente: true, etiqueta: "Cuenta de Instagram" },
    youtube:   { valor: null, pendiente: true, etiqueta: "Canal de YouTube" }
  },

  afiliacion: {
    cuotaInscripcion: { valor: null, pendiente: true, etiqueta: "Cuota de inscripción" },
    cuotaAnual:       { valor: null, pendiente: true, etiqueta: "Cuota anual" },
    tiempoRespuesta:  { valor: null, pendiente: true, etiqueta: "Tiempo de respuesta a solicitudes" },
    requisitos: [
      "Ser dueña o accionista de una empresa",
      "Tener por lo menos un empleado en nómina con prestaciones de ley",
      "Contar con la recomendación de 2 asociadas",
      "Disposición de participar"
    ],
    documentos: [
      "Acta constitutiva o acta como persona física con actividad empresarial",
      "Última declaración anual",
      "Comprobante de domicilio",
      "Identificación oficial",
      "Cartas de recomendación de 2 asociadas"
    ]
  },

  consejo: {
    periodo: "2025-2028",
    integrantes: [
      { cargo: "Presidenta",            nombre: "Lic. Diana Castañeda",                foto: "diana-288" },
      { cargo: "Primera Vicepresidenta", nombre: "C. Mónica Valenzuela Navarro",       foto: "monica288" },
      { cargo: "Segunda Vicepresidenta", nombre: "Lic. Ana Leticia Novelo Velázquez",  foto: "letty-288" },
      { cargo: "Secretaria",             nombre: "Lic. María Isabel Flores Romero",    foto: "isabel-288" },
      { cargo: "Prosecretaria",          nombre: "Lic. Nery Alcocer Novelo",           foto: "nery-288" },
      { cargo: "Tesorera",               nombre: "Lic. Laura Teresa Saldaña del Moral", foto: "laura-288" },
      { cargo: "Protesorera",            nombre: "Lic. Margarita Brígida Marrufo Cardeña", foto: "margarita-288" }
    ]
  },

  /* Calendario: las cifras de eventos se calculan de esta lista.
     Mientras no haya eventos reales, se usan ejemplos marcados. */
  eventos: [
    { id: "ej-1", fecha: "2027-01-21", titulo: "Desayuno de networking", tipo: "Networking", lugar: "Mérida", costo: null, ejemplo: true },
    { id: "ej-2", fecha: "2027-02-11", titulo: "Taller: actualización fiscal 2027", tipo: "Capacitación", lugar: "Mérida", costo: null, ejemplo: true },
    { id: "ej-3", fecha: "2027-03-08", titulo: "Día Internacional de la Mujer: foro empresarial", tipo: "Foro", lugar: "Mérida", costo: null, ejemplo: true }
  ],

  /* Testimonios en video del sitio actual (YouTube). */
  videos: [
    { id: "Z1jbebxcd7s", titulo: "AMEXME Capítulo Yucatán" },
    { id: "nI50p-SxQ30", titulo: "Siddhi Clinic" },
    { id: "rrFPzwlUYJs", titulo: "Madeline Capetillo" },
    { id: "59U_qss3R34", titulo: "Rita Elena Martínez Sauri" },
    { id: "JPj13vbSjgg", titulo: "Nora Eneyda" },
    { id: "9mWZM-V2FI0", titulo: "Presidenta Nacional" }
  ],

  alianzas: { valor: null, pendiente: true, etiqueta: "Convenios y alianzas vigentes del capítulo" },

  enlaces: {
    nacional: "https://www.amexme.org/",
    fcem: "https://fcem.org/?lang=es"
  },

  planes: {
    "1": { nombre: "Plan 1 · Presencia",  resumen: "Lo que hoy tiene el sitio, bien hecho: directorio con buscador por giro, afiliación segura, noticias y SEO." },
    "2": { nombre: "Plan 2 · Comunidad",  resumen: "Plan 1 + área de socias: cada socia edita su ficha, consulta su membresía y ve cuántos contactos recibe." },
    "3": { nombre: "Plan 3 · Gestión",    resumen: "Plan 2 + calendario de eventos con registro y pago, recordatorios por WhatsApp y panel completo del Consejo." }
  },

  pendientesExtra: [
    { etiqueta: "Manual de marca de AMEXME (colores y tipografías por confirmar)", responsable: "Cliente" },
    { etiqueta: "Logo oficial del capítulo en vector", responsable: "Cliente" },
    { etiqueta: "Fotografías recientes de eventos y socias", responsable: "Cliente" },
    { etiqueta: "Padrón completo de socias (la maqueta usa 26 de 66)", responsable: "Cliente" },
    { etiqueta: "Eventos reales del calendario", responsable: "Cliente" },
    { etiqueta: "Dominio y accesos del sitio actual", responsable: "Cliente" },
    { etiqueta: "Cuenta de Google del capítulo (Analytics y Search Console)", responsable: "Cliente" }
  ]
};
