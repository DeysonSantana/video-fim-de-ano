from collections import deque
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "public" / "Personagens"
OUT_DIR = ROOT / "public" / "v3-sprites"

CHARS = {
    "alessandra": ("alessandra-corpo.jpeg", "alexandra-reacoes.jpeg"),
    "bruno": ("bruno-corpo.jpeg", "bruno-reacoes.jpeg"),
    "carla": ("carla-corpo.jpeg", "carla-reações.jpeg"),
    "edson": ("edson-corpo.jpeg", "edson-reações.jpeg"),
    "fernanda": ("fernanda-corpo.jpeg", "fernanda-reaçoes.jpeg"),
    "geovana": ("geovana-corpo.jpeg", "geovana-reacoes.jpeg"),
    "goretti": ("goretti-corpo.jpeg", "goretti-reações.jpeg"),
    "irani": ("irani-corpo.jpeg", "irani-reacoes.jpeg"),
    "jaquinson": ("jaquinson-corpo.jpeg", "jaquinson-reacoes.jpeg"),
    "jefferson": ("jeferson-corpo.jpeg", "jeferson-reacoes.jpeg"),
    "junho": ("junho-corpo.jpeg", "junho-reacoes.jpeg"),
    "karina": ("karina-corpo.jpeg", "karina-reacoes.jpeg"),
    "laize": ("laize-corpo.jpeg", "laize-reacoes.jpeg"),
    "max": ("max-corpo.jpeg", "max-reacoes.jpeg"),
    "miguel": ("Miguel-corpo.jpeg", "miguel-reacoes.jpeg"),
    "moises": ("moises-corpo.jpeg", "moises-reacoes.jpeg"),
    "renan": ("renan-corpo.jpeg", "renan-reações.jpeg"),
    "shirley": ("shirley-corpo.jpeg", "shirley-reaçoes.jpeg"),
    "thaise": ("taise-corpo.jpeg", "taise-reacoes.jpeg"),
}

POSES = ["wave", "explain", "think", "surprised", "sassy", "laugh"]


def remove_exterior_black(img: Image.Image, thresh: int = 9) -> Image.Image:
    rgba = img.convert("RGBA")
    w, h = rgba.size
    pix = rgba.load()

    def is_bg(r: int, g: int, b: int) -> bool:
        return max(r, g, b) <= thresh

    visited = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()

    # Seed from all 4 outer edges
    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = pix[x, y]
            if is_bg(r, g, b):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, _ = pix[x, y]
            if is_bg(r, g, b):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))

    # 4-connected BFS flood fill
    while q:
        cx, cy = q.popleft()
        pix[cx, cy] = (0, 0, 0, 0)
        if cx > 0:
            nidx = cy * w + (cx - 1)
            if not visited[nidx]:
                r, g, b, _ = pix[cx - 1, cy]
                if is_bg(r, g, b):
                    visited[nidx] = 1
                    q.append((cx - 1, cy))
        if cx + 1 < w:
            nidx = cy * w + (cx + 1)
            if not visited[nidx]:
                r, g, b, _ = pix[cx + 1, cy]
                if is_bg(r, g, b):
                    visited[nidx] = 1
                    q.append((cx + 1, cy))
        if cy > 0:
            nidx = (cy - 1) * w + cx
            if not visited[nidx]:
                r, g, b, _ = pix[cx, cy - 1]
                if is_bg(r, g, b):
                    visited[nidx] = 1
                    q.append((cx, cy - 1))
        if cy + 1 < h:
            nidx = (cy + 1) * w + cx
            if not visited[nidx]:
                r, g, b, _ = pix[cx, cy + 1]
                if is_bg(r, g, b):
                    visited[nidx] = 1
                    q.append((cx, cy + 1))

    # 1-pixel anti-alias edge feather pass
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            idx = y * w + x
            if visited[idx]:
                continue
            if (
                visited[idx - 1]
                or visited[idx + 1]
                or visited[idx - w]
                or visited[idx + w]
            ):
                r, g, b, _ = pix[x, y]
                m = max(r, g, b)
                if m <= 16:
                    pix[x, y] = (r, g, b, min(255, int(m * 12)))

    bbox = rgba.getbbox()
    if not bbox:
        return rgba
    x0, y0, x1, y1 = bbox
    pad = 4
    crop = rgba.crop((max(0, x0 - pad), max(0, y0 - pad), min(w, x1 + pad), min(h, y1 + pad)))
    return crop


def resize_max_height(img: Image.Image, max_h: int) -> Image.Image:
    w, h = img.size
    if h <= max_h:
        return img
    new_w = max(1, int(round(w * (max_h / h))))
    return img.resize((new_w, max_h), Image.Resampling.LANCZOS)


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # 1. Carreta sprite
    carreta_src = SRC_DIR / "carreta.jpeg"
    carreta_img = remove_exterior_black(Image.open(carreta_src), thresh=10)
    carreta_img.save(OUT_DIR / "carreta.png", "PNG")
    print(f"[prepare-v3] Saved carreta.png {carreta_img.size}")

    # 2. All 12 character sprites (corpo + 6 reaction poses)
    total = 1
    for char_id, (corpo_file, react_file) in CHARS.items():
        char_out = OUT_DIR / char_id
        char_out.mkdir(parents=True, exist_ok=True)

        corpo_img = remove_exterior_black(Image.open(SRC_DIR / corpo_file), thresh=9)
        corpo_img = resize_max_height(corpo_img, 900)
        corpo_img.save(char_out / "corpo.png", "PNG")
        total += 1

        sheet = Image.open(SRC_DIR / react_file)
        sw, sh = sheet.size
        cw = sw // 3
        ch = sh // 2

        for idx, pose in enumerate(POSES):
            col = idx % 3
            row = idx // 3
            x0 = col * cw
            y0 = row * ch
            x1 = sw if col == 2 else (col + 1) * cw
            y1 = sh if row == 1 else (row + 1) * ch
            cell = sheet.crop((x0, y0, x1, y1))
            cut = remove_exterior_black(cell, thresh=9)
            cut = resize_max_height(cut, 760)
            cut.save(char_out / f"{pose}.png", "PNG")
            total += 1

        print(f"[prepare-v3] Processed {char_id} (corpo + 6 poses)")

    print(f"[prepare-v3] Done! Total sprites saved: {total}")


if __name__ == "__main__":
    main()
