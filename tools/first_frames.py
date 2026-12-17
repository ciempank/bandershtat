# Перший кадр у високій якості для старих постів (до 935), де обкладинкою був сам перший кадр відео.
# Скачує лише ПОЧАТОК кожного відео (кілька МБ), а не весь файл, і зберігає перший кадр у папку first_frames/.
#
# 1) Поклади цей файл поруч з thumbs_export.py і файлом wwelooks.session (тоді входити заново не треба)
# 2) У терміналі:  pip install -U telethon av pillow
# 3) Впиши api_id та api_hash (ті самі, що в thumbs_export.py)
# 4) Запусти:  python first_frames.py
# Можна перервати й запустити знову — готові кадри пропускаються.

import sys, os, subprocess
# працюємо з папки, де лежить скрипт (там і wwelooks.session), навіть якщо запуск подвійним кліком
os.chdir(os.path.dirname(os.path.abspath(__file__)))
# якщо бібліотек нема саме в ЦЬОМУ Python — ставимо їх сюди автоматично
for mod, pkg in (('telethon', 'telethon'), ('av', 'av'), ('PIL', 'pillow')):
    try:
        __import__(mod)
    except ImportError:
        print(f'Встановлюю {pkg} для {sys.executable} …')
        subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-U', pkg])

import asyncio, io
from telethon import TelegramClient
import av

API_ID = 1234567                 # ← твій api_id (число)
API_HASH = 'твій_api_hash'       # ← твій api_hash (рядок)
CHANNEL = -1002154937311

# пости, з яких на сайті відкривається випуск (перша частина кожного шоу до поста 935)
IDS = [6, 8, 10, 14, 17, 24, 26, 31, 34, 36, 38, 41, 43, 45, 49, 52, 54, 57, 59, 62, 64, 67, 69, 71, 73, 76, 79, 81, 83, 87, 88, 90, 92, 94, 97, 98, 100, 102, 106, 108, 111, 114, 116, 118, 121, 124, 126, 129, 132, 135, 138, 140, 143, 146, 148, 151, 153, 156, 158, 161, 163, 167, 169, 172, 175, 178, 181, 184, 187, 191, 195, 197, 199, 201, 203, 206, 210, 213, 216, 222, 226, 227, 229, 231, 233, 235, 237, 239, 241, 243, 245, 247, 248, 249, 250, 253, 254, 255, 256, 257, 258, 259, 261, 262, 264, 267, 270, 273, 276, 279, 282, 284, 287, 290, 293, 296, 299, 302, 304, 308, 310, 313, 315, 317, 319, 320, 322, 325, 328, 331, 334, 337, 340, 343, 346, 349, 352, 355, 358, 361, 364, 367, 370, 373, 376, 377, 378, 381, 382, 383, 385, 387, 388, 389, 390, 391, 393, 394, 395, 396, 397, 398, 399, 400, 401, 403, 404, 405, 407, 410, 411, 415, 419, 423, 428, 433, 439, 443, 449, 456, 463, 469, 472, 477, 482, 486, 490, 493, 498, 502, 507, 512, 517, 522, 527, 533, 538, 543, 548, 552, 558, 562, 567, 571, 576, 579, 583, 587, 591, 596, 600, 603, 604, 606, 609, 611, 620, 623, 625, 627, 629, 632, 636, 640, 641, 644, 645, 649, 652, 655, 658, 667, 668, 671, 677, 679, 680, 685, 686, 690, 694, 699, 702, 705, 707, 710, 713, 719, 723, 726, 729, 732, 735, 740, 744, 747, 750, 753, 755, 758, 763, 765, 768, 771, 773, 775, 778, 782, 785, 789, 794, 797, 799, 802, 804, 807, 812, 814, 817, 821, 828, 831, 834, 838, 840, 842, 844, 847, 849, 850, 853, 855, 858, 865, 869, 871, 874, 878, 881, 885, 891, 895, 898, 901, 905, 907, 914, 921, 925, 927, 932]

CHUNK = 512 * 1024
MAX_W = 960                      # ширина для сайту
QUALITY = 82                     # якість webp

def first_frame(data):
    with av.open(io.BytesIO(data)) as c:
        for frame in c.decode(video=0):
            return frame.to_image()

async def main():
    os.makedirs('first_frames', exist_ok=True)
    client = TelegramClient('wwelooks', API_ID, API_HASH)
    await client.start(phone=lambda: input('Номер телефону (+380…): '),
                       code_callback=lambda: input('Код з Telegram: '),
                       password=lambda: input('Хмарний пароль (двоетапна перевірка): '))
    ok = fail = skip = 0
    failed = []
    async with client:
        for i in range(0, len(IDS), 50):
            msgs = await client.get_messages(CHANNEL, ids=IDS[i:i + 50])
            for m in msgs:
                if not m or not m.document:
                    continue
                path = f'first_frames/{m.id}.webp'
                if os.path.exists(path):
                    skip += 1
                    continue
                img, buf = None, b''
                # беремо початок файлу: 2, 4, 8, 16 МБ — поки не вийде розкодувати кадр
                for mb in (2, 4, 8, 16):
                    need = mb * 1024 * 1024
                    async for part in client.iter_download(m.document, offset=len(buf), request_size=CHUNK,
                                                           limit=(need - len(buf)) // CHUNK):
                        buf += part
                    try:
                        img = first_frame(buf)
                        if img:
                            break
                    except Exception:
                        pass
                if img:
                    img = img.convert('RGB')
                    if img.width > MAX_W:
                        img = img.resize((MAX_W, round(img.height * MAX_W / img.width)))
                    img.save(path, 'WEBP', quality=QUALITY, method=6)
                    ok += 1
                    if ok % 10 == 0:
                        print(f'… готово {ok}')
                else:
                    fail += 1
                    failed.append(m.id)
    print(f'Готово: кадрів {ok}, вже було {skip}, не вдалося {fail}')
    if failed:
        print("Не вдалося (лишиться звичайне прев'ю):", failed)
    print('Запакуй папку first_frames у zip і скинь.')

try:
    asyncio.run(main())
except Exception as e:
    print('ПОМИЛКА:', e)
input('\nНатисни Enter, щоб закрити…')
