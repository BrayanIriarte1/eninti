"""Diagramas de casos de uso por escena del video (docs/DIALOGO_VIDEO.html).
Reutiliza la clase Diagrama de generar_casos_de_uso.py; cada escena muestra solo sus casos de uso.
Uso: python3 docs/diagramas/generar_diagramas_escenas.py docs/diagramas/escenas"""
import sys, pathlib

AQUI = pathlib.Path(__file__).parent
fuente = (AQUI / 'generar_casos_de_uso.py').read_text()
exec(fuente[:fuente.index('# =============================================================================\n# Diagrama 1')])

SALIDA = pathlib.Path(sys.argv[1])

# Cada escena: actor principal, filas de la columna central, columna derecha (include/extend)
# y actores secundarios a la derecha.
ESCENAS = {
    'escena1': dict(
        titulo='Plataforma ENINTI · Escena 1', actor='Visitante',
        filas=[('cu01', 'Cotizar planes y servicios', 'CU-01 · RNF-07', 'original'),
               ('cu02', 'Solicitar cuenta y planta', 'CU-02 · HU-07', 'original')]),
    'escena2': dict(
        titulo='Plataforma ENINTI · Escena 2', actor='Administrador',
        filas=[('cu03', 'Iniciar sesión', 'CU-03 · HU-07', 'original'),
               ('cu37', 'Revisar notificaciones', 'CU-37', 'nuevo'),
               ('cu13', 'Gestionar solicitudes de cuenta', 'CU-13 · HU-07', 'original'),
               ('cu14', 'Gestionar clientes y plantas', 'CU-14 · HU-03', 'original')],
        derecha=[('crear', 'Crear cliente y cuenta web', 'HU-07', 'apoyo', 'cu13', 'include', 0),
                 ('planta', 'Registrar planta y\nficha técnica', 'HU-03', 'apoyo', 'cu13', 'extend-arriba', 1)]),
    'escena3': dict(
        titulo='Plataforma ENINTI · Escena 3', actor='Cliente',
        filas=[('cu04', 'Consultar estado de cuenta', 'CU-04 · HU-08', 'original'),
               ('cu09', 'Inscribir medio de pago', 'CU-09 · HU-13', 'original'),
               ('cu06', 'Consultar ficha de planta', 'CU-06 · HU-10', 'original'),
               ('cu36', 'Solicitar nueva planta', 'CU-36', 'nuevo'),
               ('cu07', 'Solicitar mantención', 'CU-07 · HU-11', 'original')],
        derecha=[('rf19', 'Aceptar condiciones', 'RF-19', 'apoyo', 'cu09', 'include', 0)],
        actores_der=[('Pasarela\nde pago', 'cu09', 'abajo')]),
    'escena4': dict(
        titulo='Plataforma ENINTI · Escena 4', actor='Administrador',
        filas=[('cu37', 'Revisar notificaciones', 'CU-37', 'nuevo'),
               ('cu36', 'Atender solicitudes de nueva planta', 'CU-36', 'nuevo'),
               ('cu16', 'Programar y asignar mantención', 'CU-16 · HU-04, HU-17', 'original')],
        derecha=[('cu17', 'Atender solicitudes\nde mantención', 'CU-17 · HU-11', 'original', 'cu16', 'extend', 0)]),
    'escena5': dict(
        titulo='Plataforma ENINTI · Escena 5', actor='Trabajador',
        filas=[('cu37', 'Revisar notificaciones', 'CU-37', 'nuevo'),
               ('cu10', 'Consultar agenda', 'CU-10 · HU-14', 'original'),
               ('cu11', 'Gestionar orden de trabajo', 'CU-11 · HU-16', 'original')],
        derecha=[('cu12', 'Registrar actividades y\nenviar al cliente', 'CU-12 · HU-05', 'original', 'cu11', 'extend', 0)]),
    'escena6': dict(
        titulo='Plataforma ENINTI · Escena 6', actor='Cliente',
        filas=[('cu37', 'Revisar notificaciones', 'CU-37', 'nuevo'),
               ('cu05', 'Consultar mantenciones', 'CU-05 · HU-09', 'original')],
        derecha=[('cu23', 'Confirmar cierre de orden', 'CU-23', 'nuevo', 'cu05', 'extend', 0)]),
    'escena7': dict(
        titulo='Plataforma ENINTI · Escena 7', actor='Administrador',
        filas=[('cu18', 'Consultar impagos', 'CU-18 · HU-01', 'original'),
               ('cu19', 'Listado mensual de pagos', 'CU-19 · HU-06', 'original'),
               ('cu20', 'Generar cuotas y procesar cargos', 'CU-20 · HU-13', 'original')],
        derecha=[('cu22', 'Registrar pago manual', 'CU-22 · HU-02', 'original', 'cu18', 'extend', 0),
                 ('cu34', 'Cobro automático diario', 'CU-34', 'nuevo', 'cu20', 'include-hacia', -1)],
        actores_der=[('Reloj del\nsistema', 'cu34', 'directo'), ('Pasarela\nde pago', 'cu20', 'abajo')]),
    'cliente_completo': dict(
        titulo='Plataforma ENINTI · Funcionalidades del cliente', actor='Cliente',
        filas=[('cu03', 'Iniciar sesión', 'CU-03 · HU-07', 'original'),
               ('cu37', 'Revisar notificaciones', 'CU-37', 'nuevo'),
               ('cu04', 'Consultar estado de cuenta', 'CU-04 · HU-08', 'original'),
               ('cu09', 'Inscribir medio de pago', 'CU-09 · HU-13', 'original'),
               ('cu06', 'Consultar ficha de planta', 'CU-06 · HU-10', 'original'),
               ('cu05', 'Consultar mantenciones', 'CU-05 · HU-09', 'original'),
               ('cu07', 'Solicitar mantención', 'CU-07 · HU-11', 'original'),
               ('cu36', 'Solicitar nueva planta', 'CU-36', 'nuevo'),
               ('cu25', 'Solicitar cambio de datos', 'CU-25', 'nuevo'),
               ('cu26', 'Cambiar contraseña', 'CU-26', 'nuevo'),
               ('cu08', 'Cancelar suscripción', 'CU-08 · HU-12', 'original'),
               ('cu24', 'Solicitar suscripción', 'CU-24', 'nuevo')],
        derecha=[('rf19', 'Aceptar condiciones', 'RF-19', 'apoyo', 'cu09', 'include', 0),
                 ('cu23', 'Confirmar cierre de orden', 'CU-23', 'nuevo', 'cu05', 'extend', 0)],
        actores_der=[('Pasarela\nde pago', 'cu09', 'abajo')]),
    'cliente_c1': dict(titulo='Cliente · Mi cuenta', actor='Cliente',
        filas=[('cu03', 'Iniciar sesión', 'CU-03 · HU-07', 'original'), ('cu37', 'Revisar notificaciones', 'CU-37', 'nuevo'),
               ('cu04', 'Consultar estado de cuenta', 'CU-04 · HU-08', 'original')]),
    'cliente_c2': dict(titulo='Cliente · Medio de pago', actor='Cliente',
        filas=[('cu09', 'Inscribir medio de pago', 'CU-09 · HU-13', 'original')],
        derecha=[('rf19', 'Aceptar condiciones', 'RF-19', 'apoyo', 'cu09', 'include', 0)],
        actores_der=[('Pasarela\nde pago', 'cu09', 'abajo')]),
    'cliente_c3': dict(titulo='Cliente · Plantas y mantenciones', actor='Cliente',
        filas=[('cu06', 'Consultar ficha de planta', 'CU-06 · HU-10', 'original'), ('cu05', 'Consultar mantenciones', 'CU-05 · HU-09', 'original')],
        derecha=[('cu23', 'Confirmar cierre de orden', 'CU-23', 'nuevo', 'cu05', 'extend', 0)]),
    'cliente_c4': dict(titulo='Cliente · Solicitudes', actor='Cliente',
        filas=[('cu07', 'Solicitar mantención', 'CU-07 · HU-11', 'original'), ('cu36', 'Solicitar nueva planta', 'CU-36', 'nuevo')]),
    'cliente_c5': dict(titulo='Cliente · Mis datos', actor='Cliente',
        filas=[('cu25', 'Solicitar cambio de datos', 'CU-25', 'nuevo'), ('cu26', 'Cambiar contraseña', 'CU-26', 'nuevo')]),
    'cliente_c6': dict(titulo='Cliente · Suscripción', actor='Cliente',
        filas=[('cu08', 'Cancelar suscripción', 'CU-08 · HU-12', 'original'), ('cu24', 'Solicitar suscripción', 'CU-24', 'nuevo')]),
}


