#!/usr/bin/env python3
"""Genera las páginas de la maqueta a partir de partes comunes.

Uso:  python3 herramientas/armar.py
Las partes comunes (cabecera, controles, pie) se escriben una sola vez aquí;
cada tema solo define el contenido de su portada. Los estilos viven en
temas/compartido/*.css y temas/<tema>/tema.css. Sin Tailwind: CSS clásico.
"""
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent / "temas"

TEMAS = {
    "institucional": ("Tema 1 de 3", "Institucional"),
    "editorial": ("Tema 2 de 3", "Editorial"),
    "comunidad": ("Tema 3 de 3", "Comunidad"),
}

FUENTES = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
           '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
           '<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700;800&family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">')

INICIO_MODO = ('<script>(function(){var r=document.documentElement;try{var q=new URLSearchParams(location.search);'
               'var m=q.get("m")||localStorage.getItem("ax.modo"),t=localStorage.getItem("ax.texto"),p=q.get("plan")||localStorage.getItem("ax.plan");'
               'if(!m&&matchMedia("(prefers-contrast: more)").matches)m="contraste";r.dataset.modo=m||"claro";if(t)r.dataset.texto=t;r.dataset.plan=p||"3";}catch(e){}})();</script>')


def icono(n):
    return f'<svg class="icono" aria-hidden="true"><use href="#i-{n}"/></svg>'


def cabeza(titulo, descripcion, css, extra_head=""):
    hojas = "".join(f'<link rel="stylesheet" href="{c}">' for c in css)
    return f'''<!DOCTYPE html>
<html lang="es" data-modo="claro" data-plan="3">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>{titulo}</title>
<meta name="description" content="{descripcion}">
{INICIO_MODO}
{FUENTES}
{hojas}
{extra_head}
</head>'''


def banda(etiqueta, enlace_temas):
    return f'''<div class="banda-maqueta">
  <span>Maqueta · <strong>{etiqueta}</strong></span>
  <div class="grupo-control" role="group" aria-label="Ver la maqueta como plan">
    <button type="button" data-accion="plan" data-valor="1">Plan 1</button>
    <button type="button" data-accion="plan" data-valor="2">Plan 2</button>
    <button type="button" data-accion="plan" data-valor="3">Plan 3</button>
  </div>
  <a href="{enlace_temas}">Ver temas y planes</a>
  <button type="button" class="banda-maqueta__pend" data-accion="pendientes"><span data-conteo-pendientes>0</span> pendientes</button>
  <p class="plan-descripcion" data-plan-descripcion aria-live="polite"></p>
</div>'''


def barra_util(enlace_socias):
    return f'''<div class="barra-util">
  <div class="contenedor barra-util__fila">
    <a class="acceso-socias" href="{enlace_socias}" data-plan-min="2">{icono("candado")}Acceso asociadas</a>
    <div class="controles">
      <div class="grupo-control" role="group" aria-label="Idioma">
        <button type="button" data-accion="idioma" data-valor="es" lang="es">ES</button>
        <button type="button" data-accion="idioma" data-valor="en" lang="en">EN</button>
      </div>
      <div class="grupo-control" role="group" aria-label="Modo de visualización">
        <button type="button" data-accion="modo" data-valor="claro" title="Modo claro">{icono("sol")}<span class="sr-only">Modo claro</span></button>
        <button type="button" data-accion="modo" data-valor="oscuro" title="Modo oscuro">{icono("luna")}<span class="sr-only">Modo oscuro</span></button>
        <button type="button" data-accion="modo" data-valor="contraste" title="Alto contraste">{icono("contraste")}<span class="sr-only">Alto contraste</span></button>
      </div>
      <div class="grupo-control" role="group" aria-label="Tamaño del texto">
        <button type="button" data-accion="texto" data-valor="normal" title="Texto normal">A</button>
        <button type="button" data-accion="texto" data-valor="grande" title="Texto grande">A+</button>
        <button type="button" data-accion="texto" data-valor="muy-grande" title="Texto muy grande">A++</button>
      </div>
    </div>
  </div>
</div>'''


