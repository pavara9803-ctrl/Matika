# භාවිතය:  python3 tools/icon/extract-emblem.py   (numpy, scipy, Pillow අවශ්‍යයි)
# tools/icon/emblem-source.jpg (මෙරූන් පසුබිමේ නෙලුම් මල + ධර්ම චක්‍රය + පොත) වෙතින්
# පසුබිම, තිත් සහ රවුම් රේඛා ඉවත් කර, විනිවිද පසුබිමක් සහිත tools/icon/emblem.png සාදයි.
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

# 3. ප්‍රධාන වස්තු පමණක් (තිත්, තුනී රවුම් රේඛා ඉවත් කිරීමට): opening කර විශාල කොටස් තබා ගැනීම
solid = ndi.binary_opening(alpha > 0.5, structure=np.ones((3, 3)), iterations=5)
lab, n = ndi.label(solid)
sizes = ndi.sum(solid, lab, range(1, n + 1))
keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 4000])
region = ndi.binary_dilation(ndi.binary_fill_holes(keep), iterations=5)
alpha = alpha * region

# 4. වර්ණ unmix: P = a*F + (1-a)*B  =>  F = B + (P-B)/a
a3 = np.maximum(alpha, 1e-3)[..., None]
F = np.clip(B + (img - B) / a3, 0, 255)

out = np.dstack([F, alpha * 255]).astype('uint8')
im = Image.fromarray(out, 'RGBA')
im = im.crop(im.getbbox())
im.save(os.path.join(HERE, 'emblem.png'), optimize=True)
print('emblem.png', im.size, 'components kept:', int((sizes > 4000).sum()))
