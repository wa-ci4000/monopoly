"""
Erzeugt die App-Icons aus resources/icon-source.jpg:
- Android-Launcher (mipmap-mdpi … xxxhdpi) als ic_launcher.png und ic_launcher_round.png
- Web-Icon public/icon-512.png (Favicon und Homescreen)
Aufruf: python3 scripts/make_icons.py
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'resources/icon-source.jpg')
SIZES = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}

def square(img: Image.Image, size: int) -> Image.Image:
    return img.convert('RGB').resize((size, size), Image.LANCZOS).convert('RGBA')

def round_mask(img: Image.Image) -> Image.Image:
    size = img.size[0]
    mask = Image.new('L', (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
    out = img.copy()
    out.putalpha(mask)
    return out

def main():
    src = Image.open(SRC)
    res = os.path.join(ROOT, 'android/app/src/main/res')
    for density, px in SIZES.items():
        d = os.path.join(res, f'mipmap-{density}')
        os.makedirs(d, exist_ok=True)
        icon = square(src, px)
        icon.save(os.path.join(d, 'ic_launcher.png'), optimize=True)
        round_mask(icon).save(os.path.join(d, 'ic_launcher_round.png'), optimize=True)
        # Adaptive Icons (Android 8+) würden die Standard-Vektorgrafik nutzen: entfernen,
        # damit das Bild oben überall angezeigt wird.
    for name in ('ic_launcher.xml', 'ic_launcher_round.xml'):
        p = os.path.join(res, 'mipmap-anydpi-v26', name)
        if os.path.exists(p):
            os.remove(p)
    square(src, 512).save(os.path.join(ROOT, 'public/icon-512.png'), optimize=True)
    print('Icons erzeugt')

if __name__ == '__main__':
    main()
