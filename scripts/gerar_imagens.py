"""Gera imagens de categoria para o catalogo LOCA Equipamentos via Gemini Nano Banana.
Uso: python3 /app/scripts/gerar_imagens.py
Saida: /app/frontend/public/assets/categorias/<slug>.png
"""
import asyncio
import base64
import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv("/app/backend/.env")

from emergentintegrations.llm.chat import LlmChat, UserMessage

OUT_DIR = Path("/app/frontend/public/assets/categorias")
OUT_DIR.mkdir(parents=True, exist_ok=True)

STYLE = (
    "Professional studio product photograph for an industrial equipment rental catalog. "
    "Single equipment centered, three-quarter view, on a clean seamless very light gray background, "
    "soft even studio lighting, subtle floor shadow, crisp details, realistic, high quality. "
    "Absolutely no text, no logos, no watermarks, no people, no prices."
)

PROMPTS = {
    "domestico": "A yellow and black gasoline high-pressure washer machine with wheels and hose reel. " + STYLE,
    "eletricas": "A professional corded angle grinder power tool, dark gray and black body. " + STYLE,
    "jardinagem": "A gasoline push lawn mower with grass catcher, green and black. " + STYLE,
    "obras": "An orange electric concrete mixer (betoneira) with steel drum on a frame with wheels. " + STYLE,
    "pintura": "An electric airless paint sprayer machine with hose and spray gun, blue body on a small cart. " + STYLE,
    "ferramentas": "A neat arranged set of masonry SDS drill bits and chisels for rotary hammer, standing upright. " + STYLE,
    "pesadas": "A yellow backhoe loader (retroescavadeira) heavy construction machine. " + STYLE,
}


async def gerar(slug: str, prompt: str) -> bool:
    out = OUT_DIR / f"{slug}.png"
    try:
        chat = LlmChat(
            api_key=os.environ["EMERGENT_LLM_KEY"],
            session_id=f"loca-img-{slug}",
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
        print(f"FALHA {slug}: sem imagem na resposta", flush=True)
    except Exception as e:
        print(f"FALHA {slug}: {e}", flush=True)
    return False


async def main():
    for slug, prompt in PROMPTS.items():
        if (OUT_DIR / f"{slug}.png").exists():
            print(f"PULA {slug} (ja existe)", flush=True)
            continue
        await gerar(slug, prompt)
    print("CONCLUIDO", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
