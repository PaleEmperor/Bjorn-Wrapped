import ctypes as c,base64
from pathlib import Path
from PIL import Image
url="https://paleemperor.github.io/Bjorn-Wrapped/?v=kenkku-tintin"
class QR(c.Structure):
 _fields_=[('version',c.c_int),('width',c.c_int),('data',c.POINTER(c.c_ubyte))]
lib=c.CDLL('libqrencode.so.4')
lib.QRcode_encodeString8bit.restype=c.POINTER(QR)
q=lib.QRcode_encodeString8bit(url.encode(),0,1).contents
w=q.width
im=Image.new('L',(w+8,w+8),255)
for i in range(w*w):
 if q.data[i]&1:im.putpixel((i%w+4,i//w+4),0)
im.resize(((w+8)*10,)*2,Image.Resampling.NEAREST).save('Phone QR.png')
print(url)
