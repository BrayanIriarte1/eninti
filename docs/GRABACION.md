# Preparar la grabación del guion · Módulo Administrador

Pasos para dejar el sitio publicado (https://eninti.onrender.com) listo para grabar el guion
`Guion_Modulo_Administrador.html` (carpeta de informes). Toma unos 10 minutos.

## 1. Cargar el escenario de demostración en la base de Render (Neon)

El script `backend/scripts/db-demo.js` **solo agrega** datos ficticios a la base que le indiques:
no borra nada ni cambia contraseñas, y puede ejecutarse varias veces sin duplicar.

1. Copia la cadena de conexión de la base publicada: en Render, entra al servicio **eninti** →
   **Environment** → variable `DATABASE_URL` → copiar. Es un secreto: no la pegues en el
   repositorio ni en chats.
2. Abre PowerShell en la carpeta del proyecto (`C:\Users\alexi\eninti`) y ejecuta, pegando la
   cadena entre las comillas:

```powershell
$env:DATABASE_URL = "PEGA_AQUI_LA_CADENA_DE_NEON"
```

3. Primero una **simulación** (no cambia nada; revisa que la primera línea diga el servidor de Neon):

```powershell
npm run db:demo --prefix backend
```

4. Si todo se ve bien, aplícalo:

```powershell
npm run db:demo --prefix backend -- --aplicar
```

5. Quita la variable para no apuntar a Neon por error en otros comandos:

```powershell
Remove-Item Env:DATABASE_URL
```

Queda preparado, en el orden del guion:

| Parte del guion | Qué deja listo |
|---|---|
| 2 · Campana | 4 avisos sin leer para el administrador |
| 3 · Solicitud de cuenta | Rosa Mamani Choque, San Pedro de Atacama, pendiente |
| 4 · Nueva planta | María González pide registrar «Parcela 14, sector Chiu Chiu» |
| 5 · Mantenciones | Una solicitud de mantención pendiente y una orden «Esperando al cliente» con 2 fotos (Calendario → Fotos / Cerrar sin cliente) |
| 6 · Impagos | Verifica que haya clientes con deuda (en los datos de prueba, Carmen Soto Vega) |

**¿Hay que repetir una toma?** Vuelve a ejecutar el paso 4: si ya aprobaste la cuenta o la
planta, crea otra solicitud pendiente con otra persona (Jorge Copa, Elena Cruz) u otra dirección,
y una nueva orden por confirmar si cerraste la anterior.

## 2. Antes de grabar

- [ ] Abrir https://eninti.onrender.com 5 minutos antes (el plan gratuito tarda ~1 minuto en despertar).
- [ ] Iniciar sesión como administrador. Si en Render ya cambiaron las contraseñas de prueba, usar las nuevas.
- [ ] Ventana del navegador al 100 % de zoom y de 1280 × 800 o más; cerrar otras pestañas y notificaciones del sistema.
- [ ] Tener una segunda pestaña en el login para mostrar el mensaje de contraseña incorrecta (parte 2).
  **Ojo:** 5 intentos fallidos bloquean ese correo 15 minutos; equivócate solo una vez.
- [ ] Tener abierto el guion en otra pantalla o impreso.

## 3. Las fotos de la orden

Las dos fotos de la orden de demostración están en `database/demo/` (ilustraciones de paneles y
del inversor). Si prefieres fotos reales, reemplaza esos dos archivos (PNG de hasta 2 MB) antes del
paso 1.4, o súbelas tú en la demostración como técnico.
