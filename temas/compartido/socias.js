/* ============================================================
   PADRÓN DE MUESTRA PARA LA MAQUETA
   26 asociadas tomadas del directorio público actual de
   amexmeyucatan.org (nombre, puesto, giro y descripción).
   No se incluyen teléfonos ni correos: los botones de contacto
   de la maqueta son demostrativos.
   En el sitio final este padrón vive en la base de datos y
   cada socia edita su ficha desde el área de asociadas.
   ============================================================ */
window.GIROS = [
  { id: "alimentos",   nombre: "Alimentos y bebidas" },
  { id: "eventos",     nombre: "Eventos y banquetes" },
  { id: "salud",       nombre: "Salud y bienestar" },
  { id: "profesional", nombre: "Servicios profesionales" },
  { id: "moda",        nombre: "Moda y textiles" },
  { id: "inmobiliario",nombre: "Inmobiliario" },
  { id: "industria",   nombre: "Industria y construcción" },
  { id: "comercio",    nombre: "Comercio y servicios" }
];

window.SOCIAS = [
  { id: "amapola-rodriguez", nombre: "Amapola Rodríguez", puesto: "Directora General", empresa: "Centro de envíos e impresión", giro: "comercio",
    servicios: ["Envíos FedEx", "Impresión digital", "Gran formato"], descripcion: "Centro de envíos FedEx e impresiones en todos los formatos." , logo: "53" },
  { id: "ana-maria-velasco", nombre: "Ana María Velasco Lazcano", puesto: "Propietaria", empresa: "Panadería artesanal", giro: "alimentos",
    servicios: ["Panadería europea", "Desayunos", "Brunch"], descripcion: "Panadería artesanal estilo europeo con servicio de desayunos y brunch.", logo: "63" },
  { id: "ana-patricia-alcocer", nombre: "Ana Patricia Alcocer Alí", puesto: "R.P. y Eventos", empresa: "Casa Polito", giro: "alimentos",
    servicios: ["Helados artesanales", "Eventos"], descripcion: "Fabricantes de helados desde 1910. Empresa familiar con helados de frutas de temporada.", logo: "36" },
  { id: "celia-rivas", nombre: "Celia María Rivas Rodríguez", puesto: "Propietaria", empresa: "Hamacas y Más", giro: "comercio",
    servicios: ["Hamacas tradicionales", "Artesanía"], descripcion: "Hamacas tradicionales yucatecas hechas a mano.", logo: "35" },
  { id: "diana-castaneda", nombre: "Diana del Carmen Castañeda Medina", puesto: "Directora General", empresa: "Plaza Montebello", giro: "inmobiliario",
    servicios: ["Renta de locales", "Oficinas"], descripcion: "Renta de locales comerciales y oficinas en la avenida García Lavín.", logo: "64" },
  { id: "thelma-torres", nombre: "Dra. Thelma Torres", puesto: "Directora", empresa: "Siddhi Clinic", giro: "salud",
    servicios: ["Salud", "Bienestar"], descripcion: "Clínica con procedimientos profesionales de salud y bienestar.", logo: "6" },
  { id: "elda-palma", nombre: "Elda Angélica Palma Castillo", puesto: "Gerente", empresa: "Despacho contable", giro: "profesional",
    servicios: ["Contabilidad", "Fiscal", "Nóminas", "Facturación"], descripcion: "Servicios contables y fiscales, facturación, nóminas e impuestos mensuales y anuales.", logo: "56" },
  { id: "guadalupe-gonzalez", nombre: "Guadalupe González Caamal", puesto: "Propietaria y Administradora", empresa: "Fábrica de fajas", giro: "moda",
    servicios: ["Fajas moldeadoras", "Fajas posparto"], descripcion: "Fábrica de fajas moldeadoras y posparto.", logo: "66" },
  { id: "josefina-seba", nombre: "Josefina Seba Contreras", puesto: "Consejo Directivo", empresa: "Fibras para construcción", giro: "industria",
    servicios: ["Fibras de refuerzo", "Construcción"], descripcion: "Fabricación de fibras para refuerzo en la industria de la construcción.", logo: "76" },
  { id: "leidy-manrique", nombre: "Leidy Noemí Manrique Sosa", puesto: "Directora", empresa: "Inmobiliaria", giro: "inmobiliario",
    servicios: ["Compraventa", "Inversión inmobiliaria"], descripcion: "Adquisición de bienes inmuebles para venta y renta.", logo: "67" },
  { id: "lilia-rodriguez", nombre: "Lilia Rodríguez Castro", puesto: "Socia", empresa: "Estudios médicos", giro: "salud",
    servicios: ["Estudios de gabinete", "Servicios médicos"], descripcion: "Servicios médicos y estudios especiales para pacientes en el Centro de Mérida.", logo: "68" },
  { id: "lorena-maldonado", nombre: "Lorena Maldonado", puesto: "Health Coach", empresa: "Nutrición bioenergética", giro: "salud",
    servicios: ["Coaching de salud", "Nutrición"], descripcion: "Acompañamiento en alimentación y bienestar con enfoque bioenergético.", logo: "61" },
  { id: "lorena-sales", nombre: "Lorena Sales Ortiz", puesto: "Directora General", empresa: "Empresa familiar", giro: "comercio",
    servicios: ["Servicios empresariales"], descripcion: "Empresa familiar con más de 15 años de trayectoria.", logo: "60" },
  { id: "madeline-capetillo", nombre: "Madeline Capetillo Castañeda", puesto: "Propietaria", empresa: "Mariscos MACA", giro: "alimentos",
    servicios: ["Mariscos", "Distribución"], descripcion: "Comercializadora de mariscos para restaurantes y particulares.", logo: "28" },
  { id: "margarita-marrufo", nombre: "Margarita Brígida Marrufo Cardeña", puesto: "Directora del Despacho", empresa: "Despacho Margarita Marrufo", giro: "profesional",
    servicios: ["Planes de ahorro", "Retiro", "Seguros", "Asesoría patrimonial"], descripcion: "Planes de ahorro, educación, retiro y protección, con productos pensados para la mujer.", logo: "70" },
  { id: "maria-canto", nombre: "María Canto Albertos", puesto: "Propietaria", empresa: "Banquetes Cisley", giro: "eventos",
    servicios: ["Banquetes", "Eventos sociales", "Eventos empresariales"], descripcion: "Banquetes con 22 años de trayectoria en eventos sociales y empresariales.", logo: "48" },
  { id: "carmen-aguilar", nombre: "María del Carmen Aguilar Verde", puesto: "Gerente General", empresa: "Confección de encaje", giro: "moda",
    servicios: ["Blusas de encaje", "Vestidos a la medida"], descripcion: "Venta y confección a la medida de blusas y vestidos de encaje.", logo: "11" },
  { id: "marisol-zozaya", nombre: "Marisol Zozaya Tello", puesto: "Socia", empresa: "La Piñata · Plato de Fiesta Yucateco", giro: "eventos",
    servicios: ["Comida yucateca", "Fiestas", "Pedidos"], descripcion: "Elaboración de platos de fiesta yucatecos para reuniones y celebraciones.", logo: "87" },
  { id: "martha-baquedano", nombre: "Martha Amira Baquedano Flores", puesto: "Directora General", empresa: "Agroindustria", giro: "industria",
    servicios: ["Agroindustria", "Distribución"], descripcion: "Empresa mexicana agroindustrial que elabora, distribuye y comercializa sus productos.", logo: "72" },
  { id: "melva-arana", nombre: "Melva Arminda Arana Esquivel", puesto: "Propietaria", empresa: "Repostería fina", giro: "alimentos",
    servicios: ["Pasteles", "Bocadillos", "Repostería"], descripcion: "Elaboración de pasteles, bocadillos y repostería fina.", logo: "39" },
  { id: "nora-eneyda", nombre: "Nora Eneyda Acevedo", puesto: "Cofundadora", empresa: "Aire de Lino", giro: "moda",
    servicios: ["Ropa de lino", "Moda atemporal"], descripcion: "Marca de ropa de lino atemporal.", logo: "30" },
  { id: "patricia-medina", nombre: "Patricia M. Medina Chávez", puesto: "Gerente de promoción y ventas", empresa: "Equipo de profesionistas", giro: "profesional",
    servicios: ["Consultoría", "Innovación"], descripcion: "Equipo de profesionistas enfocado en innovación y desarrollo.", logo: "74" },
  { id: "rita-martinez", nombre: "Rita Elena Martínez Sauri", puesto: "Propietaria", empresa: "Froggy Promocionales", giro: "comercio",
    servicios: ["Promocionales", "Serigrafía", "Bordados", "Vasos impresos"], descripcion: "Artículos promocionales, serigrafía, bordados y vasos desechables impresos para cafeterías.", logo: "14" },
  { id: "tania-de-la-vega", nombre: "Tania de la Vega Jacobo", puesto: "Directora Médica", empresa: "Clínica dermatológica · Meriderm", giro: "salud",
    servicios: ["Dermatología", "Cosmética", "Farmacia"], descripcion: "Clínica dermatológica, médica y cosmética, con venta de productos dermatológicos.", logo: "75" },
  { id: "yamili-rosado", nombre: "Yamili Rosado Navarro", puesto: "Directora", empresa: "Despacho contable y fiscal", giro: "profesional",
    servicios: ["Contabilidad", "Fiscal", "Nóminas", "Facturación"], descripcion: "Despacho de contabilidad, fiscal, nóminas y facturación.", logo: "85" },
  { id: "adriana-sunza", nombre: "Adriana Sunza Bouloy", puesto: "Dirección General", empresa: "Meximeetings", giro: "eventos",
    servicios: [], descripcion: null, pendiente: "Descripción y servicios de la empresa", logo: "0" }
];
