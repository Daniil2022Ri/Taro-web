# -*- coding: utf-8 -*-
"""Пережатие и уменьшение JPEG для сайта.

Запуск из корня проекта:
    python tools/optimize_images.py            # обработать новые/тяжёлые файлы
    python tools/optimize_images.py --dry-run  # только показать, что будет сделано

Правила:
  * ширина больше лимита — уменьшаем (пропорции сохраняются);
  * файл пережимается только если новая версия весит меньше;
  * имена файлов не меняются, поэтому HTML править не нужно.

Оригиналы всегда можно вернуть из истории git:
    git checkout -- img
"""
import io
import os
import sys
from PIL import Image

# папка -> (максимальная ширина, качество)
LIMITS = {
    'day_card': (720, 84),
    'reviews': (960, 84),
    'rasclad': (720, 84),
    'ritual': (720, 84),
}
DEFAULT = (960, 82)

dry_run = '--dry-run' in sys.argv

total_before = total_after = 0
changed = []

for root, _dirs, files in os.walk('img'):
    folder = os.path.basename(root)
    max_w, quality = LIMITS.get(folder, DEFAULT)

    for name in sorted(files):
        if not name.lower().endswith(('.jpg', '.jpeg', '.png')):
            continue

        path = os.path.join(root, name)
        size_before = os.path.getsize(path)
        total_before += size_before

        with Image.open(path) as im:
            is_png = im.format == 'PNG'
            im = im.convert('RGB' if is_png else im.mode)
            if im.width > max_w:
                ratio = max_w / im.width
                im = im.resize((max_w, round(im.height * ratio)), Image.LANCZOS)

            buf = io.BytesIO()
            im.save(buf, 'JPEG', quality=quality, optimize=True, progressive=True,
                    subsampling='medium')
            data = buf.getvalue()

        if len(data) < size_before:
            total_after += len(data)
            changed.append((path, size_before, len(data)))
            if not dry_run:
                with open(path, 'wb') as fh:
                    fh.write(data)
        else:
            total_after += size_before

for path, before, after in changed:
    print('%-55s %6.1f KB -> %6.1f KB' % (path, before / 1024, after / 1024))

print()
print('Файлов к обновлению: %d' % len(changed))
print('Было:   %.2f MB' % (total_before / 1048576))
print('Стало:  %.2f MB' % (total_after / 1048576))
if dry_run:
    print('Режим --dry-run: файлы не изменены')
