# භාවිතය:  python3 tools/icon/extract-emblem.py   (numpy, scipy, Pillow අවශ්‍යයි)
# tools/icon/emblem-source.jpg (මෙරූන් පසුබිමේ නෙලුම් මල + ධර්ම චක්‍රය + පොත) වෙතින්
# මෙරූන් පසුබිම ඉවත් කර, tools/icon/emblem.png (වටේ තිත් / රවුම් රේඛා සහිත) සහ
# tools/icon/emblem-plain.png (සලකුණු නොමැතිව, කුඩා icon සඳහා) විනිවිද පසුබිමක් සහිතව සාදයි.
import os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

HERE = os.path.dirname(__file__)
img = np.asarray(Image.open(os.path.join(HERE, 'emblem-source.jpg')).convert('RGB')).astype(float)
G = img[..., 1]

# 1. පසුබිම් වර්ණය ඇස්තමේන්තු කිරීම (emblem කොටස් නොසලකා, මෘදු කළ පසුබිම)
bg = (G < 34).astype(float)
bgm = ndi.binary_erosion(bg > 0, iterations=6).astype(float)
w = ndi.gaussian_filter(bgm, 60)
B = np.stack([ndi.gaussian_filter(img[..., c] * bgm, 60) / np.maximum(w, 1e-6) for c in range(3)], -1)

# 2. alpha: පසුබිමට වඩා කොළ (G) නාලිකාව කොතරම් වැඩිද යන්න මත
alpha = np.clip((G - B[..., 1] - 6) / 38, 0, 1)

def save(alpha, name, box=None):
    # වර්ණ unmix: P = a*F + (1-a)*B  =>  F = B + (P-B)/a
    a3 = np.maximum(alpha, 1e-3)[..., None]
    F = np.clip(B + (img - B) / a3, 0, 255)
    im = Image.fromarray(np.dstack([F, alpha * 255]).astype('uint8'), 'RGBA')
    box = box or im.getbbox()
    im.crop(box).save(os.path.join(HERE, name), optimize=True)
    print(name, box)
    return box

# 3a. emblem.png: වටේ ඇති තිත් සහ රවුම් රේඛා ද සමඟ; JPEG ශබ්දයෙන් ඇතිවන ඉතා කුඩා ලප පමණක් ඉවත් කරයි
lab, n = ndi.label(alpha > 0.15)
sizes = ndi.sum(alpha > 0.15, lab, range(1, n + 1))
keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s >= 8])
BOX = save(alpha * ndi.binary_dilation(keep, iterations=2), 'emblem.png')

# 3b. emblem-plain.png: නෙලුම + චක්‍රය + පොත පමණි (කුඩා icon සඳහා; තිත් / රේඛා ඉවත් කර)
solid = ndi.binary_opening(alpha > 0.5, structure=np.ones((3, 3)), iterations=5)
lab, n = ndi.label(solid)
sizes = ndi.sum(solid, lab, range(1, n + 1))
keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 4000])
save(alpha * ndi.binary_dilation(ndi.binary_fill_holes(keep), iterations=5), 'emblem-plain.png', BOX)  # emblem.png හා එකම ප්‍රමාණයෙන් (ස්ථාන ගැළපීමට)