def cabecera(p, actual=""):
    """p = prefijo hacia la carpeta del tema ('' dentro del tema)."""
    def li(href, txt, clave, extra=""):
        cur = ' aria-current="page"' if clave == actual else ""
        return f'<li{extra}><a href="{href}"{cur}>{txt}</a></li>'
    return f'''<header class="cabecera">
  <div class="contenedor cabecera__fila">
    <a class="cabecera__logo" href="{p}index.html"><img src="{p}../assets/marca/logo-blanco.webp" alt="AMEXME Capítulo Yucatán, inicio" width="300" height="83"></a>
    <nav class="nav" aria-label="Principal">
      <ul>
        {li(p + "directorio.html", "Directorio", "directorio")}
        {li(p + "index.html#afiliate", "Afíliate", "afiliate")}
        {li(p + "../eventos.html", "Eventos", "eventos", ' data-plan-min="3"')}
        {li(p + "index.html#noticias", "Noticias", "noticias")}
        {li(p + "index.html#nosotras", "Nosotras", "nosotras")}
        {li(p + "index.html#contacto", "Contacto", "contacto")}
      </ul>
    </nav>
    <a class="boton boton--cta" href="{p}index.html#afiliate">Afíliate</a>
  </div>
</header>'''


def pie(p):
    return f'''<footer class="pie" id="contacto">
  <div class="contenedor">
    <div class="pie__fila">
      <div class="pie__col"><img class="pie__logo" src="{p}../assets/marca/logo-blanco.webp" alt="AMEXME Capítulo Yucatán" width="300" height="83" loading="lazy"><p>Asociación Mexicana de Mujeres Empresarias, A.C. Parte de la red mundial FCEM.</p></div>
      <div class="pie__col"><h2>Contacto</h2><p data-dato="contacto.direccion"></p><p><a data-dato-enlace="contacto.telefono" href="#"><span data-dato="contacto.telefono"></span></a></p><p data-dato="contacto.horario"></p><p>WhatsApp: <span data-dato="contacto.whatsapp"></span></p></div>
      <div class="pie__col"><h2>Red AMEXME</h2><a href="https://www.amexme.org/">AMEXME Nacional</a><a href="https://fcem.org/?lang=es">FCEM · Red mundial</a><a data-dato-enlace="redes.facebook" href="#">Facebook</a><a data-dato-enlace="redes.instagram" href="#">Instagram</a></div>
    </div>
    <p class="pie__legal"><a href="#">Aviso de privacidad</a> · <a href="#">Términos</a> · © <span data-anio></span> AMEXME Capítulo Yucatán</p>
  </div>
</footer>'''


def scripts(raiz):
    return (f'<script src="{raiz}compartido/datos.js"></script>'
            f'<script src="{raiz}compartido/socias.js"></script>'
            f'<script src="{raiz}compartido/sitio.js"></script>'
            f'<script src="{raiz}compartido/verificar-contraste.js"></script>')


CSS_TEMA = lambda t, r: [f"{r}compartido/marca.css", f"{r}compartido/semantico.css", f"{r}compartido/base.css", f"{r}{t}/tema.css"]

# ---------------------------------------------------------------- bloques reutilizables
BUSCADOR = f'''<form class="buscador" role="search" data-buscador-rapido>
  <label>{icono("buscar")}<span class="sr-only">Busca un producto o servicio</span><input type="search" name="q" placeholder="¿Qué necesitas? Ej. contadora, banquetes, promocionales" autocomplete="off"></label>
  <button class="boton boton--cta" type="submit">Buscar</button>
</form>'''

