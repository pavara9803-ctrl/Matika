# භාවිතය:  python3 tools/icon/generate-icons.py
# tools/icon/icon-maroon.jpg ("Deep Maroon" icon: තද මෙරූන් පසුබිම, රන් රාමුව, ධර්ම චක්‍රය + නෙලුම් මල + පොත)
# වෙතින් ඇප් එකේ සියලු icon ප්‍රමාණ ජනනය කරයි.
import base64, glob, io, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
ICONS = os.path.join(ROOT, 'assets', 'icons')
SRC = Image.open(os.path.join(os.path.dirname(__file__), 'icon-maroon.jpg')).convert('RGB')

# මූලාශ්‍රයේ ස්ථාන (source px)
FRAME = (165, 165, 857, 866)        # රන් රාමුවේ පිටත දාරය
FRAME_R = 0.22                      # රාමුවේ කොන් අරය (පළලේ අනුපාතයක් ලෙස)
CORE_C = (512, 500)                 # ධර්ම චක්‍රය + නෙලුම + පොත මධ්‍යය
M = 2048                            # master ප්‍රමාණය

# රාමුවෙන් පිටත මෙරූන් පසුබිමේ සාමාන්‍ය වර්ණය (පිරවීමට)
_edge = np.asarray(SRC.crop((0, 0, SRC.width, 60))).reshape(-1, 3)
BG = tuple(int(v) for v in _edge.mean(0))

def region(cx, cy, side):
    # (cx, cy) මැදි කොට side ප්‍රමාණයේ කොටුවක්; මූලාශ්‍රයෙන් පිටත කොටස් BG වලින් පුරවයි
    h = side // 2
    out = Image.new('RGB', (side, side), BG)
    x0, y0 = cx - h, cy - h
    bx = (max(x0, 0), max(y0, 0), min(x0 + side, SRC.width), min(y0 + side, SRC.height))
    out.paste(SRC.crop(bx), (bx[0] - x0, bx[1] - y0))
    return out

def master(im):
    return im.resize((M, M), Image.LANCZOS)

FULL = master(SRC.crop(FRAME))                       # රාමු සහිත icon (රාමුව දාරයටම)
TINY = master(region(*CORE_C, 560))                  # ≤48px: රාමුව නොමැතිව, රූපය විශාලව
_framed = SRC.crop((140, 140, 882, 882))             # රාමුව + ඒ වටා ටිකක් පසුබිම
_c = Image.new('RGB', (1000, 1000), BG); _c.paste(_framed, ((1000 - 742) // 2, (1000 - 742) // 2))
MASK = master(_c)                                    # maskable: රූපය මධ්‍ය 80% රවුම තුළ
ROUND = MASK                                         # Android රවුම් icon: රවුම තුළ රාමු සහිත icon එක

def shrink(m, size):
    im = m.resize((size, size), Image.LANCZOS)
    if size <= 256:
        im = im.filter(ImageFilter.UnsharpMask(radius=0.8 if size > 48 else 0.5, percent=70, threshold=2))
    return im

def square(size):
    return shrink(TINY if size <= 48 else FULL, size)

def maskable(size):
    return shrink(MASK, size)

def rounded(im, r_frac=FRAME_R, circle=False):
    n = im.size[0]; k = 4
    m = Image.new('L', (n * k, n * k), 0)
    d = ImageDraw.Draw(m)
    if circle: d.ellipse((0, 0, n * k - 1, n * k - 1), fill=255)
    else: d.rounded_rectangle((0, 0, n * k - 1, n * k - 1), radius=int(n * k * r_frac), fill=255)
    out = im.convert('RGBA'); out.putalpha(m.resize((n, n), Image.LANCZOS))
    return out

def icon_rounded(size):
    # විනිවිද කොන් සහිත icon: රාමුවේ හැඩයටම කපයි
    return rounded(square(size), FRAME_R)

def wide(w, h):
    # මෙරූන් පසුබිම මැද, රාමු සහිත icon එක උසෙන් 80%
    out = Image.new('RGBA', (w, h), BG + (255,))
    s = int(h * 0.8)
    out.alpha_composite(icon_rounded(s), ((w - s) // 2, (h - s) // 2))
    return out

def save_png(im, path):
    im.save(path, optimize=True)

def svg(png_im, path):
    b = io.BytesIO(); png_im.save(b, 'PNG', optimize=True)
    data = base64.b64encode(b.getvalue()).decode()
    with open(path, 'w') as f:
        f.write('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512">'
                f'<image width="512" height="512" xlink:href="data:image/png;base64,{data}"/></svg>')

for path in glob.glob(os.path.join(ICONS, '*.png')):
    name = os.path.basename(path)
    w, h = Image.open(path).size
    if name.startswith('maskable-'): save_png(maskable(w), path)
    elif w != h: save_png(wide(w, h), path)
    elif name.startswith(('Square44x44Logo', 'StoreLogo')): save_png(icon_rounded(w), path)
    else: save_png(square(w), path)

square(1080).save(os.path.join(ICONS, 'share-icon.jpg'), quality=90)
svg(icon_rounded(512), os.path.join(ICONS, 'icon.svg'))
svg(rounded(shrink(TINY, 192), 0.22), os.path.join(ICONS, 'favicon.svg'))
svg(maskable(512), os.path.join(ICONS, 'icon-maskable.svg'))

# Android native ඇප් එක
RES = os.path.join(ROOT, 'android-native', 'app', 'src', 'main', 'res')
for path in glob.glob(os.path.join(RES, 'mipmap-*', 'ic_launcher*.png')):
    n = Image.open(path).size[0]
    if path.endswith('_round.png'):
        save_png(rounded(shrink(ROUND, n), circle=True), path)
    else:
        save_png(icon_rounded(n), path)

# Windows / macOS / Linux desktop ඇප් එක (Tauri)
TAURI = os.path.join(ROOT, 'desktop-app', 'src-tauri', 'icons')
for name, n in [('32x32.png', 32), ('128x128.png', 128), ('128x128@2x.png', 256), ('icon.png', 512)]:
    save_png(icon_rounded(n), os.path.join(TAURI, name))
ico_sizes = [16, 24, 32, 48, 64, 128, 256]
ico = [icon_rounded(n) for n in ico_sizes]
ico[-1].save(os.path.join(TAURI, 'icon.ico'), sizes=[(n, n) for n in ico_sizes], append_images=ico[:-1])
print('icons generated, BG =', '#%02X%02X%02X' % BG)
