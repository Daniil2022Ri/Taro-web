# -*- coding: utf-8 -*-
"""Проверка целостности сайта: ссылки, вложенность тегов, JSON-LD, скобки.

Запуск из корня проекта:
    python tools/check_site.py

Скрипт ничего не меняет — только проверяет и печатает найденные проблемы.
"""
import io
import json
import os
import re
import sys
from html.parser import HTMLParser

VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link',
        'meta', 'param', 'source', 'track', 'wbr'}
problems = []


class Checker(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.refs = []
        self.ids = set()
        self.dup_ids = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get('id'):
            if a['id'] in self.ids:
                self.dup_ids.append(a['id'])
            self.ids.add(a['id'])
        for key in ('src', 'href'):
            if a.get(key):
                self.refs.append(a[key])
        if tag not in VOID:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if not self.stack:
            problems.append('лишний </%s>' % tag)
            return
        if self.stack[-1] != tag:
            if tag in self.stack:
                while self.stack and self.stack[-1] != tag:
                    problems.append('не закрыт <%s> (перед </%s>)' % (self.stack.pop(), tag))
                self.stack.pop()
            else:
                problems.append('неожиданный </%s>' % tag)
        else:
            self.stack.pop()


def check_html(path):
    html = io.open(path, encoding='utf-8').read()
    parser = Checker()
    parser.feed(html)
    parser.close()

    if parser.stack:
        problems.append('%s: не закрыты теги %s' % (path, parser.stack))
    for dup in parser.dup_ids:
        problems.append('%s: повторяющийся id="%s"' % (path, dup))

    for ref in parser.refs:
        if ref.startswith(('http://', 'https://', 'mailto:', 'tel:', 'data:', '#')):
            continue
        clean = ref.split('#')[0].split('?')[0]
        target = clean.lstrip('/')
        if target == '':
            continue
        if not os.path.exists(target):
            problems.append('%s: нет файла для "%s"' % (path, ref))

    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            json.loads(m.group(1))
        except Exception as exc:  # noqa: BLE001
            problems.append('%s: JSON-LD невалиден: %s' % (path, exc))

    for m in re.finditer(r'src="([^"]*)"', html):
        if m.group(1).endswith('/') or m.group(1) == '':
            problems.append('%s: подозрительный src="%s"' % (path, m.group(1)))

    print('%-14s ok, h1=%d' % (path, html.count('<h1')))


for name in ('index.html', 'privacy.html', '404.html'):
    check_html(name)

css = io.open('style.css', encoding='utf-8').read()
if css.count('{') != css.count('}'):
    problems.append('style.css: дисбаланс скобок %d { / %d }' % (css.count('{'), css.count('}')))

for name in ['scripts.js'] + [os.path.join('scripts', f) for f in os.listdir('scripts')]:
    if not name.endswith('.js'):
        continue
    js = io.open(name, encoding='utf-8').read()
    if js.count('{') != js.count('}'):
        problems.append('%s: дисбаланс скобок' % name)

print()
if problems:
    print('ПРОБЛЕМЫ:')
    for pr in problems:
        print(' -', pr)
    sys.exit(1)
print('Все проверки пройдены')
