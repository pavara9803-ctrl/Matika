# භාවිතය:  python3 tools/icon/generate-icons.py
# tools/icon/icon-source.png (දුඹුරු රවුම් කොන් රාමුව, ක්‍රීම් පසුබිම, දුඹුරු ධර්ම චක්‍රය + විවෘත පොත)
# වෙතින් ඇප් එකේ සියලු icon ප්‍රමාණ ජනනය කරයි.
#   FRAMED : මුල් රූපය — රාමුවෙන් පිටත කළු කොන් විනිවිද කර ඇත (රවුම් කොන් icon)
#   CLEAN  : රාමුව ඉවත් කර ක්‍රීම් පසුබිම පමණක් (maskable / රවුම් icon — OS එකම හැඩය කපයි)
import base64, glob, io, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
ICONS = os.path.join(ROOT, 'assets', 'icons')
SRC = Image.open(os.path.join(os.path.dirname(__file__), 'icon-source.png')).convert('RGB')
A = np.asarray(SRC).astype(np.int16)
N = SRC.width
M = 2048                            # master ප්‍රමාණය
FRAME_C = (118, 43, 1)              # රාමුවේ දුඹුරු වර්ණය

def border_component(mask):
    # රූපයේ දාරය ස්පර්ශ කරන mask කොටස් පමණක්
    lab, _ = ndimage.label(mask)
    ids = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    return np.isin(lab, list(ids))