AFILIATE = f'''<section class="afiliate" id="afiliate" aria-labelledby="afiliate-t">
  <div class="contenedor afiliate__fila">
    <div class="afiliate__texto">
      <p class="antetitulo">Afiliación</p>
      <h2 id="afiliate-t">Únete a la red de mujeres empresarias más antigua de México</h2>
      <p>Más de <span data-cifra="anios"></span> años de historia nacional, presencia en 120 países con la FCEM y una comunidad local que hace negocios entre sí.</p>
      <ul class="afiliate__beneficios">
        <li>{icono("red")}<span><b>Red de negocios</b> estatal, nacional e internacional</span></li>
        <li>{icono("maletin")}<span><b>Asesoría</b> legal, contable y financiera</span></li>
        <li>{icono("estrella")}<span><b>Capacitación</b> en conferencias, seminarios y talleres</span></li>
        <li>{icono("escudo")}<span><b>Representación</b> ante cámaras y gobierno</span></li>
      </ul>
    </div>
    <div class="afiliate__caja">
      <h3>Requisitos</h3>
      <ul class="lista-check" data-lista="afiliacion.requisitos"></ul>
      <dl class="afiliate__datos">
        <div><dt>Inscripción</dt><dd data-dato="afiliacion.cuotaInscripcion"></dd></div>
        <div><dt>Cuota anual</dt><dd data-dato="afiliacion.cuotaAnual"></dd></div>
        <div><dt>Respuesta</dt><dd data-dato="afiliacion.tiempoRespuesta"></dd></div>
      </dl>
      <a class="boton boton--cta" href="#" data-accion="demo" data-mensaje="La solicitud va por pasos y los documentos se suben a almacenamiento privado, no por correo.">Iniciar solicitud</a>
      <p class="afiliate__nota">{icono("candado")} Tus documentos se guardan cifrados y solo los ve el Consejo.</p>
    </div>
  </div>
</section>'''

SOCIAS_TEASER = f'''<section class="teaser-socias" data-plan-min="2" aria-labelledby="teaser-t">
  <div class="contenedor teaser-socias__fila">
    <div>
      <p class="antetitulo"><span class="etiqueta-plan">Plan 2</span> Para asociadas</p>
      <h2 id="teaser-t">Tu ficha, tu membresía y tus contactos, desde el celular</h2>
      <p>Actualiza tu información cuando quieras, consulta tu cuota y mira cuántas personas encontraron tu empresa en el directorio.</p>
    </div>
    <a class="boton boton--cta" href="{{SOCIAS}}">{icono("candado")}Entrar al área de asociadas</a>
  </div>
</section>'''

EVENTOS = f'''<section class="proximos" data-plan-min="3" aria-labelledby="eventos-t">
  <div class="contenedor">
    <div class="seccion-cabeza"><p class="antetitulo"><span class="etiqueta-plan">Plan 3</span> Agenda</p><h2 id="eventos-t">Próximos eventos</h2></div>
    <ul class="eventos-lista" data-eventos="3"></ul>
    <a class="enlace-flecha" href="{{EVENTOS}}">Ver calendario completo {icono("flecha")}</a>
  </div>
</section>'''

NOTICIAS = f'''<section class="noticias" id="noticias" aria-labelledby="noticias-t">
  <div class="contenedor">
    <div class="seccion-cabeza"><p class="antetitulo">Sala de prensa</p><h2 id="noticias-t">Noticias del capítulo</h2></div>
    <ul class="noticias__lista">
      <li><article><span class="pendiente">Nota de ejemplo</span><h3>Aquí se publica la noticia más reciente del Consejo</h3><p>Las notas se capturan desde el panel y alimentan Google y las redes sociales.</p></article></li>
      <li><article><span class="pendiente">Nota de ejemplo</span><h3>Crónica del último evento con galería de fotos</h3><p>Cada nota queda con fecha, autora y etiquetas para que la prensa la encuentre.</p></article></li>
      <li><article><span class="pendiente">Nota de ejemplo</span><h3>Logros de una asociada</h3><p>Espacio para reconocer a las socias y dar visibilidad a sus empresas.</p></article></li>
    </ul>
  </div>
</section>'''

