"""Split each self-hosted web font into the two files the pages load (see README, "Web fonts").

  assets/fonts/<name>.core.woff2  every character the site's pages, scripts and styles contain, plus printable ASCII
  assets/fonts/<name>.ext.woff2   the rest of the font's characters (fetched only when some text needs one)

The glyphs, metrics, variation axes and OpenType features are the original font's own, so text renders exactly as
with the full file. Run it again after adding text with a character the core files lack, then paste the printed
unicode-range lists into assets/css/sg-fonts.css (and, for Source Serif Display, the two @font-face rules at the top
of assets/css/sg-landing.css) and bump the ?v= on sg-fonts.css in the pages.

    pip install fonttools brotli
    python _source/fonts/split_fonts.py
"""
import glob
import html
import io
import os
import re

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
FONTS = ['fraunces-opsz', 'quicksand-wght', 'jetbrains-mono-wght', 'source-serif-4-display-600']
ESCAPE = re.compile(r'\\u([0-9a-fA-F]{4})')


def site_characters():
    """Every character in the pages, scripts and styles, with HTML entities and JS \\uXXXX escapes decoded."""
    text = ''
    files = (glob.glob(os.path.join(ROOT, '*.html')) + glob.glob(os.path.join(ROOT, 'assets', 'js', '*.js'))
             + glob.glob(os.path.join(ROOT, 'assets', 'css', '*.css')))
    for path in files:
        raw = io.open(path, encoding='utf-8', errors='ignore').read()
        text += html.unescape(raw) + ESCAPE.sub(lambda m: chr(int(m.group(1), 16)), raw)
    return {ord(c) for c in text if ord(c) >= 0x20} | set(range(0x20, 0x7f))


def save_subset(src, out, codepoints):
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.layout_features = ['*']
    opts.name_IDs = ['*']
    opts.name_languages = ['*']
    opts.notdef_outline = True
    opts.glyph_names = False
    opts.hinting = True
    opts.drop_tables = []  # keep every table of the original (fontTools would drop BASE, DSIG and a few others)
    font = TTFont(src, recalcTimestamp=False)
    subsetter = subset.Subsetter(opts)
    subsetter.populate(unicodes=codepoints)
    subsetter.subset(font)
    font.flavor = 'woff2'
    font.save(out)


def unicode_range(codepoints):
    cps, out, i = sorted(codepoints), [], 0
    while i < len(cps):
        j = i
        while j + 1 < len(cps) and cps[j + 1] == cps[j] + 1:
            j += 1
        out.append('U+%X' % cps[i] if i == j else 'U+%X-%X' % (cps[i], cps[j]))
        i = j + 1
    return ','.join(out)


if __name__ == '__main__':
    used = site_characters()
    for name in FONTS:
        src = os.path.join(ROOT, 'assets', 'fonts', name + '.woff2')
        have = set(TTFont(src).getBestCmap())
        core, ext = used & have, have - used
        save_subset(src, os.path.join(ROOT, 'assets', 'fonts', name + '.core.woff2'), core)
        save_subset(src, os.path.join(ROOT, 'assets', 'fonts', name + '.ext.woff2'), ext)
        print(name)
        print('  core unicode-range:', unicode_range(core))
        print('  ext  unicode-range:', unicode_range(ext))
