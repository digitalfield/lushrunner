"""Rebuild either a standalone or split web page from the checked-in browser shell."""
from pathlib import Path
from base64 import b64encode
import hashlib, gzip, json, sys
root=Path(__file__).resolve().parents[1]
dest=root/'godot-web'
dest.mkdir(exist_ok=True)
source=(root/'index.html').read_text()
start=source.index("/* LUSH_ASSETS */")+len("/* LUSH_ASSETS */")
end=source.index("/* LUSH_END */",start)
def pack(path):
 return gzip.compress(path.read_bytes(),compresslevel=6,mtime=0)
def split(data):
 names=[]
 for i in range(0,len(data),3200000):
  block=data[i:i+3200000]
  name=hashlib.sha256(block).hexdigest()+'.bin'
  (dest/name).write_bytes(block)
  names.append(name)
 return names
def put(data):
 return b64encode(data).decode() if '--offline' in sys.argv else split(data)
if '--template' in sys.argv:
 wasm=pack(Path(sys.argv[sys.argv.index('--template')+1]))
else:
 manifest=json.loads(source[start:end])
 wasm=b''.join((dest/name).read_bytes() for name in manifest['godot.wasm'])
assets={'godot.wasm':put(wasm),'godot.pck':put(pack(dest/'godot.pck'))}
output=root/('LUSHRUNNER.html' if '--offline' in sys.argv else 'index.html')
output.write_text(source[:start]+json.dumps(assets,separators=(',',':'))+source[end:])
