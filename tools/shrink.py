import os, sys
from PIL import Image
root = sys.argv[1] if len(sys.argv) > 1 else 'app/src/main/assets/site/img'
MAX = 700
Q = 58
n = 0
for dp, dn, fn in os.walk(root):
    for f in fn:
        p = os.path.join(dp, f)
        try:
            im = Image.open(p)
            w, h = im.size
            m = max(w, h)
            if m > MAX:
                k = MAX / m
                im = im.resize((max(1, int(w * k)), max(1, int(h * k))), Image.LANCZOS)
            if im.mode not in ('RGBA', 'P', 'LA'):
                im = im.convert('RGB')
            im.save(p, 'WEBP', quality=Q, method=4)
            n += 1
        except Exception:
            pass
print('shrunk', n, 'images')
