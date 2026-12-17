# Завантажує мініатюри (прев'ю) усіх відео з каналу WWE Looks у папку thumbs/
# Файли називаються за номером поста: thumbs/2283.jpg  →  пост https://t.me/c/2154937311/2283
#
# 1) Встанови Python 3 (python.org, при встановленні постав галочку "Add to PATH")
# 2) У терміналі:  pip install -U telethon   (потрібна версія 1.40+ — вона бачить кастомні обкладинки)
# 3) Впиши нижче свої api_id та api_hash з my.telegram.org
# 4) Запусти:  python thumbs_export.py
#    Перший раз попросить номер телефону і код з Telegram — це вхід у твій акаунт.
#    Після цього з'явиться файл wwelooks.session — НІКОМУ його не передавай.
# Можна перервати й запустити знову — вже завантажені мініатюри пропускаються.

import sys, os, subprocess
# працюємо з папки, де лежить скрипт (там і wwelooks.session), навіть якщо запуск подвійним кліком
os.chdir(os.path.dirname(os.path.abspath(__file__)))
# якщо бібліотек нема саме в ЦЬОМУ Python — ставимо їх сюди автоматично
for mod, pkg in (('telethon', 'telethon'), ('PIL', 'pillow')):
    try:
        __import__(mod)
    except ImportError:
        print(f'Встановлюю {pkg} для {sys.executable} …')
        subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-U', pkg])

import asyncio, io
from telethon import TelegramClient
from PIL import Image

API_ID = 1234567                 # ← твій api_id (число)
API_HASH = 'твій_api_hash'       # ← твій api_hash (рядок)
CHANNEL = -1002154937311         # канал WWE Looks (номер з посилань t.me/c/2154937311/...)
MAX_W = 960                      # ширина обкладинки для сайту (більші зменшуються)
QUALITY = 82                     # якість webp

def save_webp(data, path):
    img = Image.open(io.BytesIO(data)).convert('RGB')
    if img.width > MAX_W:
        img = img.resize((MAX_W, round(img.height * MAX_W / img.width)), Image.LANCZOS)
    img.save(path, 'WEBP', quality=QUALITY, method=6)

async def main():
    os.makedirs('thumbs', exist_ok=True)
    client = TelegramClient('wwelooks', API_ID, API_HASH)
    # пароль двоетапної перевірки вводиться ВИДИМО (стандартно Telethon ховає символи і здається, що нічого не друкується)
    await client.start(phone=lambda: input('Номер телефону (+380…): '),
                       code_callback=lambda: input('Код з Telegram: '),
                       password=lambda: input('Хмарний пароль (двоетапна перевірка): '))
    async with client:
        os.makedirs('covers', exist_ok=True)
        cov = frm = skip = 0
        async for m in client.iter_messages(CHANNEL):
            doc = m.document
            if not (m.video or (doc and (doc.mime_type or '').startswith('video'))):
                continue
            cover = getattr(m.media, 'video_cover', None)          # кастомна обкладинка, яку ставили при публікації
            path = f'covers/{m.id}.webp' if cover else f'thumbs/{m.id}.webp'
            if os.path.exists(path):
                skip += 1
                continue
            try:
                if cover:
                    data = await client.download_media(cover, file=bytes)        # фото обкладинки в найбільшому розмірі
                else:
                    data = await client.download_media(m, file=bytes, thumb=-1)  # обкладинки нема — кадр з відео
                if data:
                    save_webp(data, path)
                    if cover: cov += 1
                    else: frm += 1
                if (cov + frm) % 25 == 0:
                    print(f'… обкладинок {cov}, кадрів {frm}')
            except Exception as e:
                print(f'пост {m.id}: {e}')
        print(f'Готово: обкладинок {cov}, кадрів з відео {frm}, вже було {skip}.')
        print('Запакуй папки covers і thumbs в один zip і скинь.')

try:
    asyncio.run(main())
except Exception as e:
    print('ПОМИЛКА:', e)
input('\nНатисни Enter, щоб закрити…')
