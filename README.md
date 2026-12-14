# Portfolio Estático Bilingüe (EN / ES) — Diego Díaz (`diegoar235.github.io`)

Sitio web estático en HTML, CSS y JavaScript puro con selector **EN / ES**, listo para publicar gratis en **GitHub Pages**.

## Enlaces directos por idioma
- Inglés (por defecto): `https://diegoar235.github.io`
- Español directo (ideal para postulaciones locales/LATAM): `https://diegoar235.github.io/?lang=es`

## 1. Probarlo localmente en tu PC
Abrí la carpeta en VS Code o en la terminal y ejecutá:

```bash
python3 -m http.server 8000
```
Luego abrí `http://localhost:8000` en tu navegador.

## 2. Subirlo por primera vez a GitHub Pages
1. Entrá a GitHub y creá un repositorio **público** llamado exactamente `diegoar235.github.io` (sin marcar README ni `.gitignore`).
2. En la terminal, dentro de esta carpeta (`diegoar235.github.io/`), ejecutá:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial bilingual robotics portfolio"
   git remote add origin https://github.com/diegoar235/diegoar235.github.io.git
   git push -u origin main
   ```
3. En GitHub, entrá a **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` y carpeta `/ (root)` → **Save**.

## 3. Cómo actualizar la página cada vez que editás algo
Cada vez que agregues un video, una foto o cambies un texto en tu PC:
```bash
git add .
git commit -m "Agrego video demo de ros_nxt"
git push
```
En ~1 minuto GitHub Pages actualiza el sitio automáticamente.

## 4. Cómo editar textos en inglés y español
- Los textos visibles en ambos idiomas están centralizados en `script.js` dentro del objeto `TRANSLATIONS` (`en` y `es`).
- Si editás un texto, actualizalo en `script.js` (para ambos idiomas) y en `index.html` (texto base en inglés).
