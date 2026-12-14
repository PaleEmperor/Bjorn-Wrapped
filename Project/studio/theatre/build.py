from pathlib import Path
import base64,zlib,random,struct
src=Path('studio/theatre')
def chunk(tag,b):
 return struct.pack('>I',len(b))+tag+b+struct.pack('>I',zlib.crc32(tag+b))
def grain():
 rng=random.Random(23)
 pixels=bytearray()
 for y in range(512):
  pixels.append(0)
  last=0
  for x in range(512):
   last=.38*last+rng.gauss(0,57)
   pixels.append(max(0,min(255,round(125+last))))
 return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',512,512,8,0,0,0,0))+chunk(b'IDAT',zlib.compress(bytes(pixels)))+chunk(b'IEND',b'')
Path('fibre.png').write_bytes(grain())
s=(src/'index.html').read_text().replace('MOBILE_CSS',(src/'mobile.css').read_text()).replace('MOBILE_CODE',(src/'mobile.js').read_text()).replace('PAPER_CODE',(src/'paper.js').read_text()+'\n'+(src/'memories.js').read_text()+'\n'+(src/'personal.js').read_text()+'\n'+(src/'extras.js').read_text()+'\n'+(src/'story.js').read_text()+'\n'+(src/'play.js').read_text())
s=s.replace('MOBILE_CODE',(src/'mobile.js').read_text())
Path('index.html').write_text(s)
for file in ['fibre.png','music.mp3','paper.wav','spark.wav','bop.wav']:
 fmt={'png':'image/png','mp3':'audio/mpeg','wav':'audio/wav'}[file.split('.')[-1]]
 s=s.replace(file,'data:'+fmt+';base64,'+base64.b64encode(Path(file).read_bytes()).decode())
Path('../START HERE.html').write_text(s)
