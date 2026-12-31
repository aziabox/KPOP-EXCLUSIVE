"""Génère toutes les tailles du logo depuis media/logo-source.webp (nécessite Pillow)."""
from PIL import Image, ImageDraw
src = Image.open('media/logo-source.webp').convert('RGBA')
box = src.getchannel('A').point(lambda a: 255 if a > 128 else 0).getbbox()
print('cercle', box)
NAVY = (51, 73, 96, 255)
flat = Image.new('RGBA', src.size, NAVY); flat.alpha_composite(src)
# L'anneau blanc est transparent dans le fichier source : on le remplit
white = Image.new('RGBA', src.size, (255, 255, 255, 255)); white.alpha_composite(src)
cx, cy, r = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2, (box[3] - box[1]) / 2 - .5

def circle(img, size):
    m = Image.new('L', (size * 4, size * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, size * 4 - 1, size * 4 - 1), fill=255)
    img = img.copy(); img.putalpha(m.resize((size, size), Image.LANCZOS)); return img

def full(size):
    return circle(white.resize((size, size), Image.LANCZOS, box=(cx - r, cy - r, cx + r, cy + r)), size)

def symbol(size, ring=True):
    """Version simplifiée (disque et note seuls) pour les très petites tailles."""
    im = flat.resize((size, size), Image.LANCZOS, box=(208 - 47, 191 - 47, 208 + 47, 191 + 47)).convert('RGBA')
    k = 94 / size  # efface le texte situé sous le symbole
    ImageDraw.Draw(im).rectangle((0, (229 - 144) / k, size, size), fill=NAVY)
    return circle(im, size) if ring else im

full(168).save('public/logo-168.webp', quality=92)
full(192).save('public/logo-192.png', optimize=True)
full(512).save('public/logo-512.png', optimize=True)
symbol(96).save('public/favicon-96.png', optimize=True)
symbol(180, False).convert('RGB').save('public/apple-touch-icon.png', optimize=True)
symbol(48).save('public/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
