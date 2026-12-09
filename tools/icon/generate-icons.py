# භාවිතය:  python3 tools/icon/generate-icons.py
# tools/icon/emblem.png (නෙලුම් මල + ධර්ම චක්‍රය + පොත, වටේ සලකුණු සහිත — extract-emblem.py මගින් සාදන ලද)
# වෙතින් සුදු පසුබිම, රන් රාමුව සහිත ඇප් එකේ සියලු icon ප්‍රමාණ ජනනය කරයි.
import base64, glob, io, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
ICONS = os.path.join(ROOT, 'assets', 'icons')
WHITE = (255, 255, 255)
FRAME_R = 0.2                       # රාමුවේ කොන් අරය (පළලේ අනුපාතයක් ලෙස)
GOLD = (0xCC, 0x8E, 0x22)           # රාමුවේ රන් වර්ණය
DEEPEN = 1.3                        # emblem වර්ණ ගැඹුරු කිරීම (1 = වෙනසක් නැත)
M = 2048                            # master ප්‍රමාණය

def load_emblem(name):
    e = Image.open(os.path.join(os.path.dirname(__file__), name)).convert('RGBA')
    out = Image.new('RGBA', e.size, WHITE + (255,))
    out.alpha_composite(e)
    # සුදු පසුබිමේ වඩා පැහැදිලිව පෙනීමට වර්ණ ගැඹුරු කරයි (සුදු එලෙසම; අනෙක් වර්ණ සුද්දෙන් ඈත් කරයි)
    a = np.asarray(out.convert('RGB')).astype(float)
    return Image.fromarray(np.clip(255 - (255 - a) * DEEPEN, 0, 255).astype('uint8'))

EMBLEM = load_emblem('emblem.png')
# ප්‍රධාන රූපය (නෙලුම + ධර්ම චක්‍රය + පොත) emblem.png තුළ පිහිටන කොටුව; ප්‍රමාණය මනින්නේ මෙයින්
CORE = Image.open(os.path.join(os.path.dirname(__file__), 'emblem-plain.png')).getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()

def place(core_w, frame=False, frame_t=0.032):
    # ප්‍රධාන රූපයේ පළල canvas එකෙන් core_w වන ලෙස විශාල කර මැදට තබයි;
    # වටේ තිත් / රවුම් රේඛා canvas / රාමුවෙන් පිටතට යයි නම් කැපී යයි
    canvas = Image.new('RGB', (M, M), WHITE)
    k = core_w * M / (CORE[2] - CORE[0])
    c = EMBLEM.resize((round(EMBLEM.width * k), round(EMBLEM.height * k)), Image.LANCZOS)
    cx, cy = (CORE[0] + CORE[2]) / 2 * k, (CORE[1] + CORE[3]) / 2 * k
    canvas.paste(c, (round(M / 2 - cx), round(M / 2 - cy)))
    if frame:
        d = ImageDraw.Draw(canvas)
        # outline එක box එක ඇතුළට අඳින නිසා රාමුව icon එකේ දාරයටම පිහිටයි
        d.rounded_rectangle((0, 0, M - 1, M - 1), radius=int(M * FRAME_R), outline=GOLD, width=int(M * frame_t))
    return canvas

FULL = place(0.89, frame=True)    # රාමු සහිත icon (රාමුව ඇතුළත ඉඩ 0.936)
TINY = place(0.98)                # ≤48px: රාමුව නොමැතිව, උපරිම ප්‍රමාණයෙන්
MASK = place(0.61)                # maskable: ප්‍රධාන රූපය මධ්‍ය 80% රවුම තුළ
ROUND = place(0.76)               # Android රවුම් icon

def shrink(master, size):
    im = master.resize((size, size), Image.LANCZOS)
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
print('icons generated')
