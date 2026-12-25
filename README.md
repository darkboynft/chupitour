# chupitour

Mapa de la colección de vasos de chupito: https://darkboynft.github.io/chupitour/

## Cómo funciona
- La web (GitHub Pages) lee y guarda los datos con un programa de Google Apps Script (`apps-script/Code.gs`) unido a una Hoja de cálculo.
- `js/config.js` contiene la dirección `/exec` de ese programa.
- `data/coleccion.json` es una copia de la colección: la web la muestra si Google no responde.

## Publicar el programa
1. En Apps Script, pega `apps-script/Code.gs` (si es un proyecto aparte, rellena `ID_HOJA`) y ejecuta `instalar`.
2. Configuración del proyecto → Propiedades del script → crea `CLAVE` con la contraseña para editar.
3. Implementar → Nueva implementación → Aplicación web. Ejecutar como: Yo. Acceso: Cualquier usuario.
4. Copia la dirección `/exec` en `js/config.js`.