CONSEJO = '''<section class="consejo" id="nosotras" aria-labelledby="consejo-t">
  <div class="contenedor">
    <div class="seccion-cabeza"><p class="antetitulo">Consejo Directivo 2025-2028</p><h2 id="consejo-t">Quiénes lideran el capítulo</h2></div>
    <ul class="consejo__lista" data-consejo></ul>
  </div>
</section>'''

VIDEOS = '''<section class="videos" aria-labelledby="videos-t">
  <div class="contenedor">
    <div class="seccion-cabeza"><p class="antetitulo">Empresarias con propósito</p><h2 id="videos-t">Historias de nuestras asociadas</h2></div>
    <ul class="videos__lista" data-videos="6"></ul>
  </div>
</section>'''

FAQ = '''<section class="preguntas" aria-labelledby="faq-t">
  <div class="contenedor faq">
    <div class="seccion-cabeza"><p class="antetitulo">Preguntas frecuentes</p><h2 id="faq-t">Lo que más nos preguntan</h2></div>
    <details><summary>¿Cuánto cuesta afiliarme?</summary><p>Inscripción: <span data-dato="afiliacion.cuotaInscripcion"></span>. Cuota anual: <span data-dato="afiliacion.cuotaAnual"></span>.</p></details>
    <details><summary>¿Necesito tener empleados?</summary><p>Sí, por lo menos una persona en nómina con prestaciones de ley.</p></details>
    <details><summary>¿Cómo aparezco en el directorio?</summary><p>Al ser aceptada, tu ficha se publica y puedes actualizarla desde el área de asociadas.</p></details>
    <details><summary>¿Puedo participar si mi empresa está fuera de Mérida?</summary><p>Sí, el capítulo reúne a empresarias de todo Yucatán.</p></details>
  </div>
</section>'''


def comun(bloque, p_socias, p_eventos):
    return bloque.replace("{SOCIAS}", p_socias).replace("{EVENTOS}", p_eventos)


# ---------------------------------------------------------------- portadas por tema
def portada_institucional():
    return f'''
<section class="portada" aria-labelledby="portada-t">
  <div class="contenedor portada__fila">
    <div class="portada__texto">
      <p class="antetitulo">Asociación Mexicana de Mujeres Empresarias · Yucatán</p>
      <h1 id="portada-t">Empresarias que hacen crecer Yucatán</h1>
      <p class="portada__bajada">Encuentra proveedoras de confianza entre las empresas de nuestras asociadas, o súmate a la red.</p>
      {BUSCADOR}
      <ul class="portada__atajos" aria-label="Búsquedas frecuentes">
        <li><a href="directorio.html?giro=profesional">Contabilidad</a></li><li><a href="directorio.html?giro=eventos">Banquetes</a></li><li><a href="directorio.html?giro=salud">Salud</a></li><li><a href="directorio.html?giro=comercio">Promocionales</a></li>
      </ul>
    </div>
    <figure class="portada__foto"><img src="../assets/fotos/amexme-somos-2025.webp" alt="Integrantes del Consejo Directivo de AMEXME Yucatán" width="1600" height="1067" fetchpriority="high"></figure>
  </div>
</section>
<section class="cifras-banda" aria-label="AMEXME en cifras">
  <div class="contenedor">
    <ul class="cifras">
      <li><b data-cifra="socias"></b><span>asociadas en el directorio</span></li>
      <li><b data-cifra="giros"></b><span>giros de negocio</span></li>
      <li><b data-cifra="anios"></b><span>años de AMEXME en México</span></li>
      <li><b>120</b><span>países en la red FCEM</span></li>
    </ul>
    <p class="cifras-nota">Cifras calculadas del padrón y del calendario. En la maqueta: muestra de 26 asociadas.</p>
  </div>
</section>
<section class="giros-seccion" aria-labelledby="giros-t">
  <div class="contenedor">
    <div class="seccion-cabeza"><p class="antetitulo">Directorio</p><h2 id="giros-t">Busca por giro</h2></div>
    <ul class="giros" data-giros-lista></ul>
  </div>
</section>
<section class="destacadas" aria-labelledby="dest-t">
  <div class="contenedor">
    <div class="seccion-cabeza"><p class="antetitulo">Asociadas</p><h2 id="dest-t">Empresas de nuestra red</h2></div>
    <ul class="resultados" data-destacadas="6"></ul>
    <a class="enlace-flecha" href="directorio.html">Ver directorio completo {icono("flecha")}</a>
  </div>
</section>
{comun(EVENTOS, "../socias.html", "../eventos.html")}
{AFILIATE}
{comun(SOCIAS_TEASER, "../socias.html", "../eventos.html")}
{NOTICIAS}
{CONSEJO}
{FAQ}'''


