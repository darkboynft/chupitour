/**
 * Chupitour: backend en Google Apps Script (va dentro de una Google Sheet).
 *
 * 1. Pega este archivo en Extensiones -> Apps Script.
 * 2. Ejecuta una vez la función `instalar`: crea las pestañas "Datos" y "Lugares" con tu colección.
 * 3. En Configuración del proyecto -> Propiedades del script, crea la propiedad CLAVE con tu contraseña.
 * 4. Implementar -> Nueva implementación -> Aplicación web (Ejecutar como: Yo. Acceso: Cualquier usuario).
 * 5. Pega la URL que termina en /exec en js/config.js.
 */

// Vacío si el script está dentro de la hoja. Si es un proyecto aparte, pon aquí el ID de la hoja.
const ID_HOJA = "";
const HOJA_DATOS = "Datos";
const HOJA_LUGARES = "Lugares";

// Colección inicial. Solo se escribe si las pestañas están vacías: nunca pisa tus cambios.
const INICIAL = {"counts":{"lugar__alemania__stuttgart":1,"lugar__alemania__berlin":1,"lugar__ecuador__islas-galapagos":1,"lugar__ecuador__ecuador-sin-concretar":1,"galicia__coruna-a__ferrol__1215036":1,"galicia__coruna-a__santiago-de-compostela__1215078":1,"galicia__coruna-a__coruna-a__1215030":1,"especial__finisterre-cabo-fisterra":1,"pais-vasco__araba-alava__vitoria-gasteiz__1601059":1,"comunidad-valenciana__alicante-alacant__alacant-alicante__1003014":1,"comunidad-valenciana__alicante-alacant__benidorm__1003031":1,"especial__desierto-de-tabernas":1,"andalucia__almeria__almeria__104013":1,"sinconcretar__andalucia":2,"sinconcretar__principado-de-asturias":3,"principado-de-asturias__asturias__oviedo__333044":1,"extremadura__badajoz__badajoz__1106015":1,"extremadura__badajoz__olivenza__1106095":1,"extremadura__badajoz__merida__1106083":1,"pais-vasco__gipuzkoa__donostia-san-sebastian__1620069":1,"extremadura__caceres__caceres__1110037":1,"extremadura__caceres__trujillo__1110195":2,"andalucia__cadiz__rota__111030":3,"andalucia__cadiz__cadiz__111012":3,"andalucia__cadiz__chipiona__111016":1,"especial__zahara-de-los-atunes-pedania-de-barbate":2,"andalucia__cadiz__sanlucar-de-barrameda__111032":1,"andalucia__cadiz__zahara__111042":1,"andalucia__cadiz__arcos-de-la-frontera__111006":1,"andalucia__cadiz__tarifa__111035":1,"especial__ruta-del-toro-ubicacion-a-confirmar":1,"andalucia__cadiz__medina-sidonia__111023":1,"andalucia__cadiz__setenil-de-las-bodegas__111034":1,"especial__cueva-del-soplao":1,"especial__liebana-potes":1,"cantabria__cantabria__suances__639085":1,"cantabria__cantabria__santander__639075":2,"especial__cuevas-de-altamira-santillana-del-mar":1,"cantabria__cantabria__torrelavega__639087":1,"cantabria__cantabria__potes__639055":1,"cantabria__cantabria__santillana-del-mar__639076":2,"cantabria__cantabria__lierganes__639037":1,"cantabria__cantabria__vega-de-pas__639097":1,"especial__picos-de-europa-lagos-de-covadonga":1,"cantabria__cantabria__comillas__639024":1,"andalucia__cordoba__cordoba__114021":1,"sinconcretar__galicia":1,"andalucia__granada__granada__118087":4,"especial__alhambra-de-granada":1,"andalucia__huelva__aracena__121007":1,"lugar__espana__menorca":2,"lugar__espana__mallorca":2,"lugar__espana__tenerife":1,"andalucia__jaen__baeza__123009":1,"andalucia__jaen__ubeda__123092":1,"la-rioja__rioja-la__logrono__1726089":1,"galicia__lugo__lugo__1227028":1,"comunidad-de-madrid__madrid__madrid__1328079":8,"comunidad-de-madrid__madrid__alcala-de-henares__1328005":1,"andalucia__malaga__malaga__129067":2,"andalucia__malaga__nerja__129075":1,"andalucia__malaga__ronda__129084":2,"andalucia__malaga__frigiliana__129053":1,"lugar__espana__puerto-de-mazarron":1,"lugar__espana__ciudad-encantada-de-bolnuevo":1,"region-de-murcia__murcia__caravaca-de-la-cruz__1430015":1,"region-de-murcia__murcia__cartagena__1430016":1,"comunidad-foral-de-navarra__navarra__pamplona-iruna__1531201":1,"galicia__ourense__ourense__1232054":2,"galicia__pontevedra__vigo__1236057":1,"galicia__pontevedra__silleda__1236052":1,"castilla-y-leon__segovia__segovia__740194":2,"castilla-la-mancha__toledo__toledo__845168":2,"comunidad-valenciana__valencia-valencia__valencia__1046250":1,"pais-vasco__bizkaia__portugalete__1648078":1,"pais-vasco__bizkaia__bilbao__1648020":2,"castilla-y-leon__zamora__zamora__749275":1,"cataluna__barcelona__barcelona__908019":5,"principado-de-asturias__asturias__llanes__333036":1,"principado-de-asturias__asturias__gijon__333024":1,"castilla-y-leon__zamora__puebla-de-sanabria__749166":1,"lugar__francia__paris":1,"lugar__holanda__holanda-sin-concretar":1,"lugar__italia__roma":3,"lugar__italia__genova":1,"lugar__italia__milan":1,"lugar__italia__florencia":2,"lugar__italia__pisa":2,"lugar__italia__italia-sin-concretar":1,"lugar__mexico__chichen-itza":1,"lugar__monaco__monaco-sin-concretar":1,"lugar__panama__panama-sin-concretar":1,"lugar__peru__machu-picchu":2,"lugar__polonia__cracovia":1,"lugar__polonia__polonia-sin-concretar":2,"lugar__portugal__algarve-sin-concretar":1,"portugal__continente__aveiro__aveiro__0105":1,"portugal__continente__beja__mertola__0209":1,"portugal__continente__coimbra__coimbra__0603":1,"lugar__portugal__madeira":1,"portugal__continente__leiria__obidos__1012":2,"portugal__continente__viana-do-castelo__valenca__1608":1,"lugar__reino-unido__cardiff":1,"lugar__reino-unido__gibraltar":1,"lugar__reino-unido__londres":2,"lugar__reino-unido__kent-sin-concretar":1,"lugar__republica-checa__republica-checa-sin-concretar":1,"lugar__san-marino__san-marino-sin-concretar":1,"lugar__suiza__suiza-sin-concretar":1},"lugares":[{"id":"lugar__alemania__stuttgart","pais":"Alemania","region":"Baden-Wurtemberg","nombre":"Stuttgart","lat":48.77845,"lon":9.18001},{"id":"lugar__alemania__berlin","pais":"Alemania","region":"Berlín","nombre":"Berlín","lat":52.51739,"lon":13.39513},{"id":"lugar__ecuador__islas-galapagos","pais":"Ecuador","region":"Islas Galápagos","nombre":"Islas Galápagos","lat":-0.62882,"lon":-90.36388},{"id":"lugar__ecuador__ecuador-sin-concretar","pais":"Ecuador","region":"General","nombre":"Ecuador (sin concretar)","lat":"","lon":""},{"id":"lugar__espana__menorca","pais":"España","region":"Islas Baleares","nombre":"Menorca","lat":39.94926,"lon":4.04996},{"id":"lugar__espana__mallorca","pais":"España","region":"Islas Baleares","nombre":"Mallorca","lat":39.61343,"lon":2.88292},{"id":"lugar__espana__tenerife","pais":"España","region":"Islas Canarias","nombre":"Tenerife","lat":28.29358,"lon":-16.62145},{"id":"lugar__espana__puerto-de-mazarron","pais":"España","region":"Murcia","nombre":"Puerto de Mazarrón","lat":37.56601,"lon":-1.2663},{"id":"lugar__espana__ciudad-encantada-de-bolnuevo","pais":"España","region":"Murcia","nombre":"Ciudad Encantada de Bolnuevo","lat":37.56567,"lon":-1.3067},{"id":"lugar__francia__paris","pais":"Francia","region":"Paris","nombre":"Paris","lat":48.85889,"lon":2.32004},{"id":"lugar__holanda__holanda-sin-concretar","pais":"Holanda","region":"General","nombre":"Holanda (sin concretar)","lat":"","lon":""},{"id":"lugar__italia__roma","pais":"Italia","region":"Lacio","nombre":"Roma","lat":41.89332,"lon":12.48293},{"id":"lugar__italia__genova","pais":"Italia","region":"Liguria","nombre":"Génova","lat":44.40726,"lon":8.93386},{"id":"lugar__italia__milan","pais":"Italia","region":"Lombardía","nombre":"Milán","lat":45.46419,"lon":9.18963},{"id":"lugar__italia__florencia","pais":"Italia","region":"Toscana","nombre":"Florencia","lat":43.7698,"lon":11.25564},{"id":"lugar__italia__pisa","pais":"Italia","region":"Toscana","nombre":"Pisa","lat":43.47147,"lon":10.67979},{"id":"lugar__italia__italia-sin-concretar","pais":"Italia","region":"General","nombre":"Italia (sin concretar)","lat":"","lon":""},{"id":"lugar__mexico__chichen-itza","pais":"México","region":"Yucatán","nombre":"Chichén Itzá","lat":20.68288,"lon":-88.56872},{"id":"lugar__monaco__monaco-sin-concretar","pais":"Mónaco","region":"General","nombre":"Mónaco (sin concretar)","lat":"","lon":""},{"id":"lugar__panama__panama-sin-concretar","pais":"Panamá","region":"General","nombre":"Panamá (sin concretar)","lat":"","lon":""},{"id":"lugar__peru__machu-picchu","pais":"Perú","region":"Cusco","nombre":"Machu Picchu","lat":-13.16434,"lon":-72.54501},{"id":"lugar__polonia__cracovia","pais":"Polonia","region":"Pequeña Polonia","nombre":"Cracovia","lat":50.04694,"lon":19.99715},{"id":"lugar__polonia__polonia-sin-concretar","pais":"Polonia","region":"General","nombre":"Polonia (sin concretar)","lat":"","lon":""},{"id":"lugar__portugal__algarve-sin-concretar","pais":"Portugal","region":"Algarve","nombre":"Algarve (sin concretar)","lat":"","lon":""},{"id":"lugar__portugal__madeira","pais":"Portugal","region":"Madeira","nombre":"Madeira","lat":32.75175,"lon":-16.98175},{"id":"lugar__reino-unido__cardiff","pais":"Reino Unido","region":"Gales","nombre":"Cardiff","lat":51.48165,"lon":-3.17919},{"id":"lugar__reino-unido__gibraltar","pais":"Reino Unido","region":"Gibraltar","nombre":"Gibraltar","lat":36.1408,"lon":-5.3536},{"id":"lugar__reino-unido__londres","pais":"Reino Unido","region":"Inglaterra","nombre":"Londres","lat":51.50745,"lon":-0.12777},{"id":"lugar__reino-unido__kent-sin-concretar","pais":"Reino Unido","region":"Kent","nombre":"Kent (sin concretar)","lat":"","lon":""},{"id":"lugar__republica-checa__republica-checa-sin-concretar","pais":"República Checa","region":"General","nombre":"República Checa (sin concretar)","lat":"","lon":""},{"id":"lugar__san-marino__san-marino-sin-concretar","pais":"San Marino","region":"General","nombre":"San Marino (sin concretar)","lat":"","lon":""},{"id":"lugar__suiza__suiza-sin-concretar","pais":"Suiza","region":"General","nombre":"Suiza (sin concretar)","lat":"","lon":""}]};

