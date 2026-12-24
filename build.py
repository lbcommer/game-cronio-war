"""Une src/ en un único index.html, sin dependencias."""
from pathlib import Path
import re

root = Path(__file__).parent
src = root / "src"
js = "\n".join((src / f).read_text(encoding="utf-8") for f in ("sim.js", "gfx.js", "audio.js", "ui.js"))
page = (src / "page.html").read_text(encoding="utf-8").replace("/*JS*/", js)
# La versión es la primera de CHANGELOG.md
ver = re.search(r"^## (\d+\.\d+\.\d+)\b", (root / "CHANGELOG.md").read_text(encoding="utf-8"), re.M).group(1)
page = page.replace("<!--VERSION-->", ver)
head, body = page.split("</style>", 1)
head += "</style>"
meta = """<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">
<meta name="description" content="Juego de estrategia 2D para el navegador: recoge cronio, levanta tu ejército y destruye las colmenas.">
<meta name="theme-color" content="#150d10">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="Cronio">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="manifest.webmanifest">
<style>body{margin:0}[hidden]{display:none!important}</style>
"""
(root / "index.html").write_text(meta + head + "\n</head>\n<body>" + body + "\n</body>\n</html>\n", encoding="utf-8")
print(f"index.html generado, versión {ver}")
