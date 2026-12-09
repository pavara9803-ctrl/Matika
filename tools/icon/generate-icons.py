# භාවිතය:  python3 tools/icon/generate-icons.py
# tools/icon/source.jpg (1600x1600: සුදු පසුබිම, රන් රාමුව, ධර්ම චක්‍රය + පුස්කොළ පොත, "මාතිකා / MATIKA")
# මූලාශ්‍රයෙන් ඇප් එකේ සියලු icon ප්‍රමාණ ජනනය කරයි.
import base64, glob, io, os
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
ICONS = os.path.join(ROOT, 'assets', 'icons')
SRC = Image.open(os.path.join(os.path.dirname(__file__), 'source.jpg')).convert('RGB')
WHITE = (255, 255, 255)

# මූලාශ්‍රයේ ස්ථාන (source px)
FRAME = (154, 135, 1446, 1465)      # රන් රාමුවේ පිටත දාරය
FRAME_R = 0.2                       # රාමුවේ කොන් අරය (පළලේ අනුපාතයක් ලෙස)
CONTENT_C = (802, 822)              # ධර්ම චක්‍රය + අකුරු මධ්‍යය
EMBLEM_C = (802, 672)               # ධර්ම චක්‍රයේ මධ්‍යය

# රාමුව ඉවත් කළ (සුදු පසුබිමේ අන්තර්ගතය පමණක් ඇති) පිටපත
_m = Image.new('L', SRC.size, 0)
_i = 48  # රාමුවේ ඝනකම + ආරක්ෂිත ඉඩ
ImageDraw.Draw(_m).rounded_rectangle((FRAME[0] + _i, FRAME[1] + _i, FRAME[2] - _i, FRAME[3] - _i),
                                     radius=int((FRAME[2] - FRAME[0]) * FRAME_R) - _i, fill=255)
CLEAN = Image.composite(SRC, Image.new('RGB', SRC.size, WHITE), _m)

def region(cx, cy, side, src=None):
    # මූලාශ්‍රයෙන් පිටත කොටස් සුදු පසුබිමෙන් පුරවයි
    src = src or CLEAN
    h = side // 2
    out = Image.new('RGB', (side, side), WHITE)
    x0, y0 = cx - h, cy - h
    bx = (max(x0, 0), max(y0, 0), min(x0 + side, src.width), min(y0 + side, src.height))
    out.paste(src.crop(bx), (bx[0] - x0, bx[1] - y0))
    return out

def framed(size):
    # රන් රාමුව icon එකේ දාරයටම (full-bleed)
    return SRC.crop(FRAME).resize((size, size), Image.LANCZOS)

def emblem(size):
    # කුඩා icon (≤48px): අකුරු කියවිය නොහැකි නිසා ධර්ම චක්‍රය පමණි
    im = region(*EMBLEM_C, 820).resize((size, size), Image.LANCZOS)
    return im.filter(ImageFilter.UnsharpMask(radius=0.6, percent=60, threshold=2))

def square(size):
    return emblem(size) if size <= 48 else framed(size)

def maskable(size):
    # රාමුව නැතිව, අන්තර්ගතය මධ්‍ය 80% රවුම තුළ
    return region(*CONTENT_C, 1720).resize((size, size), Image.LANCZOS)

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
    return rounded(square(size), FRAME_R if size > 48 else 0.22)

def wide(w, h):
    # සුදු පසුබිම මැද, රාමු සහිත icon එක උසෙන් 80%
    out = Image.new('RGBA', (w, h), WHITE + (255,))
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
svg(rounded(emblem(192), 0.22), os.path.join(ICONS, 'favicon.svg'))
svg(maskable(512), os.path.join(ICONS, 'icon-maskable.svg'))

# Android native ඇප් එක
RES = os.path.join(ROOT, 'android-native', 'app', 'src', 'main', 'res')
for path in glob.glob(os.path.join(RES, 'mipmap-*', 'ic_launcher*.png')):
    n = Image.open(path).size[0]
    if path.endswith('_round.png'):
        save_png(rounded(region(*CONTENT_C, 1520).resize((n, n), Image.LANCZOS), circle=True), path)
    else:
        save_png(icon_rounded(n), path)

# Windows / macOS / Linux desktop ඇප් එක (Tauri)
TAURI = os.path.join(ROOT, 'desktop-app', 'src-tauri', 'icons')
for name, n in [('32x32.png', 32), ('128x128.png', 128), ('128x128@2x.png', 256), ('icon.png', 512)]:
    save_png(icon_rounded(n), os.path.join(TAURI, name))
ico_sizes = [16, 24, 32, 48, 64, 128, 256]
ico = [icon_rounded(n) for n in ico_sizes]
ico[-1].save(os.path.join(TAURI, 'icon.ico'), sizes=[(n, n) for n in ico_sizes], append_images=ico[:-1])
print('icons generated')