def escena(cfg):
    actores_der = cfg.get('actores_der', [])
    ancho = 1240 if actores_der else 1120
    d = Diagrama(ancho, cfg['titulo'])
    X0, X1 = 200, 1040
    MAIN, MW = 440, 320
    DER, DW = 860, 270
    top = 20
    y = top + 76
    filas = cfg['filas']
    for clave, nombre, codigo, tipo in filas:
        d.elipse(clave, MAIN, y, MW, nombre, codigo, tipo)
        y += PITCH
    Y = lambda k: d.elipses[k][1]
    for clave, nombre, codigo, tipo, base, rel, desplaza in cfg.get('derecha', []):
        yy = Y(base) + desplaza * PITCH
        d.elipse(clave, DER, yy, DW, nombre, codigo, tipo)
        if rel == 'include':
            d.dependencia(base, 'der', clave, 'izq', 'include')
        elif rel == 'include-hacia':      # el caso de la derecha incluye al de la columna central
            d.dependencia(clave, 'izq', base, 'der', 'include')
        elif rel == 'extend':
            d.dependencia(clave, 'izq', base, 'der', 'extend')
        elif rel == 'extend-arriba':      # extiende al caso de la derecha que está encima
            arriba = cfg['derecha'][0][0]
            d.dependencia(clave, 'arr', arriba, 'aba', 'extend', etiqueta_xy=(DER + 48, yy - PITCH / 2 + 4))

    abajo_ultima = any(a[2] == 'abajo' and a[1] == filas[-1][0] for a in actores_der)
    y_fin = max(c[1] for c in d.elipses.values()) + EH / 2 + 30 + (60 if abajo_ultima else 0)

    d.caja(X0, top, X1, y_fin, cfg['titulo'])

    AX = 105
    ys = [Y(k) for k, *_ in filas]
    ay = (min(ys) + max(ys)) / 2
    d.actor(AX, ay, cfg['actor'])
    for k, *_ in filas:
        d.asociacion(AX + 22, ay - 15, k)

    PX = ancho - 80
    for nombre, clave, modo in actores_der:
        cx, cy, w = d.elipses[clave]
        if modo == 'directo':
            d.actor(PX, cy + 15, nombre)
            d.asociacion(PX - 24, cy, clave, 'der')
        else:  # sale por debajo del caso y va hacia el actor
            py = cy + 66
            d.actor(PX, py, nombre)
            d.poli([(cx, cy + EH / 2), (cx, cy + 40), (X1 - 20, cy + 40), (PX - 24, py - 15)])

    fondo_actores = [d.elipses[c][1] + (66 if m == 'abajo' else 15) + 50 + 17 * n.count('\n') + 16 for n, c, m in actores_der]
    d.alto = int(max([y_fin + 24] + fondo_actores))
    return d


SALIDA.mkdir(parents=True, exist_ok=True)
for nombre, cfg in ESCENAS.items():
    (SALIDA / f'{nombre}.svg').write_text(escena(cfg).svg())
print('ok', len(ESCENAS))
