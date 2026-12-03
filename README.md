# EISODOS

Web informativa del proyecto universitario EISODOS para la Dirección de Inteligencia Artificial y Robótica (DIAR) de la Universidad Americana, Nicaragua. Usa HTML, CSS y JavaScript nativo. El registro de visitas y la administración se realizan en la aplicación de escritorio.

## Vista local

Desde PowerShell, dentro de la carpeta que contiene `index.html`, ejecutá:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abrí [http://127.0.0.1:8000/](http://127.0.0.1:8000/) y usá Ctrl+C para detener el servidor. Para previsualizar desde otro dispositivo, usá el enlace público una vez publicado.

## Archivos de la web

- `index.html` contiene las secciones, los textos y los metadatos.
- `styles.css` contiene la presentación y las reglas responsivas.
- `app.js` permite abrir el menú móvil, cambiar de módulo y ampliar las capturas.
- `assets/` contiene el logo, los iconos, las capturas optimizadas, el favicon y la decoración de circuitos. Las capturas completas se cargan al abrir el visor.
- `.nojekyll` habilita la publicación estática directa en GitHub Pages.
- `.gitignore` excluye las referencias originales, archivos temporales y configuraciones locales.

Las pantallas de administración y el PDF de las referencias contienen nombres o identificaciones visibles. Se conservaron en `referencias/`, fuera de la publicación. Para agregar capturas, usá pantallas verificadas sin datos personales ni credenciales. El bloque de créditos en `index.html` tiene un comentario que indica dónde incorporar los nombres verificados del equipo.

## Publicación en GitHub Pages

1. Creá un repositorio público separado llamado `eisodos-web` en GitHub.
2. En la rama `main`, subí a la raíz únicamente `index.html`, `styles.css`, `app.js`, `assets/`, `.nojekyll`, `.gitignore` y `README.md`. Verificá en el listado de GitHub que aparezca `.nojekyll` y que `referencias/`, el proyecto Java, los datos de base de datos y las credenciales queden fuera.
3. Entrá a **Settings → Pages**. En **Source**, elegí **Deploy from a branch**. Seleccioná **main** y **/(root)**, y guardá.
4. Esperá el despliegue y copiá el enlace que GitHub muestra en **Settings → Pages**. Cuando conozcás la URL definitiva, podés agregar `<link rel="canonical" href="…">` y `<meta property="og:url" content="…">` en el `<head>`. Para mostrar el logo en enlaces compartidos, agregá `<meta property="og:image" content="…">` con la URL HTTPS absoluta de `assets/logo.webp`.
5. Abrí el enlace desde un celular, preferiblemente con datos móviles. Comprobá el menú, los módulos, la ampliación de capturas y las preguntas frecuentes.
6. Generá el QR con la URL pública definitiva que acabás de comprobar. Escanealo desde otro celular antes de imprimirlo.

