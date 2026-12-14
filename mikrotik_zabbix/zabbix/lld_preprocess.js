// ============================================================================
// lld_preprocess.js
// Preprocesamiento JavaScript (ES5 / Duktape) para la Discovery Rule (LLD)
// en Zabbix.
//
// Entrada esperada en `value`:
//   [{"nexthop":"192.0.2.1","wan":"WAN 1","status":1},
//    {"nexthop":"192.0.2.2","wan":"WAN 2","status":1},
//    {"nexthop":"198.51.100.1","wan":"WAN 3","status":0},
//    {"nexthop":"198.51.100.2","wan":"WAN 4"}]
//
// Salida generada para Zabbix LLD:
//   [{"{#NEXTHOP}":"192.0.2.1","{#WAN.NAME}":"WAN 1"}, ...]
// ============================================================================

var data;
try {
  data = JSON.parse(value);
} catch (e) {
  throw 'JSON invalido recibido del MikroTik: ' + e;
}

if (!Array.isArray(data)) {
  throw 'Se esperaba un array JSON de rutas WAN';
}

var lld = [];
for (var i = 0; i < data.length; i++) {
  var r = data[i];
  if (!r || r.nexthop === undefined || r.nexthop === null || r.nexthop === '') {
    continue;
  }
  lld.push({
    '{#NEXTHOP}': String(r.nexthop),
    '{#WAN.NAME}': (r.wan !== undefined && r.wan !== null) ? String(r.wan) : String(r.nexthop)
  });
}

return JSON.stringify(lld);
