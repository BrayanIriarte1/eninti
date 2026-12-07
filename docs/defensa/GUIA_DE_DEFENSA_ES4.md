# Guía de defensa · ES4 Exposición oral (semana 18 · 18-12-2026)

Proyecto ENINTI · Equipo: Branyan Espinoza Iriarte · Jeremy Herrera Cortés · Rachel Díaz Tapia (expositores: Branyan y Jeremy)
Docente: Juan José Godoy Ibacache · TIHI63 Proyecto de Integración

Material entregado en esta carpeta:

| Archivo | Qué es | Criterio de la rúbrica |
|---|---|---|
| `Exposicion_ES4_ENINTI.pptx` | 24 diapositivas sobre la plantilla institucional, con notas del orador en cada una | 3.1.2 a 3.1.6 |
| `../manuales/Manual_de_Usuario_ENINTI.docx` | Manual de usuario por perfil (visitante, cliente, técnico, administrador) | 3.1.1.1 y 3.1.1.2 |
| `../manuales/Manual_de_Instalacion_ENINTI.docx` | Instalación local y en Render + Neon, variables, migraciones, respaldo | 3.1.1.1 y 3.1.1.2 |
| `../manuales/Plan_de_Capacitacion_ENINTI.docx` | Capacitación de usuarios finales (sesiones, contenidos, evaluación) | Actividad 1 ABPro |
| `../manuales/Plan_de_Implementacion_y_Mantencion_ENINTI.docx` | Puesta en marcha, mantención correctiva/adaptativa/preventiva/evolutiva, respaldo, monitoreo, incidencias | 3.1.1.1 |

> Al abrir cada manual en Word aparecerá "¿Actualizar los campos?": responder **Sí** para que el índice (Contenido) se regenere con todos los títulos.

---

## 1. Reparto y tiempos (≈ 20 min + preguntas)

| Bloque | Diapositivas | Expone | Tiempo |
|---|---|---|---|
| Apertura e índice | 1–2 | Jeremy (jefe de proyecto U3) | 1 min |
| Problema, relevancia, objetivos, metodología | 3–6 | Branyan | 4 min |
| Arquitectura, infraestructura, datos | 7–9 | Jeremy | 3 min |
| Sustentabilidad | 10 | Branyan | 1 min |
| Estándares | 11 | Jeremy | 1 min |
| Buenas prácticas y seguridad | 12–13 | Jeremy | 2 min |
| Prototipo y demo en vivo | 14–16 | Branyan (Jeremy maneja el teléfono del técnico) | 4 min |
| Resultados | 17 | Jeremy | 1,5 min |
| Valor de negocio | 18 | Branyan | 1 min |
| Innovación | 19 | Jeremy | 1 min |
| Documentación final | 20 | Branyan | 0,75 min |
| Plan de implementación y mantención | 21 | Jeremy | 0,75 min |
| Equipo y conclusiones | 22–23 | Jeremy; conclusiones 1 y 3 Branyan, 2 Jeremy | 1,5 min |

Reparto aproximado: Branyan ≈ 10,5 min · Jeremy ≈ 11,5 min.

Regla: los dos deben poder defender **todo** el proyecto (la rúbrica 3.1.4 evalúa respuestas a la audiencia de todos), aunque responda primero quien expuso ese tema.

---

## 2. Checklist antes de exponer

- [ ] Entrar a **eninti.onrender.com** 5–10 minutos antes (el plan gratuito "duerme" tras 15 min sin uso; la primera carga tarda ~1 min).
- [ ] Pestañas abiertas: sitio, `/api/docs` (Swagger), repositorio GitHub, `docs/pruebas/MATRIZ_DE_PRUEBAS.md`.
- [ ] Sesiones de prueba: `admin@eninti.test` · `pedro.ramirez@eninti.test` (técnico) · `maria.gonzalez@ejemplo.cl` (cliente). Contraseñas en la Guía de inicio.
- [ ] Teléfono con la vista del técnico (o DevTools a 360 px).
- [ ] **Plan B**: si el sitio o la red fallan, mostrar las capturas de las diapositivas 14–16 y, si hay notebook, `npm run dev` local con la base de demostración.
- [ ] Tarjeta de prueba de la pasarela simulada: terminada en **0000** se rechaza, terminada en **0002** queda inscrita.
- [ ] Si el acta UAT ya está firmada, actualizar las diapositivas 5 y 17 (hoy dicen "pendiente").