def portada_editorial():
    return f'''
<section class="portada" aria-labelledby="portada-t">
  <img class="portada__fondo" src="../assets/fotos/DSC09621-wide.webp" alt="" fetchpriority="high">
  <div class="contenedor portada__texto">
    <p class="antetitulo">AMEXME · Capítulo Yucatán</p>
    <h1 id="portada-t">Solas invisibles.<br>Unidas invencibles.</h1>
    <p class="portada__bajada">Mujeres que dirigen empresas en Yucatán y crecen juntas desde una red presente en 120 países.</p>
    <div class="portada__botones"><a class="boton boton--cta" href="#afiliate">Quiero afiliarme</a><a class="boton boton--banda" href="directorio.html">Conoce sus empresas</a></div>
  </div>
</section>
{VIDEOS}
<section class="directorio-banda" aria-labelledby="dirb-t">
  <div class="contenedor directorio-banda__fila">
    <div><p class="antetitulo">Directorio de asociadas</p><h2 id="dirb-t">Contrata a una empresaria</h2><p>Busca por producto, servicio o nombre. Cada empresa tiene su propia página.</p></div>
    {BUSCADOR}
  </div>
</section>
<section class="destacadas" aria-labelledby="dest-t">
  <div class="contenedor">
    <div class="seccion-cabeza"><p class="antetitulo">En portada</p><h2 id="dest-t">Empresas de nuestras asociadas</h2></div>
    <ul class="resultados" data-destacadas="4"></ul>
    <a class="enlace-flecha" href="directorio.html">Ver las <span data-cifra="socias"></span> asociadas {icono("flecha")}</a>
  </div>
</section>
{comun(EVENTOS, "../socias.html", "../eventos.html")}
<section class="historia" aria-labelledby="historia-t">
  <div class="contenedor">
    <div class="seccion-cabeza"><p class="antetitulo">Nuestra historia</p><h2 id="historia-t">Ochenta años de mujeres al frente</h2></div>
    <ol class="linea">
      <li><b>1945</b><span>Yvonne Foinant funda la FCEM en Francia para apoyar a las mujeres que quedaron al frente de las empresas tras la guerra.</span></li>
      <li><b>1965</b><span>Nace AMEXME en la Ciudad de México con 20 socias.</span></li>
      <li><b><span class="pendiente">Año</span></b><span>Se funda el Capítulo Yucatán. <span class="pendiente">Fecha por confirmar</span></span></li>
      <li><b>2025</b><span>Toma protesta el Consejo Directivo 2025-2028.</span></li>
    </ol>
  </div>
</section>
{AFILIATE}
{comun(SOCIAS_TEASER, "../socias.html", "../eventos.html")}
{CONSEJO}
{NOTICIAS}
{FAQ}'''


