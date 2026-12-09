# භාවිතය:  python3 tools/icon/generate-icons.py
# tools/icon/source.jpg ("මාතිකා / MATIKA" අකුරු) සහ tools/icon/emblem.png (නෙලුම් මල + ධර්ම චක්‍රය + පොත)
# මූලාශ්‍රයන්ගෙන් ඇප් එකේ සියලු icon ප්‍රමාණ ජනනය කරයි.
import base64, glob, io, os
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
ICONS = os.path.join(ROOT, 'assets', 'icons')
SRC = Image.open(os.path.join(os.path.dirname(__file__), 'source.jpg')).convert('RGB')
WHITE = (255, 255, 255)

import numpy as np

FRAME_R = 0.2                       # රාමුවේ කොන් අරය (පළලේ අනුපාතයක් ලෙස)
GOLD = (0xCC, 0x8E, 0x22)           # තද කළ රන් වර්ණය (සුදු පසුබිමේ වඩා පැහැදිලි)

# මූලාශ්‍රයේ කොටස් (source px)
SINHALA = (472, 1096, 1125, 1252)   # "මාතිකා"
LATIN = (573, 1283, 1026, 1347)     # "MATIKA"

def enhance(im):
    # රන් වර්ණය තද කර, කොළ වර්ණය ගැඹුරු කරයි (contrast වැඩි කිරීමට)
    a = np.asarray(im).astype(float) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(2), a.min(2)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    gold = (r >= g) & (g >= b) & (sat > 0.05)
    t = np.clip((1 - b) / (1 - 93 / 255), 0, 1)[..., None]
    gold_px = (1 - t) + t * (np.array(GOLD) / 255)
    out = np.where(gold[..., None], gold_px, a)
    green = (g > r) & (sat > 0.1)
    out = np.where(green[..., None], out * 0.85, out)
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype('uint8'))

SRC = enhance(SRC)

# නෙලුම් මල + ධර්ම චක්‍රය + පොත (tools/icon/emblem.png — extract-emblem.py මගින් සාදන ලද)
def _load(name):
    e = Image.open(os.path.join(os.path.dirname(__file__), name)).convert('RGBA')
    e = e.resize((800, round(e.height * 800 / e.width)), Image.LANCZOS)   # අකුරු වලට සාපේක්ෂ ප්‍රමාණය
    out = Image.new('RGBA', e.size, WHITE + (255,))
    out.alpha_composite(e)
    return out.convert('RGB')

EMBLEM = _load('emblem.png')              # වටේ තිත් / රවුම් රේඛා සහිත
EMBLEM_PLAIN = _load('emblem-plain.png')  # කුඩා icon සඳහා: සලකුණු නොමැතිව
M = 2048                            # master ප්‍රමාණය

def parts(boxes, gap=0.03):
    # කොටස් (source box හෝ රූප) සිරස්ව එක් කර, සුදු පසුබිමේ එක් රූපයක් සාදයි
    crops = [b if isinstance(b, Image.Image) else SRC.crop(b) for b in boxes]
    g = int(gap * SRC.height)
    w = max(c.width for c in crops); h = sum(c.height for c in crops) + g * (len(crops) - 1)
    out = Image.new('RGB', (w, h), WHITE); y = 0
    for c in crops:
        out.paste(c, ((w - c.width) // 2, y)); y += c.height + g
    return out

def place(content, frac_h, frac_w=0.9, frame=False):
    # content එක M×M සුදු canvas එක මැදට, උසින් frac_h / පළලින් frac_w ට නොවැඩි ලෙස
    canvas = Image.new('RGB', (M, M), WHITE)
    k = min(frac_h * M / content.height, frac_w * M / content.width)
    c = content.resize((int(content.width * k), int(content.height * k)), Image.LANCZOS)
    canvas.paste(c, ((M - c.width) // 2, (M - c.height) // 2))
    if frame:
        t = int(M * 0.045)
        d = ImageDraw.Draw(canvas)
        # outline එක box එක ඇතුළට අඳින නිසා රාමුව icon එකේ දාරයටම පිහිටයි
        d.rounded_rectangle((0, 0, M - 1, M - 1), radius=int(M * FRAME_R), outline=GOLD, width=t)
    return canvas

FULL = place(parts([EMBLEM, SINHALA, LATIN]), 0.76, 0.8, frame=True)    # විශාල icon
MID = place(parts([EMBLEM_PLAIN, SINHALA]), 0.78, 0.8, frame=True)            # 49–128px: "MATIKA" නොමැතිව
TINY = place(EMBLEM_PLAIN, 0.94, 0.94)                                        # ≤48px: emblem එක පමණි
MASK = place(parts([EMBLEM, SINHALA]), 0.6, 0.6)                        # maskable: මධ්‍ය 80% රවුම තුළ

def shrink(master, size):
    im = master.resize((size, size), Image.LANCZOS)
    if size <= 256:
        im = im.filter(ImageFilter.UnsharpMask(radius=0.8 if size > 48 else 0.5, percent=70, threshold=2))
    return im

def square(size):
    return shrink(TINY if size <= 48 else MID if size <= 128 else FULL, size)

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
svg(rounded(shrink(TINY, 192), 0.22), os.path.join(ICONS, 'favicon.svg'))
svg(maskable(512), os.path.join(ICONS, 'icon-maskable.svg'))

# Android native ඇප් එක
RES = os.path.join(ROOT, 'android-native', 'app', 'src', 'main', 'res')
for path in glob.glob(os.path.join(RES, 'mipmap-*', 'ic_launcher*.png')):
    n = Image.open(path).size[0]
    if path.endswith('_round.png'):
        save_png(rounded(shrink(place(parts([EMBLEM, SINHALA]), 0.66, 0.66), n), circle=True), path)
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