# 1. කොන්වල කළු කොටස → විනිවිද (දාරය සුමට කිරීමට රතු නාලිකාවෙන් alpha)
black = border_component(A.max(2) < 40)
edge = ndimage.binary_dilation(black, iterations=4) & ~black
alpha = np.full(A.shape[:2], 255, np.uint8)
alpha[black] = 0
alpha[edge] = np.clip(A[..., 0][edge] * 255 // 112, 0, 255).astype(np.uint8)
rgb = A.copy().astype(np.uint8)
rgb[black | edge] = FRAME_C
FRAMED = Image.fromarray(np.dstack([rgb, alpha]), 'RGBA')

# 2. රාමුව (දාරයට සම්බන්ධ ක්‍රීම් නොවන කොටස) ක්‍රීම් වලින් වසා CLEAN සාදයි
cream = (A[..., 0] > 200) & (A[..., 1] > 165)
frame = ndimage.binary_dilation(border_component(~cream), iterations=9)   # රාමුවේ ඇතුළත දීප්ත රේඛාවද ඇතුළුව
inner = ndimage.binary_dilation(frame, iterations=14) & ~frame          # රාමුවට ආසන්න ක්‍රීම් තීරුව
BG = tuple(int(v) for v in A[inner].mean(0))
# රාමුව සහ පිටත කොටස, ඇතුළත ක්‍රීම් පසුබිමේ ආසන්නතම වර්ණයෙන් පුරවා (වර්ණ ශ්‍රේණිය නොකැඩී) බොඳ කරයි
PAD = 400
big = np.pad(A.astype(np.float32), ((PAD, PAD), (PAD, PAD), (0, 0)))
out = np.pad(frame, PAD, constant_values=True)
_, (iy, ix) = ndimage.distance_transform_edt(out, return_indices=True)
big = big[iy, ix]
soft = np.dstack([ndimage.gaussian_filter(big[..., c], 30) for c in range(3)])
w = ndimage.gaussian_filter(ndimage.binary_dilation(out, iterations=12).astype(np.float32), 8)[..., None]
cl = np.clip(big * (1 - w) + soft * w, 0, 255).astype(np.uint8)
CLEAN = Image.fromarray(cl, 'RGB')
cl = cl[PAD:-PAD, PAD:-PAD]

# චිත්‍රයේ (චක්‍රය + පොත) සීමා — CLEAN හි පසුබිමට වඩා අඳුරු pixel
ys, xs = np.where((np.abs(cl.astype(int) - BG).sum(2) > 90) & ~frame)
CX, CY = (int(xs.min()) + int(xs.max())) // 2, (int(ys.min()) + int(ys.max())) // 2
RAD = int(np.sqrt((xs - CX) ** 2 + (ys - CY) ** 2).max())   # මධ්‍යයේ සිට දුරම ලක්ෂ්‍යය

def region(cx, cy, side):
    # CLEAN (PAD px දිගු කළ) වෙතින් (cx, cy) මැදි කොට side ප්‍රමාණයේ කොටුවක්
    h = side // 2
    assert h <= N // 2 + PAD, 'side too large'
    return CLEAN.crop((cx - h + PAD, cy - h + PAD, cx - h + PAD + side, cy - h + PAD + side))

def master(im):
    return im.resize((M, M), Image.LANCZOS)

FULL = master(FRAMED)                                             # රාමුව සහිත (විනිවිද කොන්)
SQ = Image.new('RGBA', FRAMED.size, FRAME_C + (255,)); SQ.alpha_composite(FRAMED)
SQUARE = master(SQ.convert('RGB'))                                # පාරාන්ධ හතරැස් (iOS / Android OS කොන් කපයි)
MASK = master(region(CX, CY, int(RAD / 0.40)))                    # maskable: චිත්‍රය මධ්‍ය 80% රවුම තුළ
ROUND = master(region(CX, CY, int(RAD / 0.44)))                   # Android රවුම් icon

def shrink(m, size):
    im = m.resize((size, size), Image.LANCZOS)
    if size <= 256:
        im = im.filter(ImageFilter.UnsharpMask(radius=0.8 if size > 48 else 0.5, percent=70, threshold=2))
    return im

def square(size):
    return shrink(SQUARE, size)

def maskable(size):
    return shrink(MASK, size)

def icon_rounded(size):
    # රාමුව සහිත, විනිවිද රවුම් කොන් icon
    return shrink(FULL, size)

def circle_icon(size):
    im = shrink(ROUND, size).convert('RGBA'); k = 4; n = size
    m = Image.new('L', (n * k, n * k), 0); d = ImageDraw.Draw(m)
    d.ellipse((0, 0, n * k - 1, n * k - 1), fill=255)
    ring = Image.new('RGBA', (n * k, n * k), (0, 0, 0, 0)); dr = ImageDraw.Draw(ring)
    dr.ellipse((0, 0, n * k - 1, n * k - 1), outline=FRAME_C + (255,), width=max(k, int(n * k * 0.035)))
    im.alpha_composite(ring.resize((n, n), Image.LANCZOS))
    im.putalpha(m.resize((n, n), Image.LANCZOS))
    return im

def wide(w, h):
    # පසුබිම් වර්ණය මැද, රවුම් කොන් සහිත icon එක උසෙන් 80%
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
    elif name.startswith(('Square44x44Logo', 'StoreLogo', 'Square150x150Logo', 'LargeTile', 'SmallTile')): save_png(icon_rounded(w), path)
    else: save_png(square(w), path)

square(1080).convert('RGB').save(os.path.join(ICONS, 'share-icon.jpg'), quality=90)
svg(icon_rounded(512), os.path.join(ICONS, 'icon.svg'))
svg(icon_rounded(192), os.path.join(ICONS, 'favicon.svg'))
svg(maskable(512), os.path.join(ICONS, 'icon-maskable.svg'))

# Android native ඇප් එක
RES = os.path.join(ROOT, 'android-native', 'app', 'src', 'main', 'res')
for path in glob.glob(os.path.join(RES, 'mipmap-*', 'ic_launcher*.png')):
    n = Image.open(path).size[0]
    if path.endswith('_round.png'):
        save_png(circle_icon(n), path)
    else:
        save_png(icon_rounded(n), path)

# Windows / macOS / Linux desktop ඇප් එක (Tauri)
TAURI = os.path.join(ROOT, 'desktop-app', 'src-tauri', 'icons')
for name, n in [('32x32.png', 32), ('128x128.png', 128), ('128x128@2x.png', 256), ('icon.png', 512)]:
    save_png(icon_rounded(n), os.path.join(TAURI, name))
ico_sizes = [16, 24, 32, 48, 64, 128, 256]
ico = [icon_rounded(n) for n in ico_sizes]
ico[-1].save(os.path.join(TAURI, 'icon.ico'), sizes=[(n, n) for n in ico_sizes], append_images=ico[:-1])
print('icons generated, BG =', '#%02X%02X%02X' % BG, 'centre', (CX, CY), 'radius', RAD)