def portada_comunidad():
    return f'''
<section class="portada" aria-labelledby="portada-t">
  <div class="contenedor portada__texto">
    <h1 id="portada-t">Encuentra a la empresaria que necesitas</h1>
    <p class="portada__bajada"><span data-cifra="socias"></span> empresas de mujeres yucatecas, listas para atenderte.</p>
    {BUSCADOR}
    <ul class="giros giros--chips" data-giros-lista></ul>
  </div>
</section>
<section class="como" aria-labelledby="como-t">
  <div class="contenedor">
    <h2 id="como-t" class="sr-only">Cómo funciona</h2>
    <ol class="pasos">
      <li>{icono("buscar")}<b>Busca</b><span>por servicio, producto o nombre</span></li>
      <li>{icono("whatsapp")}<b>Contacta</b><span>directo por WhatsApp, llamada o correo</span></li>
      <li>{icono("red")}<b>Haz negocio</b><span>con empresas respaldadas por AMEXME</span></li>
    </ol>
  </div>
</section>
<section class="destacadas" aria-labelledby="dest-t">
  <div class="contenedor">
    <div class="seccion-cabeza seccion-cabeza--fila"><h2 id="dest-t">Recién actualizadas</h2><a class="enlace-flecha" href="directorio.html">Ver todas {icono("flecha")}</a></div>
    <ul class="resultados" data-destacadas="8"></ul>
  </div>
</section>
<section class="panel-socia" data-plan-min="2" aria-labelledby="panel-t">
  <div class="contenedor panel-socia__fila">
    <div class="panel-socia__texto">
      <p class="antetitulo"><span class="etiqueta-plan">Plan 2</span> Para asociadas</p>
      <h2 id="panel-t">Mira cuánto negocio te trae el directorio</h2>
      <p>Cada mes ves cuántas personas abrieron tu ficha y cuántas te escribieron. Tu cuota se justifica sola.</p>
      <a class="boton boton--cta" href="../socias.html">{icono("candado")}Entrar al área de asociadas</a>
    </div>
    <div class="panel-socia__tarjeta" aria-label="Ejemplo de reporte mensual">
      <span class="pendiente">Datos de ejemplo</span>
      <ul class="cifras"><li><b>48</b><span>visitas a tu ficha</span></li><li><b>11</b><span>contactos por WhatsApp</span></li><li><b>3</b><span>llamadas</span></li></ul>
    </div>
  </div>
</section>
{comun(EVENTOS, "../socias.html", "../eventos.html")}
{AFILIATE}
{VIDEOS}
{CONSEJO}
{NOTICIAS}
{FAQ}'''


PORTADAS = {"institucional": portada_institucional, "editorial": portada_editorial, "comunidad": portada_comunidad}


def directorio_main():
    return f'''
<section class="directorio-pagina" id="directorio">
  <div class="contenedor">
    <div id="vista-lista">
      <div class="seccion-cabeza"><p class="antetitulo">Directorio de asociadas</p><h1>Empresas de mujeres en Yucatán</h1><p>Busca por servicio, producto, giro o nombre. Contacta directo a cada empresaria.</p></div>
      <div class="buscador"><label>{icono("buscar")}<span class="sr-only">Buscar en el directorio</span><input id="buscar-socia" type="search" placeholder="Ej. contabilidad, pasteles, fajas, oficinas" autocomplete="off"></label></div>
      <ul class="chips" id="filtro-giros" aria-label="Filtrar por giro"></ul>
      <p class="conteo" id="conteo" role="status" aria-live="polite"></p>
      <ul class="resultados" id="resultados"></ul>
    </div>
    <div id="vista-ficha" hidden></div>
  </div>
</section>'''


def pagina_tema(t):
    etiqueta, nombre = TEMAS[t]
    head = cabeza(f"AMEXME Yucatán · Tema {nombre} (maqueta)",
                  "Directorio de empresas de mujeres en Yucatán y afiliación a AMEXME Capítulo Yucatán.",
                  CSS_TEMA(t, "../"))
    cuerpo = lambda main, actual: f'''{head}
<body data-raiz="../" data-tema="{t}">
<a class="saltar" href="#contenido">Saltar al contenido</a>
{banda(f"{etiqueta}: {nombre}", "../index.html")}
{barra_util("../socias.html")}
{cabecera("", actual)}
<main id="contenido">{main}</main>
{pie("")}
{scripts("../")}
</body>
</html>
'''
    d = RAIZ / t
    d.mkdir(parents=True, exist_ok=True)
    (d / "index.html").write_text(cuerpo(PORTADAS[t](), ""), encoding="utf-8")
    (d / "directorio.html").write_text(cuerpo(directorio_main(), "directorio"), encoding="utf-8")


