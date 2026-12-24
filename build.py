"""Une src/ en un único index.html, sin dependencias."""
from pathlib import Path

root = Path(__file__).parent
src = root / "src"
js = "\n".join((src / f).read_text(encoding="utf-8") for f in ("sim.js", "gfx.js", "audio.js", "ui.js"))
page = (src / "page.html").read_text(encoding="utf-8").replace("/*JS*/", js)
head, body = page.split("</style>", 1)
head += "</style>"
meta = """<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="Juego de estrategia 2D para el navegador: recoge cronio, levanta tu ejército y destruye las colmenas.">
<meta name="theme-color" content="#150d10">
<style>body{margin:0}[hidden]{display:none!important}</style>
"""
(root / "index.html").write_text(meta + head + "\n</head>\n<body>" + body + "\n</body>\n</html>\n", encoding="utf-8")
print("index.html generado")
