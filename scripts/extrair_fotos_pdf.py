"""Extrai fotos do catalogo PDF real da LOCA, emoldura em canvas 4:3 (sem cortes)
e gera mapeamento legenda -> arquivo. Saida: /app/frontend/public/assets/reais/
"""
import json
import re
import unicodedata
from pathlib import Path

import fitz  # pymupdf
from PIL import Image

PDF = '/tmp/catalogo_real.pdf'
OUT = Path('/app/frontend/public/assets/reais')
OUT.mkdir(parents=True, exist_ok=True)

CANVAS_W, CANVAS_H = 1200, 900  # 4:3
MARGIN = 0.06
BG = (255, 255, 255)


def norm(s: str) -> str:
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    s = re.sub(r'[^a-z0-9]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def slug(s: str) -> str:
    return norm(s).replace(' ', '-')[:70]


def emoldurar(pix: fitz.Pixmap, destino: Path):
    img = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    max_w = int(CANVAS_W * (1 - 2 * MARGIN))
    max_h = int(CANVAS_H * (1 - 2 * MARGIN))
    ratio = min(max_w / img.width, max_h / img.height)
    novo = img.resize((max(1, int(img.width * ratio)), max(1, int(img.height * ratio))), Image.LANCZOS)
    canvas = Image.new('RGB', (CANVAS_W, CANVAS_H), BG)
    canvas.paste(novo, ((CANVAS_W - novo.width) // 2, (CANVAS_H - novo.height) // 2))
    canvas.save(destino, 'JPEG', quality=88, optimize=True)


doc = fitz.open(PDF)
resultado = []

for pno in range(len(doc)):
    page = doc[pno]
    d = page.get_text('dict')
    imgs = [b for b in d['blocks'] if b['type'] == 1]
    caps = []
    for b in d['blocks']:
        if b['type'] == 0:
            txt = ' '.join(s['text'] for l in b['lines'] for s in l['spans']).strip()
            if txt:
                caps.append({'bbox': fitz.Rect(b['bbox']), 'texto': txt})
    if not imgs or not caps:
        print(f'pagina {pno}: ignorada (imgs={len(imgs)} caps={len(caps)})')
        continue

    # para cada legenda, achar a imagem mais proxima acima dela
    for cap in caps:
        cb = cap['bbox']
        melhor, melhor_dist = None, 1e9
        for im in imgs:
            ib = fitz.Rect(im['bbox'])
            # distancia vertical do rodape da imagem ao topo da legenda
            dv = cb.y0 - ib.y1
            if dv < -30:  # legenda muito acima da imagem, ignora
                continue
            # sobreposicao horizontal
            ov = min(ib.x1, cb.x1) - max(ib.x0, cb.x0)
            score = max(dv, 0) + (0 if ov > 0 else abs(ov) * 2)
            if score < melhor_dist:
                melhor_dist, melhor = score, im
        if melhor is None:
            melhor = imgs[0]
        ib = fitz.Rect(melhor['bbox'])
        pix = page.get_pixmap(clip=ib, matrix=fitz.Matrix(2.5, 2.5), alpha=False)
        nome_arq = f'{slug(cap["texto"])}.jpg'
        emoldurar(pix, OUT / nome_arq)
        resultado.append({'pagina': pno, 'legenda': cap['texto'], 'norm': norm(cap['texto']), 'arquivo': f'/assets/reais/{nome_arq}'})
        print(f'pagina {pno}: {cap["texto"][:60]} -> {nome_arq}')

(OUT / '_mapa.json').write_text(json.dumps(resultado, ensure_ascii=False, indent=1))
print(f'TOTAL: {len(resultado)} legendas extraidas')
