# Mini Marketplace - Proyecto de Integración Continua

**Resumen:** Ejemplo de un catálogo web artesanal sencillo para demostrar control de versiones (Git), GitHub y CI (GitHub Actions).

Fecha: 2025-11-20

## Estructura
- src/ - código fuente (HTML, CSS, JS, assets)
- tests/ - pruebas automatizadas (pytest)
- .github/workflows/ci.yml - flujo CI

## Cómo ejecutar localmente
1. `npm install` (si no tienes npm, instala NodeJS)
2. `npm run start`
3. Abrir http://localhost:5000

## Git básico
```bash
git init
git add .
git commit -m "Inicial: mini marketplace"
git branch -M main
git remote add origin https://github.com/TUUSUARIO/mini-marketplace.git
git push -u origin main
```
