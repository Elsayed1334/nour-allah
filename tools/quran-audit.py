#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مراجع النص القرآني في كل ملفات المشاريع ويصحّحه.

المصدر المرجعي: Quran.com API v4 — text_uthmani (Tanzil Uthmani، المطابق لمصحف
مجمع الملك فهد لطباعة المصحف الشريف). الملف المرجعي يُخزَّن في
data/ref/quran-uthmani.json ويُستخدم بعد كده بدون نت.

    python3 tools/quran-audit.py                  # فحص فقط
    python3 tools/quran-audit.py --fix            # تصحيح
    python3 tools/quran-audit.py --roots DIR ...  # جذور إضافية

المنهج: تُستخرج النصوص المستقلة (قيم JSON، النصوص الحرفية في JS، عُقد نص HTML)
وتُقارن بالمصدر بعد إزالة التشكيل للمقارنة الشكلية فقط. لو تطابق الشكل واختلف
الرسم ⇒ يُستبدل النص بالنص المرجعي حرفيًا. النص المخزَّن لا يُطبَّع أبدًا.
"""
import argparse
import html
import json
import os
import re
import sys
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
REF = os.path.join(ROOT, 'data', 'ref', 'quran-uthmani.json')
API = 'https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=%d'

DIAC = re.compile('[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\uFEFF]')
SCAN_EXT = ('.js', '.json', '.html', '.md', '.txt', '.xml')
SKIP_DIRS = {'.git', 'node_modules', 'audio', 'fonts', 'img', 'download', 'android',
             'preview', 'promo', 'ref', 'data/surah'}


def strip(t):
    return DIAC.sub('', t).replace('\u0640', '').strip()


def load_ref(fetch=True):
    if os.path.exists(REF):
        return {v['key']: v['text'] for v in json.load(open(REF, encoding='utf-8'))['verses']}
    if not fetch:
        raise SystemExit('المرجع غير موجود: %s' % REF)
    verses = []
    for ch in range(1, 115):
        d = json.load(urllib.request.urlopen(urllib.request.Request(
            API % ch, headers={'User-Agent': 'quran-audit/1.0'}), timeout=30))
        for v in d['verses']:
            verses.append({'key': v['verse_key'], 'text': v['text_uthmani']})
    os.makedirs(os.path.dirname(REF), exist_ok=True)
    json.dump({'source': 'Quran.com API v4 — text_uthmani (Tanzil Uthmani)',
               'fetched': '2026-12-23', 'count': len(verses), 'verses': verses},
              open(REF, 'w', encoding='utf-8'), ensure_ascii=False)
    return {v['key']: v['text'] for v in verses}


def index_ref(ref):
    idx = {}
    for k, v in ref.items():
        s = strip(v)
        if len(s) >= 15:
            idx.setdefault(s, (k, v))
    return idx


def texts_json(raw):
    """كل القيم النصية في ملف JSON مع مسارها."""
    out = []
    try:
        data = json.loads(raw)
    except Exception:
        return out

    def walk(node, path):
        if isinstance(node, dict):
            for k, v in node.items():
                walk(v, path + [k])
        elif isinstance(node, list):
            for i, v in enumerate(node):
                walk(v, path + [i])
        elif isinstance(node, str) and len(node) >= 15:
            out.append((tuple(path), node))
    walk(data, [])
    return out


JS_STR = re.compile(r'"((?:[^"\\]|\\.){15,})"')
HTML_TEXT = re.compile(r'>([^<>{}]{15,})<')


def texts_plain(raw, ext):
    """نصوص حرفية في JS أو عُقد نص في HTML."""
    out = []
    if ext == '.js':
        for m in JS_STR.finditer(raw):
            try:
                s = json.loads('"%s"' % m.group(1))
            except Exception:
                continue
            out.append((m.start(1), s))
    elif ext == '.html':
        for m in HTML_TEXT.finditer(raw):
            s = html.unescape(m.group(1))
            if '<' in s:
                continue
            out.append((m.start(1), s))
    elif ext in ('.md', '.txt', '.xml'):
        for m in re.finditer(r'[^\n]{15,}', raw):
            out.append((m.start(0), m.group(0)))
    return out


def audit(path, idx, fix=False):
    ext = os.path.splitext(path)[1]
    raw = open(path, encoding='utf-8').read()
    hits = 0
    if ext == '.json':
        for path_keys, value in texts_json(raw):
            s = strip(value)
            if s in idx and value != idx[s][1]:
                hits += 1
                if fix:
                    raw = raw.replace(json.dumps(value, ensure_ascii=False)[1:-1],
                                      json.dumps(idx[s][1], ensure_ascii=False)[1:-1])
    else:
        for pos, value in texts_plain(raw, ext):
            s = strip(value)
            if s in idx and value != idx[s][1]:
                hits += 1
                if fix:
                    raw = raw.replace(value, idx[s][1])
    if fix and hits:
        open(path, 'w', encoding='utf-8').write(raw)
    return hits


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--fix', action='store_true')
    ap.add_argument('--roots', nargs='*', default=[])
    a = ap.parse_args()
    ref = load_ref(fetch=True)
    idx = index_ref(ref)
    print('المرجع: %d آية — %s' % (len(ref), REF))
    roots = a.roots or [os.path.dirname(ROOT)]
    total = 0
    rows = []
    for root in roots:
        for dirpath, dirnames, filenames in os.walk(root):
            dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
            if os.sep + 'data' + os.sep + 'surah' in dirpath + os.sep:
                continue
            for fn in filenames:
                if not fn.endswith(SCAN_EXT):
                    continue
                p = os.path.join(dirpath, fn)
                try:
                    if os.path.getsize(p) > 6_000_000:
                        continue
                    n = audit(p, idx, a.fix)
                except (UnicodeDecodeError, OSError):
                    continue
                if n:
                    rows.append((n, os.path.relpath(p, os.path.dirname(ROOT))))
                    total += n
    for n, p in sorted(rows, key=lambda x: -x[0]):
        print('%6d  %s' % (n, p))
    print('الإجمالي: %d موضع مختلف%s' % (total, ' (اتصحح)' if a.fix else ''))
    return 0 if total == 0 else 1


if __name__ == '__main__':
    sys.exit(main())
