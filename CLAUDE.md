# Bajas FAS (bajas.appsfas.com)

PWA estática sin dependencias sobre bajas médicas, expediente psicofísico, cobro y pensiones de los militares: `index.html` (toda la app), `leyes.json` (texto literal de las normas), `sw.js`. No es oficial.

## Reglas comunes (iguales en todos los repositorios; 25/12/2026)

### Cómo trabajar
- Responde en español, directo y sin tecnicismos. Sin preámbulos, sin contar los pasos y sin resumen final: solo el resultado y las dudas.
- Lee antes de escribir y no releas lo que no ha cambiado.
- Edita solo lo que cambia; no reescribas archivos enteros ni repitas código sin cambios.
- No decidas por tu cuenta: pregunta antes y da todas las opciones de una vez, con pros y contras.
- Si ves un error, un riesgo o una idea excesiva, dilo claramente.
- Prueba antes de dar algo por terminado. Si no puedes probarlo, dilo.

### Publicar
- `main` es lo publicado: GitHub Pages lo sube solo. No borres ni cambies `CNAME`.
- No subas ni fusiones nada en `main` sin confirmación expresa del propietario. Antes di repositorio y rama.
- En cada cambio de la app sube la versión y la caché (abajo se dice dónde); si no, no sale el aviso «Actualizar».
- Nunca guardes contraseñas ni tokens en el repositorio.
- El repositorio es público: en `CLAUDE.md`, `NOTAS.md` y los commits, ni datos personales ni nada de documentos internos.

### Botón atrás
- Desde cualquier menú, ventana o subpantalla vuelve a la pantalla anterior; nunca cierra la app.
- Solo se sale desde la pantalla de inicio y con un aviso. En web: `history.pushState` + `popstate`.

### Contenido
- No inventes nada. No resumas quitando cosas: explicación punto por punto, texto literal aparte y avisar de lo que no se incluya.
- Si cambia una norma, actualiza el texto literal y la explicación.

## Versión
- Sube `const VERSION='x.y'` en `index.html` (no cambies ese formato: lo lee el aviso de actualización) y `bajas-vN` en `sw.js`.

## Datos en `index.html`
- `PCT` (porcentaje de pensión por años) y `LIM` (tope anual de pensión): revísalos cada año.
- `FES`: festivos nacionales fijos; `pascua()` saca el Viernes Santo. `hab()`, `habiles()` y `conten()` calculan los plazos (`conten()` no cuenta agosto).
- `SRC`: fuente de cada dato. `#ley/<norma>/<artículo>` abre el texto literal (p. ej. `#ley/l39/a121`).
- `SIN`: sinónimos del buscador.
- Los datos que escribe la persona se quedan en su móvil (`localStorage`, `bajasfas` y `bajasfas-pen`).
