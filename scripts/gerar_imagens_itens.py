"""Gera imagens por tipo de equipamento (familias) para o catalogo LOCA.
Uso: python3 /app/scripts/gerar_imagens_itens.py
Saida: /app/frontend/public/assets/itens/<slug>.png
"""
import asyncio
import base64
import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv("/app/backend/.env")

from emergentintegrations.llm.chat import LlmChat, UserMessage

OUT_DIR = Path("/app/frontend/public/assets/itens")
OUT_DIR.mkdir(parents=True, exist_ok=True)

STYLE = (
    "Professional studio product photograph for an industrial equipment rental catalog. "
    "Single equipment centered, three-quarter view, on a clean seamless very light gray background, "
    "soft even studio lighting, subtle floor shadow, crisp details, realistic, high quality. "
    "Absolutely no text, no logos, no watermarks, no people, no prices."
)

PROMPTS = {
    # DOMESTICO
    "lavadora-pressao": "A yellow and black gasoline high-pressure washer machine with wheels and hose reel. " + STYLE,
    # ELETRICAS
    "aspirador": "A wet and dry vacuum cleaner with cylindrical drum and hose, black and yellow. " + STYLE,
    "esmerilhadeira": "A professional corded angle grinder power tool, dark gray and black body. " + STYLE,
    "parafusadeira": "A cordless drill driver with battery pack, black and yellow. " + STYLE,
    "furadeira-impacto": "A professional corded hammer drill, black and yellow body. " + STYLE,
    "lixadeira-cinta": "A corded belt sander power tool, dark body. " + STYLE,
    "lixadeira-orbital": "A corded orbital palm sander with rectangular base pad. " + STYLE,
    "lixadeira-roto": "A corded random orbital sander with round 5 inch pad. " + STYLE,
    "plaina": "An electric hand planer power tool, dark gray body. " + STYLE,
    "politriz": "A large electric polisher sander with side handle and 7 inch disc. " + STYLE,
    "serra-circular": "A corded circular saw with 7 inch blade, black and yellow. " + STYLE,
    "serra-corte-rapido": "A large abrasive chop saw cut-off machine with 14 inch disc on a base. " + STYLE,
    "serra-esquadria": "A 10 inch miter saw on a base, black and yellow. " + STYLE,
    "serra-marmore": "A handheld tile and marble cutter saw with 125mm diamond disc. " + STYLE,
    "serra-tico-tico": "A corded jigsaw power tool, black and yellow body. " + STYLE,
    # JARDINAGEM
    "cortador-grama": "A gasoline push lawn mower with grass catcher, green and black. " + STYLE,
    "podador": "A long-reach pole pruner with two-stroke engine and cutting bar at the tip. " + STYLE,
    "rachador-lenha": "A horizontal hydraulic log splitter machine with 13 ton ram, red steel frame. " + STYLE,
    "motosserra": "A gasoline chainsaw with orange and black body. " + STYLE,
    "rocadeira": "A gasoline brush cutter string trimmer with harness, orange and black. " + STYLE,
    "soprador": "A handheld gasoline leaf blower, orange and black. " + STYLE,
    "soprador-costal": "A backpack gasoline leaf blower with tube, orange and black. " + STYLE,
    # OBRAS
    "andaime": "A galvanized tubular steel scaffolding frame set with cross braces. " + STYLE,
    "rodizio": "A 6 inch rubber caster wheel with metal bracket for scaffolding. " + STYLE,
    "escora-sapata": "A galvanized adjustable steel prop shore for construction, extended. " + STYLE,
    "betoneira": "An orange electric concrete mixer with steel drum on a frame with wheels. " + STYLE,
    "compactador": "A vibratory plate compactor with gasoline engine, yellow and black. " + STYLE,
    "vibrador-concreto": "An electric concrete vibrator with poker hose, yellow motor unit. " + STYLE,
    "regua-vibratoria": "A power screed vibrating leveling ruler with gasoline engine on top of a 2.4m aluminum beam. " + STYLE,
    "gerador": "A portable gasoline power generator with frame, black and red. " + STYLE,
    "martelete": "A rotary hammer drill SDS plus with carrying case, black and yellow. " + STYLE,
    "martelo-rompedor": "A heavy electric demolition breaker hammer, black and yellow. " + STYLE,
    "motobomba": "A gasoline water pump with red frame and black engine. " + STYLE,
    "perfurador-solo": "A gasoline earth auger post hole digger with large drill bit, two handles. " + STYLE,
    "cortador-parede": "A handheld gasoline cut-off saw (power cutter) with 350mm diamond disc, orange and black. " + STYLE,
    "guincho-coluna": "An electric column hoist winch for construction with steel arm and cable. " + STYLE,
    "cortador-asfalto": "A walk-behind asphalt floor saw cutter with diamond blade and water tank, gasoline engine. " + STYLE,
    "politriz-piso": "A floor polishing machine for concrete floors with handle, 220V electric. " + STYLE,
    "alisadora": "A walk-behind power trowel concrete finishing machine with ring guard, Honda engine. " + STYLE,
    # PINTURA
    "escada": "An aluminum extension ladder, extended, silver. " + STYLE,
    "airless": "An electric airless paint sprayer machine with hose and spray gun, blue body on a small cart. " + STYLE,
    "compressor": "A 100 liter horizontal air compressor with red tank and motor on top, wheels. " + STYLE,
    # FERRAMENTAS
    "ponteiro-talhadeira": "A set of steel SDS chisels and pointed bits standing upright in a row. " + STYLE,
    "inserto": "A diamond insert segment for floor grinder, small metallic part macro shot. " + STYLE,
    "lixa-discos": "A fanned stack of round 5 inch sanding discs. " + STYLE,
    "broca-sds": "A set of SDS masonry drill bits of different sizes standing upright. " + STYLE,
    "disco-corte": "A stack of thin metal cutting abrasive discs. " + STYLE,
    "disco-diamantado": "A 4 inch diamond cutting disc blade. " + STYLE,
    "laminas-serra": "A set of jigsaw and reciprocating saw blades arranged in a row. " + STYLE,
    "ponta-ph2": "A long PH2 screwdriver bit macro shot. " + STYLE,
    # PESADAS
    "retroescavadeira": "A yellow backhoe loader heavy construction machine. " + STYLE,
    "caminhao-munk": "A white truck with a knuckle boom crane (munck) on the bed. " + STYLE,
    "pta": "A yellow articulating boom lift aerial work platform. " + STYLE,
    "polimento-piso": "An industrial floor grinding and polishing machine, electric. " + STYLE,
    "caminhao-basculante": "A white dump truck tipper, side view. " + STYLE,
    "container": "A 6 meter blue site office container with door and window. " + STYLE,
}


