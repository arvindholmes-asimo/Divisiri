#!/usr/bin/env python3
"""Unpack an original (image-only) Divisiri product deck so its content can be read.

usage: extract_deck.py <original.pptx> <work_dir>
creates:
  <work_dir>/media/*.png       every embedded image, converted to PNG (tif/jpeg/webp ok)
  <work_dir>/slides/slide-NN.png  a rendering of each original slide (LOOK AT THESE to read content)
  <work_dir>/jar.png           the product photo from assets/images/products-uniform (if matched)
  <work_dir>/manifest.json     per slide: media file, pixel size, position in inches
"""
import json, os, re, sys, zipfile
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
JARS = os.path.join(REPO, 'assets', 'images', 'products-uniform')
E = 914400

# deck file stem -> product photo stem in assets/images/products-uniform
JAR_MAP = {
    'BONFORTIS K2': 'bonfortis-k2', 'Charcoal Pro': 'charcoal-pro', 'CordyVital': 'cordyvital',
    'DailyVit': 'dailyvit', 'GreenGood': 'green-good', 'HERBOSOME': 'herbosome', 'Healogen': 'healogen',
    'HerbaGut': 'herbagut', 'MenMaxx': 'menmaxx', 'MomVit': 'momvit', 'OMEGASEA': 'omegasea',
    'OPTIMEAL MAX (HMD)': 'optimeal-maxx', 'OPTIMEAL PRO (SED)': 'optimeal-pro',
    'Orthoflex Pro': 'orthoflex-pro', 'PowerFresh +': 'power-fresh-plus', 'Primmune Pro': 'primmune-pro',
    'SAD Nil': 'sadnil', 'SLEEP SUPPORT': 'sleep-support', 'STRESS Nil': 'stressnil',
    'Shredd 360': 'shredd-360', 'VitaDK7': 'vita-dk7',
}


def to_png(src, dst):
    im = Image.open(src)
    im.seek(0)
    im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB').save(dst)
    return im.size


def main():
    deck, work = sys.argv[1], sys.argv[2]
    os.makedirs(os.path.join(work, 'media'), exist_ok=True)
    z = zipfile.ZipFile(deck)
    z.extractall(os.path.join(work, '_raw'))
    raw = os.path.join(work, '_raw', 'ppt')

    sizes = {}
    for f in sorted(os.listdir(os.path.join(raw, 'media'))):
        stem = os.path.splitext(f)[0]
        try:
            sizes[f] = to_png(os.path.join(raw, 'media', f), os.path.join(work, 'media', stem + '.png'))
        except Exception as ex:  # unreadable media (e.g. wdp/emf)
            print('skip', f, ex, file=sys.stderr)

    pres = open(os.path.join(raw, 'presentation.xml')).read()
    prels = open(os.path.join(raw, '_rels', 'presentation.xml.rels')).read()
    tgt = {re.search(r'Id="([^"]+)"', t).group(1): re.search(r'Target="([^"]+)"', t).group(1)
           for t in re.findall(r'<Relationship [^>]*/>', prels)}
    order = [tgt[r] for r in re.findall(r'<p:sldId [^>]*r:id="(rId\d+)"', pres)]

    manifest = []
    for n, slide in enumerate(order, 1):
        x = open(os.path.join(raw, slide)).read()
        rel_path = os.path.join(raw, 'slides', '_rels', os.path.basename(slide) + '.rels')
        rels = {}
        if os.path.exists(rel_path):
            for t in re.findall(r'<Relationship [^>]*/>', open(rel_path).read()):
                rels[re.search(r'Id="([^"]+)"', t).group(1)] = re.search(r'Target="([^"]+)"', t).group(1)
        pics = []
        for pic in re.findall(r'<p:pic>.*?</p:pic>', x, flags=re.S):
            emb = re.search(r'r:embed="(\w+)"', pic)
            box = re.search(r'<a:off x="(-?\d+)" y="(-?\d+)"/>\s*<a:ext cx="(\d+)" cy="(\d+)"', pic)
            if not emb or emb.group(1) not in rels:
                continue
            f = os.path.basename(rels[emb.group(1)])
            media = os.path.splitext(f)[0] + '.png'
            px = sizes.get(f)
            # the original slide may crop the picture (a:srcRect, units 1/1000 of a percent).
            # Write a cropped copy so the redesign shows what the original slide showed.
            sr = re.search(r'<a:srcRect([^/]*)/>', pic)
            if sr and px:
                v = {k: int(val) / 100000 for k, val in re.findall(r'(\w)="(-?\d+)"', sr.group(1))}
                l, t, r, b = (max(v.get(k, 0), 0) for k in 'ltrb')
                if max(l, t, r, b) > 0.02:
                    cropped = f'{os.path.splitext(f)[0]}_crop_s{n}.png'
                    im = Image.open(os.path.join(work, 'media', media))
                    im = im.crop((round(px[0] * l), round(px[1] * t), round(px[0] * (1 - r)), round(px[1] * (1 - b))))
                    im.save(os.path.join(work, 'media', cropped))
                    media, px = cropped, im.size
            pics.append({'media': media, 'px': px,
                         'box_in': [round(int(v) / E, 2) for v in box.groups()] if box else None})
        manifest.append({'slide': n, 'text': re.findall(r'<a:t>([^<]*)</a:t>', x), 'pictures': pics})
    json.dump(manifest, open(os.path.join(work, 'manifest.json'), 'w'), indent=1)

    stem = os.path.splitext(os.path.basename(deck))[0]
    jar = JAR_MAP.get(stem)
    if jar and os.path.exists(os.path.join(JARS, jar + '.webp')):
        to_png(os.path.join(JARS, jar + '.webp'), os.path.join(work, 'jar.png'))
    else:
        print('warning: no product photo matched for', stem, file=sys.stderr)

    os.system(f'python3 -I "{HERE}/render_slides.py" "{deck}" "{work}/slides"')
    print(f'{len(order)} slides, {len(sizes)} media -> {work}')


if __name__ == '__main__':
    main()
