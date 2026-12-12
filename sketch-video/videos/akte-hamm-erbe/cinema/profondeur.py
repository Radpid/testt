"""Generate disparity maps for the 2.5D travelling camera. No image uploads."""
from pathlib import Path
import subprocess,sys
import numpy as np
import onnxruntime as rt
out=Path(__file__).resolve().parents[1]/'out'/'cinema'
ops=rt.SessionOptions()
ops.intra_op_num_threads=2
sess=rt.InferenceSession(sys.argv[1],sess_options=ops,providers=['CPUExecutionProvider'])
for picture in sorted(out.glob('*.jpg')):
    target=picture.with_suffix('.depth')
    if target.exists() or picture.stem in ('consult','visite'):continue
    data=subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(picture),'-vf','scale=294:518:flags=lanczos','-f','rawvideo','-pix_fmt','rgb24','-'])
    x=np.frombuffer(data,dtype=np.uint8).reshape((518,294,3)).astype(np.float32)/255
    x-=np.float32([.485,.456,.406])
    x/=np.float32([.229,.224,.225])
    depth=sess.run(None,{sess.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0].squeeze()
    lo,hi=np.percentile(depth,(.8,99.2))
    np.clip(255*(depth-lo)/(hi-lo),0,255).astype('uint8').tofile(target)
    print(picture.stem,depth.shape,flush=True)