function instalar() {
  const datos = hoja_(HOJA_DATOS, ["id", "cantidad", "actualizado"]);
  const lugares = hoja_(HOJA_LUGARES, ["id", "pais", "region", "nombre", "lat", "lon"]);
  if (datos.getLastRow() === 1) {
    const ahora = new Date();
    const filas = Object.keys(INICIAL.counts).map(id => [id, INICIAL.counts[id], ahora]);
    datos.getRange(2, 1, filas.length, 3).setValues(filas);
  }
  if (lugares.getLastRow() === 1) {
    const filas = INICIAL.lugares.map(l => [l.id, l.pais, l.region, l.nombre, l.lat, l.lon]);
    lugares.getRange(2, 1, filas.length, 6).setValues(filas);
  }
}

function libro_() {
  return ID_HOJA ? SpreadsheetApp.openById(ID_HOJA) : SpreadsheetApp.getActiveSpreadsheet();
}

function hoja_(nombre, cabecera) {
  const ss = libro_();
  let hoja = ss.getSheetByName(nombre);
  if (!hoja) {
    hoja = ss.insertSheet(nombre);
    hoja.appendRow(cabecera);
  }
  return hoja;
}

function filas_(nombre) {
  const hoja = libro_().getSheetByName(nombre);
  return hoja ? hoja.getDataRange().getValues().slice(1) : [];
}

