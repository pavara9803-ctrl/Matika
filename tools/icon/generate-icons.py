# භාවිතය:  python3 tools/icon/generate-icons.py
# tools/icon/source.jpg (2000x2000) මූලාශ්‍රයෙන් ඇප් එකේ සියලු icon ප්‍රමාණ ජනනය කරයි.
import base64, glob, io, os
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
ICONS = os.path.join(ROOT, 'assets', 'icons')
SRC = Image.open(os.path.join(os.path.dirname(__file__), 'source.jpg')).convert('RGB')
CX, CY = 998, 1004          # emblem මධ්‍යය (source px)
BG = (54, 10, 11)           # source දාරයේ වර්ණය

def crop(side):
    h = side // 2
    return SRC.crop((CX - h, CY - h, CX + h, CY + h))

def square(size, side=None):
    # කුඩා icon වලදී emblem එක විශාල කිරීමට තදින් crop කරයි
    if side is None:
        side = 1060 if size <= 48 else 1180 if size <= 128 else 1260
    im = crop(side).resize((size, size), Image.LANCZOS)
    if size <= 64:
        im = im.filter(ImageFilter.UnsharpMask(radius=0.6, percent=60, threshold=2))
    return im

def maskable(size):
    return crop(1720).resize((size, size), Image.LANCZOS)

def wide(w, h):
    # emblem එක උසෙන් ~80%, පසුබිම දාර වර්ණයෙන් පුරවා, මායිම් මෘදුව මිශ්‍ර කරයි
    s = int(h * 1.05)
    tile = crop(1150).resize((s, s), Image.LANCZOS)
    out = Image.new('RGB', (w, h), BG)
    m = Image.new('L', (s, s), 0)
    ImageDraw.Draw(m).ellipse((s * .08, s * .08, s * .92, s * .92), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(s * .06))
    out.paste(tile, ((w - s) // 2, (h - s) // 2), m)
    return out

def rounded(im, r_frac=0.18, circle=False):
    n = im.size[0]; k = 4
    m = Image.new('L', (n * k, n * k), 0)
    d = ImageDraw.Draw(m)
    if circle: d.ellipse((0, 0, n * k - 1, n * k - 1), fill=255)
    else: d.rounded_rectangle((0, 0, n * k - 1, n * k - 1), radius=int(n * k * r_frac), fill=255)
    out = im.convert('RGBA'); out.putalpha(m.resize((n, n), Image.LANCZOS))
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
    elif name.startswith(('Square44x44Logo', 'StoreLogo')):
        # Windows taskbar / Start / Store: රවුම් කොන් සහිත, විනිවිද පෙනෙන කොන්
        save_png(rounded(square(w), 0.2), path)
    else: save_png(square(w), path)

square(1080, 1500).save(os.path.join(ICONS, 'share-icon.jpg'), quality=88)
svg(square(512), os.path.join(ICONS, 'icon.svg'))
svg(square(192), os.path.join(ICONS, 'favicon.svg'))
svg(maskable(512), os.path.join(ICONS, 'icon-maskable.svg'))

RES = os.path.join(ROOT, 'android-native', 'app', 'src', 'main', 'res')
for path in glob.glob(os.path.join(RES, 'mipmap-*', 'ic_launcher*.png')):
    n = Image.open(path).size[0]
    save_png(rounded(square(n), circle=path.endswith('_round.png')), path)
# Windows / macOS / Linux desktop ඇප් එක (Tauri)
TAURI = os.path.join(ROOT, 'desktop-app', 'src-tauri', 'icons')
for name, n in [('32x32.png', 32), ('128x128.png', 128), ('128x128@2x.png', 256), ('icon.png', 512)]:
    save_png(rounded(square(n), 0.2), os.path.join(TAURI, name))
ico_sizes = [16, 24, 32, 48, 64, 128, 256]
ico = [rounded(square(n), 0.2) for n in ico_sizes]
ico[-1].save(os.path.join(TAURI, 'icon.ico'), sizes=[(n, n) for n in ico_sizes], append_images=ico[:-1])
print('icons generated')
