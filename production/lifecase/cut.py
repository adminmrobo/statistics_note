import numpy as np, cv2, sys, os
from PIL import Image
SRC='/home/claude/adminmrobo/fruitfly-lab-expressions/images'
def cut(path, tol=26):
    im=np.array(Image.open(path).convert('RGBA'))
    if im[2,2,3]==0: return Image.fromarray(im)
    rgb=im[:,:,:3].astype(int)
    h,w=rgb.shape[:2]
    # bg colours sampled on border
    border=np.concatenate([rgb[0],rgb[-1],rgb[:,0],rgb[:,-1]])
    mask=np.zeros((h+2,w+2),np.uint8)
    work=im[:,:,:3].copy()
    flags=4|(255<<8)|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE
    for (y,x) in [(0,0),(0,w-1),(h-1,0),(h-1,w-1),(0,w//2),(h-1,w//2),(h//2,0),(h//2,w-1)]:
        if mask[y+1,x+1]: continue
        cv2.floodFill(work,mask,(x,y),0,(tol,)*3,(tol,)*3,flags)
    bg=mask[1:-1,1:-1]>0
    # erode tiny halo: pixels adjacent to bg that are near bg colour
    a=np.where(bg,0,255).astype(np.uint8)
    im[:,:,3]=np.minimum(im[:,:,3],a)
    out=Image.fromarray(im)
    bb=out.getbbox(); 
    return out.crop(bb) if bb else out
if __name__=='__main__':
    for who,e in [('doctor','E08_guiding'),('fruitfly','E07_explaining'),('jupanbot','E07_explaining'),('haru','E01_joy'),('sia','E01_joy'),('x1','E13_neutral')]:
        cut(f'{SRC}/{who}/{e}.png').save(f'/home/claude/work/kit/test_{who}.png')