function doGet() {
  const counts = {};
  filas_(HOJA_DATOS).forEach(f => { if (f[0]) counts[f[0]] = f[1]; });
  const lugares = filas_(HOJA_LUGARES).filter(f => f[0]).map(f => ({
    id: f[0], pais: f[1], region: f[2], nombre: f[3], lat: f[4], lon: f[5]
  }));
  return json_({ counts: counts, lugares: lugares });
}

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: "Petición inválida." });
  }

  const clave = PropertiesService.getScriptProperties().getProperty("CLAVE");
  if (!clave) return json_({ ok: false, error: "Falta crear la propiedad CLAVE en el Apps Script." });
  if (body.clave !== clave) return json_({ ok: false, error: "Contraseña incorrecta." });
  if (body.accion === "comprobar") return json_({ ok: true });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const cantidad = Math.max(0, parseInt(body.cantidad, 10) || 0);

    if (body.accion === "anadir_lugar") {
      const pais = texto_(body.pais);
      const nombre = texto_(body.nombre);
      if (!pais || !nombre) return json_({ ok: false, error: "Falta el país o el nombre." });
      const id = "lugar__" + slug_(pais) + "__" + slug_(nombre);
      const hoja = hoja_(HOJA_LUGARES, ["id", "pais", "region", "nombre", "lat", "lon"]);
      if (!filas_(HOJA_LUGARES).some(f => f[0] === id)) {
        hoja.appendRow([id, pais, texto_(body.region), nombre, numero_(body.lat), numero_(body.lon)]);
      }
      guardar_(id, cantidad);
      return json_({ ok: true, id: id });
    }

    const id = texto_(body.id);
    if (!id) return json_({ ok: false, error: "Falta el id." });
    guardar_(id, cantidad);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function guardar_(id, cantidad) {
  const hoja = hoja_(HOJA_DATOS, ["id", "cantidad", "actualizado"]);
  const datos = hoja.getDataRange().getValues();
  for (let i = 1; i < datos.length; i++) {
    if (datos[i][0] === id) {
      hoja.getRange(i + 1, 2, 1, 2).setValues([[cantidad, new Date()]]);
      return;
    }
  }
  hoja.appendRow([id, cantidad, new Date()]);
}

// Evita que un texto se interprete como fórmula en la hoja.
function texto_(v) {
  return String(v || "").trim().replace(/^[=+\-@]+/, "").slice(0, 120);
}
function numero_(v) {
  return v === "" || v == null || isNaN(Number(v)) ? "" : Number(v);
}
function slug_(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
