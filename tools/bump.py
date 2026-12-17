"""Оновлює номер версії (?v=…) у посиланнях на css/js в index.html, щоб глядачі одразу отримали нову версію,
а не стару з кешу браузера / Telegram.  Запуск після будь-якої зміни в css/ або js/:  python tools/bump.py"""
import pathlib, re, time
p = pathlib.Path(__file__).resolve().parent.parent / 'index.html'
v = time.strftime('%Y%m%d%H%M')
s = re.sub(r'((?:css/style\.css|js/[\w-]+\.js)\?v=)\d+', r'\g<1>' + v, p.read_text(encoding='utf-8'))
p.write_text(s, encoding='utf-8'); print('версія', v)
