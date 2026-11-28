// Escenario de demostración para grabar el guion del módulo Administrador
// (INFORMES-ININTI/Guion_Modulo_Administrador.html).
//
//   npm run db:demo --prefix backend                → muestra qué haría, sin cambiar nada
//   npm run db:demo --prefix backend -- --aplicar   → lo deja listo
//
// Usa la base de DATABASE_URL (la de .env, o la que se pase por variable de entorno, p. ej. la
// de Neon para el sitio en Render). Solo AGREGA datos ficticios; no borra ni cambia contraseñas.
// Es idempotente: cada elemento se crea solo si no existe, así que puede ejecutarse varias veces.
//
// Deja preparado, en el orden del guion:
//   2. Avisos sin leer en la campana del administrador.
//   3. Una solicitud de cuenta pendiente (Rosa Mamani Choque).
//   4. Una solicitud de nueva planta pendiente (de María González).
//   5. Una solicitud de mantención pendiente y una orden «por confirmar» con 2 fotos.
//   6. Verifica que haya al menos un cliente con deuda para la vista de Impagos.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { query, pool } from '../src/config/db.js';
import { enTransaccion } from '../src/shared/utils/transaccion.js';
import { digitoVerificador } from '../src/shared/utils/rut.js';
import { avisar } from '../src/modules/notificaciones/notificaciones.service.js';

const aplicar = process.argv.includes('--aplicar');
if (!process.env.DATABASE_URL) {
  console.error('Falta DATABASE_URL');
  process.exit(1);
}
const destino = new URL(process.env.DATABASE_URL);
console.log(`Base: ${destino.hostname}${destino.pathname} · ${aplicar ? 'APLICANDO cambios' : 'simulación (agrega --aplicar para ejecutar)'}\n`);

const FOTOS = join(import.meta.dirname, '..', '..', 'database', 'demo');
const MARCA_ORDEN = 'Limpieza de los 8 paneles con agua desmineralizada';
const pasos = [];
const hecho = (texto) => pasos.push(`✔ ${texto}`);
const omitido = (texto) => pasos.push(`· ${texto}`);
const avisos = [];

const uno = async (sql, params) => (await query(sql, params)).rows[0];

// --- Datos base que deben existir (vienen de database/seeds)
const admin = await uno(`SELECT id_usuario FROM usuario WHERE rol = 'administrador' AND activo ORDER BY id_usuario LIMIT 1`);
const tecnico = await uno(`SELECT id_usuario, nombre FROM usuario WHERE rol = 'trabajador' AND activo ORDER BY id_usuario LIMIT 1`);
const maria = await uno(`SELECT c.id_cliente, c.nombre FROM cliente c JOIN usuario u USING (id_usuario) WHERE u.email = 'maria.gonzalez@ejemplo.cl'`);
const luis = await uno(`SELECT c.id_cliente, c.nombre FROM cliente c JOIN usuario u USING (id_usuario) WHERE u.email = 'luis.perez@ejemplo.cl'`);
if (!admin || !tecnico || !maria || !luis) {
  console.error('Faltan los datos de prueba base (administrador, técnico, María y Luis). Ejecuta npm run db:init primero.');
  process.exit(1);
}
const comuna = async (nombre) => (await uno('SELECT id_comuna FROM comuna WHERE nombre = $1', [nombre]))?.id_comuna;
const plantaDe = (idCliente) => uno(`SELECT p.id_planta, p.direccion, co.nombre AS comuna FROM planta p JOIN comuna co USING (id_comuna)
  WHERE p.id_cliente = $1 ORDER BY p.id_planta LIMIT 1`, [idCliente]);
const plantaMaria = await plantaDe(maria.id_cliente);
const plantaLuis = await plantaDe(luis.id_cliente);

