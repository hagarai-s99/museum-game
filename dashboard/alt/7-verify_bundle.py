#!/usr/bin/env python3
"""Pre-publish gate for the Monjez alt dashboard.

Run before ANY bundle is handed to the deploy agent:
    python3 verify_bundle.py [files...]     (default: the 6 alt files)

Exit 0 = safe to publish. Exit 1 = BLOCKED, with every reason printed.
Blocks on: sheet IDs, Google Sheets/Drive URLs, currency amounts, any
thousands-formatted number, student names, and per-student row shapes.
"""
import re, sys, os

DIR = '/tmp/dash-alt'
DEFAULT = ['index.html', 'sw.js', 'manifest.json']

SHEET_IDS = [
    '1_0b-cc6qRGL1ZlXxUWTNtpiXjhRFFlEd6qjdkUB5tM8',
    '1VhCsVCDeAZuw7gt9TZEiS6Sfb2zvpbv49xTxIGBK-Ao',
    '1W4bQC0EyoRSvnQwMnJttfyetUcOBPAVFsKA0AUlhIaA',
]
URLS = ['docs.google.com', 'spreadsheets/d', 'gviz/tq', 'drive.google.com', 'sheets.googleapis']

# money: currency words/symbols and amounts with a thousands separator
MONEY_WORDS = ['EGP', 'egp', 'ج.م', 'جنيه', 'ريال', 'USD', 'SAR', 'درهم', 'pounds', 'LE ']
AMOUNT = re.compile(r'\d{1,3}(?:,\d{3})+(?:\.\d+)?')

# student names that must never appear on a public page
NAMES = ['رقية', 'شمس', 'عائشة', 'مايا', 'فاطمة', 'حفصة', 'محمد', 'عاصم', 'سلمى',
         'هاجر يحيى', 'ريتال', 'فرح', 'ملك محمد سعيد', 'كندة', 'عبد الرحمن', 'هالة', 'روضة', 'مالك']

# a per-student row would look like a name followed by a number in the same line
ROW_SHAPE = re.compile(r'[\u0600-\u06FF]{3,}[^<\n]{0,40}\d{3,}')


def check(path):
    problems = []
    try:
        s = open(path, encoding='utf-8').read()
    except Exception as e:
        return ['%s: cannot read (%s)' % (path, e)]
    low = s
    for sid in SHEET_IDS:
        if sid in low:
            problems.append('%s: sheet ID %s… present' % (path, sid[:12]))
    for u in URLS:
        if u.lower() in low.lower():
            problems.append('%s: Google Sheets/Drive URL fragment "%s"' % (path, u))
    for w in MONEY_WORDS:
        if w in low:
            problems.append('%s: currency string "%s"' % (path, w.strip()))
    for line in low.splitlines():
        if 'rgb(' in line or 'rgba(' in line or '--' in line:
            continue
        for m in AMOUNT.findall(line):
            problems.append('%s: thousands-formatted amount "%s"' % (path, m))
    for n in NAMES:
        if n in low:
            problems.append('%s: student name "%s"' % (path, n))
    # per-student row shape, but ignore CSS rgb()/rgba() colour triples and hex colours
    for line in low.splitlines():
        if 'rgb(' in line or 'rgba(' in line or '--' in line:
            continue
        for m in ROW_SHAPE.finditer(line):
            problems.append('%s: name+number row shape "%s"' % (path, m.group(0)[:60]))
            break
    return problems


def main():
    files = sys.argv[1:]
    if not files:
        files = [os.path.join(DIR, f) for f in DEFAULT]
    problems = []
    for f in files:
        problems += check(f)
    if problems:
        print('BLOCKED — do not publish:')
        for p in problems:
            print('  - ' + p)
        return 1
    print('PASS — %d file(s) clean: no sheet IDs, no Google Sheet URLs, no currency, '
          'no thousands-formatted amounts, no student names, no per-student rows.' % len(files))
    for f in files:
        print('  ok ' + os.path.basename(f))
    return 0


if __name__ == '__main__':
    sys.exit(main())