Guion de demo (4 min, diapositiva 14):

1. Visitante usa el cotizador → pide cuenta.
2. Admin aprueba la solicitud y crea cliente + planta.
3. Cliente entra, contrata plan, inscribe tarjeta (0002) → suscripción activa.
4. Admin programa mantención preventiva y asigna a Pedro.
5. Técnico (móvil) abre la ficha, inicia, registra actividades y fotos, envía.
6. Cliente confirma el trabajo → la orden se cierra; se ve en su historial.

---

## 3. Preguntas probables y respuestas (criterios 3.1.4.7 y 3.1.4.8)

Estructura de cada respuesta: **afirmación → razón técnica → evidencia**. Si no se sabe algo, decirlo y explicar cómo se verificaría, sin inventar.

### Arquitectura y tecnología

**¿Por qué un monolito y no microservicios?**
Un equipo de 3 personas con un solo cliente y ~100 instalaciones no justifica el costo operativo de microservicios (despliegues, red, trazas distribuidas). Elegimos un **monolito modular**: cada módulo (auth, clientes, suscripciones, pagos, órdenes, notificaciones) tiene sus capas ruta → controlador → servicio → base de datos y no accede a las tablas de otro. Si un módulo creciera (por ejemplo, pagos), se puede separar sin rehacer el resto.

**¿Por qué React + Express + PostgreSQL?**
Un solo lenguaje (JavaScript) en frontend y backend reduce la curva para un equipo pequeño. PostgreSQL da transacciones, claves foráneas y restricciones `CHECK`, que usamos para que las reglas del negocio no dependan solo del código (por ejemplo, el estado de una orden). Son solo 7 dependencias de producción: menos superficie de ataque y menos mantención.

**¿Cómo escala si ENINTI crece?**
La API no guarda estado de sesión (JWT), así que puede correr en varias instancias detrás del balanceador de Render. Neon escala la base de forma independiente. Limitación conocida: el contador de intentos fallidos de login está en memoria de un proceso; con varias instancias se movería a la base o a Redis. Para 100–1.000 clientes la instancia actual es suficiente.

**¿Qué pasa con el "sueño" de Render?**
Es una característica del plan gratuito usado en la demo. En producción el plan Starter (~US$7/mes) mantiene el servicio siempre activo; está en el Plan de Implementación, semana 1.

### Seguridad

**¿Cómo protegen las contraseñas y las sesiones?**
Contraseñas con **scrypt** (función lenta con sal, resistente a fuerza bruta). Sesión con JWT de 8 h firmado con un secreto que vive solo en variables de entorno. Tras 5 intentos fallidos, el correo queda bloqueado 15 minutos. Cada ruta valida el rol y además que el recurso pertenezca al usuario (un cliente no puede ver la planta de otro aunque cambie el id en la URL).

**¿Guardan datos de tarjetas? ¿Y PCI DSS?**
No. La tarjeta se ingresa en la página de la pasarela (Flow); ENINTI solo guarda un identificador (token) y los últimos 4 dígitos. Así el alcance PCI queda en la pasarela. Las llamadas a Flow se firman con **HMAC-SHA256** según su documentación.

**¿Y la Ley 21.719 de protección de datos?**
Recolectamos lo mínimo (nombre, RUT, contacto, dirección de la planta), cada perfil ve solo lo suyo, y los respaldos y el acceso están documentados en el Plan de Mantención. Pendiente para producción: política de privacidad publicada y procedimiento de solicitudes de los titulares.

### Metodología y gestión

**¿Por qué cambiaron de Scrum a fases?**
Scrum funcionó para descubrir requisitos con el Product Owner (Informe 1). Al pasar a construcción, la disponibilidad del cliente y los plazos académicos fijos hacían más realista un modelo por fases adaptativas: entregables cerrados por fase, conservando prácticas ágiles (backlog, revisión con el PO, Pull Requests, demos). Es una decisión justificada, no un abandono de la metodología.