// --- 3. Solicitud de cuenta pendiente (si ya se aprobó en una toma anterior, usa la persona siguiente)
const PERSONAS = [
  ['15432876', 'Rosa Mamani Choque', 'rosa.mamani', 'Calle Licancabur 210', 'San Pedro de Atacama'],
  ['16789234', 'Jorge Copa Ayavire', 'jorge.copa', 'Pasaje Los Algarrobos 88', 'Calama'],
  ['14257391', 'Elena Cruz Mamani', 'elena.cruz', 'Avenida Libertad 1520', 'Tocopilla'],
].map(([cuerpo, nombre, correo, direccion, nombreComuna], i) => ({
  rut: `${cuerpo}-${digitoVerificador(cuerpo)}`, nombre, email: `${correo}@ejemplo.cl`, telefono: `+5698765432${i + 1}`, direccion, nombreComuna,
}));
const ruts = PERSONAS.map((p) => p.rut);
const pendiente = await uno(`SELECT nombre FROM solicitud_cuenta WHERE estado = 'pendiente' AND rut = ANY($1)`, [ruts]);
const libre = pendiente ? null : (await Promise.all(PERSONAS.map(async (p) => (
  (await uno('SELECT 1 AS si FROM solicitud_cuenta WHERE rut = $1 UNION SELECT 1 FROM cliente WHERE rut = $1', [p.rut])) ? null : p)))).find(Boolean);
if (pendiente) omitido(`Solicitud de cuenta pendiente: ya está la de ${pendiente.nombre}`);
else if (!libre) pasos.push('⚠ Solicitud de cuenta: ya se usaron las 3 personas de demostración');
else {
  if (aplicar) {
    await query(`INSERT INTO solicitud_cuenta (nombre, rut, email, telefono, direccion_planta, id_comuna, potencia_kw, tiene_baterias, mensaje)
      VALUES ($1, $2, $3, $4, $5, $6, 3.5, true, 'Tengo paneles instalados hace dos años y quiero el plan de mantención')`,
    [libre.nombre, libre.rut, libre.email, libre.telefono, libre.direccion, await comuna(libre.nombreComuna)]);
    avisos.push({ tipo: 'solicitud_cuenta', titulo: `${libre.nombre} pide una cuenta web`, detalle: `${libre.rut} · ${libre.nombreComuna}`, ruta: '/admin/solicitudes-cuenta' });
  }
  hecho(`Solicitud de cuenta pendiente: ${libre.nombre} (${libre.rut}), ${libre.nombreComuna}`);
}

// --- 4. Solicitud de nueva planta pendiente (una dirección nueva por toma)
const DIRECCIONES = ['Parcela 14, sector Chiu Chiu', 'Sitio 3, camino a Lasana', 'Parcela 7, Ayquina'];
const plantaPendiente = await uno(`SELECT direccion FROM solicitud_planta WHERE estado = 'pendiente' AND direccion = ANY($1)`, [DIRECCIONES]);
const usadas = (await query(`SELECT lower(direccion) AS d FROM solicitud_planta UNION SELECT lower(direccion) FROM planta`)).rows.map((r) => r.d);
const dirNueva = DIRECCIONES.find((d) => !usadas.includes(d.toLowerCase()));
if (plantaPendiente) omitido(`Solicitud de nueva planta pendiente: ya está la de ${plantaPendiente.direccion}`);
else if (!dirNueva) pasos.push('⚠ Solicitud de nueva planta: ya se usaron las 3 direcciones de demostración');
else {
  if (aplicar) {
    await query(`INSERT INTO solicitud_planta (id_cliente, id_comuna, direccion, potencia_kw, tiene_baterias, mensaje)
      VALUES ($1, $2, $3, 5, true, 'Compramos una parcela con paneles instalados y queremos incluirla en el plan')`,
    [maria.id_cliente, await comuna('Calama'), dirNueva]);
    avisos.push({ tipo: 'solicitud_planta', titulo: `${maria.nombre} pide registrar una nueva planta`, detalle: `${dirNueva} · 5 kW`, ruta: '/admin/solicitudes-planta' });
  }
  hecho(`Solicitud de nueva planta pendiente: ${maria.nombre}, ${dirNueva}`);
}

// --- 5a. Solicitud de mantención pendiente
const motivo = 'El inversor muestra una alarma y la generación bajó a la mitad desde la semana pasada';
const yaSolicitud = await uno(`SELECT 1 AS si FROM solicitud_mantencion WHERE motivo = $1 AND estado = 'pendiente'`, [motivo]);
if (yaSolicitud) omitido('Solicitud de mantención pendiente: ya existe');
else {
  if (aplicar) {
    await query(`INSERT INTO solicitud_mantencion (id_planta, motivo) VALUES ($1, $2)`, [plantaMaria.id_planta, motivo]);
    avisos.push({ tipo: 'solicitud_mantencion', titulo: `${maria.nombre} pide una mantención`, detalle: `${plantaMaria.direccion}: ${motivo.slice(0, 60)}…`, ruta: '/admin/solicitudes' });
  }
  hecho(`Solicitud de mantención pendiente: ${maria.nombre}, ${plantaMaria.direccion}`);
}