async def gerar(slug: str, prompt: str) -> bool:
    out = OUT_DIR / f"{slug}.png"
    try:
        chat = LlmChat(
            api_key=os.environ["EMERGENT_LLM_KEY"],
            session_id=f"loca-item-{slug}",
            system_message="You generate catalog product images.",
        )
        chat.with_model("gemini", "gemini-3.1-flash-image-preview").with_params(
            modalities=["image", "text"]
        )
        text, images = await chat.send_message_multimodal_response(UserMessage(text=prompt))
        if images:
            out.write_bytes(base64.b64decode(images[0]["data"]))
            print(f"OK {slug} ({out.stat().st_size} bytes)", flush=True)
            return True
        print(f"FALHA {slug}: sem imagem", flush=True)
    except Exception as e:
        print(f"FALHA {slug}: {str(e)[:200]}", flush=True)
    return False


async def main():
    pendentes = [s for s in PROMPTS if not (OUT_DIR / f"{s}.png").exists()]
    print(f"{len(pendentes)} imagens pendentes", flush=True)
    for slug in pendentes:
        await gerar(slug, PROMPTS[slug])
    faltando = [s for s in PROMPTS if not (OUT_DIR / f"{s}.png").exists()]
    # segunda tentativa para falhas
    for slug in faltando:
        print(f"RETRY {slug}", flush=True)
        await gerar(slug, PROMPTS[slug])
    print("CONCLUIDO", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
