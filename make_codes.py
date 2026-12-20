"""Генератор кодов для кристаллов.

Использование:
    python make_codes.py 330          # один код на 330 кристаллов
    python make_codes.py 330 5 Иван   # пять кодов с пометкой

Выдай код игроку после получения оплаты — он вводит его во вкладке «Лунная лавка».
"""
import sys
import time
import secrets

from main import connect_db, init_db

ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"


def make_code():
    raw = "".join(secrets.choice(ALPHABET) for _ in range(12))
    return "-".join(raw[i:i + 4] for i in range(0, 12, 4))


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return

    gems = int(sys.argv[1])
    count = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    note = " ".join(sys.argv[3:])

    init_db()
    con = connect_db()

    for _ in range(count):
        code = make_code()
        con.execute(
            "INSERT INTO codes (code, gems, note, created_at) VALUES (?, ?, ?, ?)",
            (code, gems, note, int(time.time() * 1000))
        )
        print(code, "->", gems, "кристаллов")

    con.commit()
    con.close()


if __name__ == "__main__":
    main()