// --- 5b. Orden «por confirmar» con historial y 2 fotos
const yaOrden = await uno(`SELECT id_mantencion FROM mantencion WHERE actividades LIKE $1 || '%' AND estado = 'por_confirmar'`, [MARCA_ORDEN]);
if (yaOrden) omitido(`Orden por confirmar con fotos: ya existe (#${yaOrden.id_mantencion})`);
else {
  if (aplicar) {
    const fotos = [
      { tipo: 'image/png', datos: await readFile(join(FOTOS, 'foto-paneles.png')) },
      { tipo: 'image/png', datos: await readFile(join(FOTOS, 'foto-inversor.png')) },
    ];
    await enTransaccion(async (c) => {
      const { rows: [orden] } = await c.query(
        `INSERT INTO mantencion (id_planta, id_trabajador, tipo, fecha_programada, fecha_ejecucion, actividades, observaciones, estado)
         VALUES ($1, $2, 'preventiva', CURRENT_DATE - 1, CURRENT_DATE - 1, $3, $4, 'pendiente') RETURNING id_mantencion`,
        [plantaLuis.id_planta, tecnico.id_usuario,
          `${MARCA_ORDEN}, revisión de conexiones del inversor y del tablero DC, medición de voltaje por string.`,
          'Se recomienda revisar el banco de baterías en la próxima visita preventiva.']);
      const historial = (desde, hacia, comentario) => c.query(
        `INSERT INTO mantencion_historial (id_mantencion, id_usuario, estado_anterior, estado_nuevo, comentario) VALUES ($1, $2, $3, $4, $5)`,
        [orden.id_mantencion, hacia === 'pendiente' ? admin.id_usuario : tecnico.id_usuario, desde, hacia, comentario]);
      await historial(null, 'pendiente', 'Mantención preventiva programada');
      await c.query(`UPDATE mantencion SET estado = 'en_curso' WHERE id_mantencion = $1`, [orden.id_mantencion]);
      await historial('pendiente', 'en_curso', null);
      for (const f of fotos) {
        await c.query('INSERT INTO mantencion_foto (id_mantencion, tipo_mime, datos) VALUES ($1, $2, $3)', [orden.id_mantencion, f.tipo, f.datos]);
      }
      await c.query(`UPDATE mantencion SET estado = 'por_confirmar' WHERE id_mantencion = $1`, [orden.id_mantencion]);
      await historial('en_curso', 'por_confirmar', 'Trabajo terminado, 2 foto(s) enviadas al cliente');
    });
    avisos.push({ tipo: 'orden_terminada', titulo: `${tecnico.nombre} terminó la visita`, detalle: `${plantaLuis.direccion} (${luis.nombre}): espera la confirmación del cliente`, ruta: '/admin/calendario' });
  }
  hecho(`Orden preventiva «por confirmar» con 2 fotos: ${plantaLuis.direccion} (${luis.nombre}), técnico ${tecnico.nombre}`);
}

// --- 6. Deuda para la vista de Impagos
const deuda = await uno(`SELECT count(*)::int AS n FROM cuota WHERE estado = 'vencida'`);
if (deuda.n > 0) hecho(`Impagos: hay ${deuda.n} cuota(s) vencida(s) para mostrar`);
else pasos.push('⚠ Impagos: no hay cuotas vencidas. Genera las cuotas del período en «Pagos del mes» o espera el cobro diario');

// --- 2. Avisos en la campana del administrador (después de crear todo)
if (aplicar) for (const a of avisos) await avisar('administradores', a);
if (avisos.length) hecho(`${avisos.length} aviso(s) nuevo(s) en la campana de los administradores`);

console.log(pasos.join('\n'));
console.log(aplicar ? '\nListo para grabar el guion.' : '\nSimulación terminada: no se cambió nada.');
await pool.end();