**¿Cómo se organizaron como equipo? ¿Qué conflictos tuvieron?**
Roles por fortalezas: Branyan, integración y Scrum Master (jefe U1–U2); Jeremy, backend y base de datos (jefe U3); Rachel Díaz participó en frontend y UX durante el desarrollo. La defensa la presentan Branyan y Jeremy. Cada cambio entra por rama + Pull Request revisado por otro integrante (19 PR integrados, 63 commits). El módulo Cliente lo desarrolló el Equipo 1 y se integró al mismo repositorio; la documentación Swagger (81 de 82 rutas) sirvió de contrato común. *(Ajustar con cómo se coordinaron realmente.)* *(Preparar un ejemplo real de conflicto y cómo se resolvió; la rúbrica 3.1.6.12 lo valora.)*

### Resultados y calidad

**¿Cómo demuestran que funciona?**
Con la matriz de pruebas del 28-11-2026: 86 pruebas automatizadas pasando (41 unitarias backend, 14 frontend, 31 de integración contra PostgreSQL real), 32 pantallas sin desborde a 360 px, 0 hallazgos de accesibilidad tras corregir 2, 1.711 textos verificados en contraste, LCP de 2,1 s en 3G rápida (meta < 5 s) y restauración de respaldo con 23/23 tablas idénticas. Se corrigieron 4 defectos detectados.

**¿Qué quedó pendiente?**
Decirlo con honestidad: firma del acta UAT con el Gerente (14 escenarios preparados), prueba de usabilidad con técnicos reales y las credenciales productivas de Flow (hoy funciona con pasarela simulada y sandbox). Todos tienen fecha en el Plan de Implementación.

**¿Los objetivos se cumplieron?**
Recorrer la tabla de la diapositiva 5: cada objetivo específico tiene un entregable funcionando y una evidencia (pantalla, prueba o documento).

### Negocio e innovación

**¿Por qué le sirve a ENINTI?**
~90 de ~100 instalaciones no tienen contrato de mantención. Con el plan de $15.000/mes, convertir esos clientes representa hasta ~$13,5 MM/año en ingreso recurrente, más trabajos correctivos ($150–200 mil c/u). Hoy eso se pierde por gestión manual en Excel y WhatsApp sin recordatorios ni cobro automático.

**¿No existe ya un software así?**
Hay CRM genéricos y software de gestión de servicios en terreno, pero son de pago por usuario, en inglés o sin cobro recurrente integrado con medios de pago chilenos. ENINTI integra en una sola herramienta: cotizador público, suscripción con cobro automático, agenda móvil del técnico con fotos y confirmación del cliente. Ese circuito completo, adaptado a una pyme solar local, es el diferenciador.

**¿Cuánto cuesta operarlo?**
Infraestructura administrada (Render + Neon + Brevo) desde US$0 en demo y del orden de US$7–30/mes en producción, más la comisión de la pasarela por cobro. Se paga con 1–2 suscripciones al mes.

---

## 4. Conclusiones: ideas fuerza (criterio 3.1.5.10)

1. **Branyan**: el problema era de proceso, no solo de software; digitalizar la postventa convierte un costo en ingreso recurrente.
2. **Jeremy**: las decisiones técnicas (monolito modular, reglas en la base, adaptador de pagos) priorizaron mantenibilidad para una pyme y se respaldaron con pruebas medibles.
3. **Branyan**: diseñar primero para el técnico en el teléfono y para un cliente no técnico fue lo que hizo usable el producto.
4. **Cierre (jefe de proyecto)**: el prototipo está listo para la marcha blanca; lo pendiente (UAT, Flow productivo) tiene responsable y fecha.

---

## 5. Supuestos que el equipo debe confirmar

- Jeremy Herrera figura como **jefe de proyecto de la Unidad 3** (rotación: Branyan lo fue en U1–U2). Si es otra persona, cambiar las diapositivas 1, 2 y 22 y este reparto.
- La exposición la hacen solo Branyan y Jeremy; las partes que tenía Rachel (estándares, prototipo, innovación) se repartieron entre ambos. Rachel sigue figurando como integrante en la portada y en la diapositiva 22 porque participó en el desarrollo; si ya no pertenece al grupo, hay que quitarla de ahí y de las portadas de los manuales.
- El reparto de diapositivas es una propuesta; ajústenlo a quien domine cada tema.
- Las tipografías de la plantilla (Open Sans) deben estar instaladas en el computador de la presentación.
