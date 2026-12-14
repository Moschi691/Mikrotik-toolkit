// ============================================================================
// item_preprocess.js
// Preprocesamiento JavaScript (ES5 / Duktape) para el Item Prototype
// `mikrotik.wan.route.status[{#NEXTHOP}]` en Zabbix.
//
// Zabbix sustituye la macro {#NEXTHOP} al instanciar el prototipo.
// Devuelve "1" si la ruta recursiva esta activa o "0" si esta caida.
// ============================================================================

var NEXTHOP = '{#NEXTHOP}';

var data;
try {
  data = JSON.parse(value);
} catch (e) {
  throw 'JSON invalido recibido del MikroTik: ' + e;
}

if (!Array.isArray(data)) {
  throw 'Se esperaba un array JSON de rutas WAN';
}

for (var i = 0; i < data.length; i++) {
  var r = data[i];
  if (r && String(r.nexthop) === NEXTHOP) {
    var s = parseInt(r.status, 10);
    if (s !== 0 && s !== 1) {
      throw 'Estado invalido para ' + NEXTHOP + ': ' + r.status;
    }
    return String(s);
  }
}

throw 'Nexthop ' + NEXTHOP + ' no presente en el payload';
