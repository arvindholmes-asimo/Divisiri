#!/usr/bin/env python3
"""Render every slide of a .pptx to PNG on macOS, with no Office install.

QuickLook (qlmanage) only thumbnails the FIRST slide, so for each slide we write a
temporary copy of the deck whose slide list holds just that slide, then thumbnail it.

usage: render_slides.py <deck.pptx> <out_dir> [width_px=1400]
output: <out_dir>/slide-01.png, slide-02.png ...
Note: QuickLook substitutes fonts (Calibri shows as a serif), so judge layout, not typefaces.
"""
import os, re, subprocess, sys, tempfile, zipfile


def slide_order(z):
    pres = z.read('ppt/presentation.xml').decode()
    rels = z.read('ppt/_rels/presentation.xml.rels').decode()
    target = {}
    for tag in re.findall(r'<Relationship [^>]*/>', rels):
        target[re.search(r'Id="([^"]+)"', tag).group(1)] = re.search(r'Target="([^"]+)"', tag).group(1)
    return [(rid, target[rid]) for rid in re.findall(r'<p:sldId [^>]*r:id="(rId\d+)"', pres)]


def main():
    src, out = sys.argv[1], sys.argv[2]
    width = sys.argv[3] if len(sys.argv) > 3 else '1400'
    os.makedirs(out, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        order = slide_order(zipfile.ZipFile(src))
        for i, (rid, _) in enumerate(order, 1):
            single = os.path.join(tmp, f's{i:02d}.pptx')
            zin = zipfile.ZipFile(src)
            with zipfile.ZipFile(single, 'w', zipfile.ZIP_DEFLATED) as zout:
                for item in zin.infolist():
                    data = zin.read(item.filename)
                    if item.filename == 'ppt/presentation.xml':
                        s = re.sub(r'<p:sldIdLst>.*?</p:sldIdLst>',
                                   f'<p:sldIdLst><p:sldId id="256" r:id="{rid}"/></p:sldIdLst>',
                                   data.decode(), flags=re.S)
                        data = s.encode()
                    zout.writestr(item, data)
            subprocess.run(['qlmanage', '-t', '-s', width, '-o', tmp, single], capture_output=True)
            png = single + '.png'
            if os.path.exists(png):
                os.replace(png, os.path.join(out, f'slide-{i:02d}.png'))
            else:
                print(f'warning: no render for slide {i}', file=sys.stderr)
    print(f'rendered {len(order)} slides to {out}')


if __name__ == '__main__':
    main()
