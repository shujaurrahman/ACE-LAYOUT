"""Show one linear picture (.exr from tools/cycles.py) through Blender's own view with several exposures and contrasts, without starting Blender.
  tools/grade.sh IN.exr OUT.jpg --ev=0.8,1.2,1.6 --look="None,AgX - Medium High Contrast" [--w=800]     one tile per setting, exposure left to right
The library OpenColorIO and OpenImageIO come with Blender's Python (tools/grade.sh starts it)."""
import sys, numpy as np, OpenImageIO as oiio, PyOpenColorIO as ocio
o = dict(a[2:].split("=", 1) for a in sys.argv[3:]); C = ocio.Config.CreateFromFile(sys.prefix.split("/python")[0] + "/datafiles/colormanagement/config.ocio")
def view(a, ev, look="None", name="AgX"):
    t = ocio.LegacyViewingPipeline() if False else None; d = ocio.DisplayViewTransform(src="Linear Rec.709", display="sRGB", view=name); g = ocio.GroupTransform()
    g.appendTransform(ocio.MatrixTransform.Scale([2 ** ev] * 3 + [1]))
    if look != "None": g.appendTransform(ocio.LookTransform(src="Linear Rec.709", dst="Linear Rec.709", looks=look, skipColorSpaceConversion=False))
    g.appendTransform(d); p = C.getProcessor(g).getDefaultCPUProcessor(); b = np.ascontiguousarray(a, np.float32).copy(); p.applyRGB(b); return np.clip(b, 0, 1)
def shrink(a, w):
    f = max(1, round(a.shape[1] / w)); h = a.shape[0] // f * f; v = a.shape[1] // f * f; return a[:h, :v].reshape(h // f, f, v // f, f, 3).mean((1, 3)) if f > 1 else a
if __name__ == "__main__":
    a = oiio.ImageBuf(sys.argv[1]).get_pixels(oiio.FLOAT)[:, :, :3]; a = shrink(a, int(o.get("w", 800))); rows = []
    for l in o.get("look", "None").split(","): rows.append(np.concatenate([view(a, float(e), l.strip()) for e in o.get("ev", "0").split(",")], 1))
    r = np.concatenate(rows, 0); im = oiio.ImageBuf(oiio.ImageSpec(r.shape[1], r.shape[0], 3, oiio.UINT8)); im.set_pixels(oiio.ROI(), r.astype(np.float32)); im.write(sys.argv[2])
    for l in o.get("look", "None").split(","):
        for e in o.get("ev", "0").split(","): g = view(a, float(e), l.strip()); print(f"{l:34s} ev {e:>5s}  mean {g.mean():.3f}  p5 {np.quantile(g.mean(2), .05):.2f}  p50 {np.quantile(g.mean(2), .5):.2f}  p95 {np.quantile(g.mean(2), .95):.2f}")