# ---------------------------------------------------------------- páginas de plan (compartidas)
TEMA_DINAMICO = ('<script>(function(){var t=new URLSearchParams(location.search).get("tema");try{t=t||localStorage.getItem("ax.tema")}catch(e){}'
                 't=["institucional","editorial","comunidad"].indexOf(t)>=0?t:"institucional";'
                 'document.write(\'<link rel="stylesheet" href="\'+t+\'/tema.css">\');document.documentElement.dataset.tema=t;})();</script>')

CSS_PLAN = ["compartido/marca.css", "compartido/semantico.css", "compartido/base.css", "compartido/planes.css"]


def pagina_socias():
    main = f'''
<section class="area" aria-labelledby="area-t">
  <div class="contenedor">
    <div class="area__aviso" data-solo-plan1><span class="etiqueta-plan">Plan 1</span> El área de asociadas no está incluida en el Plan 1. Cambia a Plan 2 o 3 en la banda superior para verla.</div>
    <div class="area__fila" data-plan-min="2">
      <nav class="area__menu" aria-label="Área de asociadas">
        <p class="area__usuaria">{icono("usuaria")}<span><b>Madeline Capetillo</b><small>Mariscos MACA · <span class="pendiente">Socia de ejemplo</span></small></span></p>
        <ul>
          <li><a href="#ficha" aria-current="page">{icono("documento")}Mi ficha</a></li>
          <li><a href="#membresia">{icono("pago")}Mi membresía</a></li>
          <li><a href="#contactos">{icono("grafica")}Mis contactos</a></li>
          <li data-plan-min="3"><a href="#mis-eventos">{icono("calendario")}Mis eventos</a></li>
          <li><a href="#ofertas">{icono("etiqueta")}Ofertas entre socias</a></li>
          <li><a href="#documentos">{icono("candado")}Documentos del capítulo</a></li>
        </ul>
      </nav>
      <div class="area__contenido">
        <h1 id="area-t">Hola, Madeline</h1>
        <ul class="tarjetas-resumen">
          <li id="membresia"><span>Membresía</span><b class="estado-ok">Vigente</b><small>Renueva: <span data-dato="afiliacion.cuotaAnual"></span></small>
            <a class="boton boton--cta" href="#" data-plan-min="3" data-accion="demo" data-mensaje="Pago con tarjeta u OXXO; el recibo llega por correo y WhatsApp.">Pagar cuota en línea</a></li>
          <li id="contactos"><span>Este mes</span><b>48 visitas · 11 contactos</b><small><span class="pendiente">Datos de ejemplo</span></small></li>
          <li><span>Tu ficha</span><b>80% completa</b><small>Agrega tu sitio web para llegar al 100%</small></li>
        </ul>
        <section class="editor" id="ficha" aria-labelledby="editor-t">
          <h2 id="editor-t">Mi ficha del directorio</h2>
          <p>Funciona desde el celular. Los cambios se publican al instante y Google los actualiza.</p>
          <form class="formulario" onsubmit="return false">
            <label>Empresa<input type="text" value="Mariscos MACA"></label>
            <label>Giro<select><option>Alimentos y bebidas</option><option>Comercio y servicios</option></select></label>
            <label>Descripción<textarea rows="3">Comercializadora de mariscos para restaurantes y particulares.</textarea></label>
            <label>Productos y servicios<input type="text" value="Mariscos, Distribución"></label>
            <div class="formulario__fila"><label>WhatsApp<input type="tel" placeholder="999 000 0000"></label><label>Sitio web<input type="url" placeholder="https://"></label></div>
            <label>Logo<input type="file" accept="image/*"></label>
            <button class="boton boton--cta" type="button" data-accion="demo" data-mensaje="Ficha guardada (demostración).">Guardar cambios</button>
          </form>
        </section>
        <section id="mis-eventos" data-plan-min="3" aria-labelledby="mev-t"><h2 id="mev-t"><span class="etiqueta-plan">Plan 3</span> Mis eventos</h2><ul class="eventos-lista" data-eventos="2"></ul></section>
        <section id="ofertas" aria-labelledby="of-t"><h2 id="of-t">Ofertas entre socias</h2><p><span class="pendiente">Sección de ejemplo</span> Descuentos y requerimientos de compra publicados por otras asociadas.</p></section>
        <section id="documentos" aria-labelledby="doc-t"><h2 id="doc-t">Documentos del capítulo</h2><p>Estatutos, actas y presentaciones del Consejo. <span class="pendiente">Documentos por cargar</span></p></section>
      </div>
    </div>
    <section class="consejo-panel" data-plan-min="3" aria-labelledby="cp-t">
      <h2 id="cp-t"><span class="etiqueta-plan">Plan 3</span> Vista del Consejo</h2>
      <ul class="tarjetas-resumen">
        <li><span>Solicitudes</span><b>3 en revisión</b><small><span class="pendiente">Ejemplo</span></small></li>
        <li><span>Cuotas</span><b>Al corriente / vencidas</b><small>Recordatorio automático por WhatsApp</small></li>
        <li><span>Próximo evento</span><b>Registro y asistencia</b><small>Lista exportable y constancias</small></li>
      </ul>
    </section>
  </div>
</section>'''
    return main


