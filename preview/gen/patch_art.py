from PIL import Image, ImageFilter
import numpy as np
im = Image.open('times_ref.jpg').convert('RGB')
a = np.asarray(im).astype(np.float32)

def fill_rect(x0,y0,x1,y1, mode='vg'):
    """يملا المستطيل بتدرّج بين الصف اللي فوقه واللي تحته (نفس الأعمدة)"""
    top = a[y0-4:y0, x0:x1].mean(axis=0)
    bot = a[y1:y1+4, x0:x1].mean(axis=0)
    # تنعيم أفقي بسيط
    k = np.ones(15)/15
    top = np.vstack([np.convolve(top[:,c],k,'same') for c in range(3)]).T
    bot = np.vstack([np.convolve(bot[:,c],k,'same') for c in range(3)]).T
    h = y1-y0; t = np.linspace(0,1,h)[:,None,None]
    patch = top[None,:,:]*(1-t) + bot[None,:,:]*t
    a[y0:y1, x0:x1] = patch

# ===== العدّاد: سماء نظيفة =====
fill_rect(250,238,706,466)
# ===== صف المواقيت: كل مربع على حدة (المربع لونه ثابت) =====
for i in range(5):
    x0 = 20 + i*174; x1 = x0+166
    fill_rect(x0+8, 886, x1-8, 986)
# ===== كروت =====
fill_rect(470,1046,880,1180)     # الهجري (يمين)
fill_rect(20,1046,436,1180)      # القبلة (شمال)
fill_rect(24,1256,880,1350)      # الآية
fill_rect(20,1380,436,1520)      # الأسماء
fill_rect(464,1380,880,1520)     # الأذكار
out = Image.fromarray(a.clip(0,255).astype(np.uint8))
out.save('times_clean.jpg', quality=95)
out.crop((0,200,900,520)).save('chkA.png')
out.crop((0,850,900,1550)).resize((600,467)).save('chkB.png')
print('ok')