def pagina_eventos():
    return f'''
<section class="area" aria-labelledby="ev-t">
  <div class="contenedor">
    <div class="area__aviso" data-solo-plan12><span class="etiqueta-plan">Plan 3</span> El calendario con registro y pago es parte del Plan 3. Cámbialo en la banda superior para verlo.</div>
    <div data-plan-min="3">
      <div class="seccion-cabeza"><p class="antetitulo">Agenda del capítulo</p><h1 id="ev-t">Calendario de eventos</h1><p>Las cifras de eventos del sitio se calculan de este calendario: hoy hay <b data-cifra="eventos"></b> eventos cargados.</p></div>
      <div class="eventos-fila">
        <ul class="eventos-lista" data-eventos="10"></ul>
        <aside class="registro" aria-labelledby="reg-t">
          <h2 id="reg-t">Registro</h2>
          <ol class="pasos-registro"><li>Elige el evento</li><li>Regístrate como socia o invitada</li><li>Paga en línea si tiene costo</li><li>Recibe tu acceso y recordatorio por WhatsApp</li></ol>
          <p class="nota">Después del evento: lista de asistencia, constancias y galería.</p>
        </aside>
      </div>
    </div>
  </div>
</section>'''


def pagina_plan(nombre, titulo, main):
    head = cabeza(f"AMEXME Yucatán · {titulo} (maqueta)", titulo, CSS_PLAN, TEMA_DINAMICO)
    html = f'''{head}
<body data-raiz="" data-ficha="institucional/directorio.html">
<a class="saltar" href="#contenido">Saltar al contenido</a>
{banda(titulo, "index.html")}
{barra_util("socias.html")}
{cabecera("institucional/")}
<main id="contenido">{main}</main>
{pie("institucional/")}
{scripts("")}
<script>(function(){{var t=document.documentElement.dataset.tema;document.querySelectorAll('a[href^="institucional/"]').forEach(function(a){{a.setAttribute("href",a.getAttribute("href").replace("institucional/",t+"/"));}});}})();</script>
</body>
</html>
'''
    (RAIZ / nombre).write_text(html, encoding="utf-8")


if __name__ == "__main__":
    for t in TEMAS:
        pagina_tema(t)
    pagina_plan("socias.html", "Área de asociadas", pagina_socias())
    pagina_plan("eventos.html", "Calendario de eventos", pagina_eventos())
    print("Páginas generadas en", RAIZ)
