import json
from pathlib import Path

import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "app"))

from sqlalchemy import select
from sqlalchemy.orm import Session

from database import engine
from models import Item, Kategori

DATA = Path(__file__).parent.parent / "app" / "public" / "data" / "koleksi.json"


def main():
    resep = json.loads(DATA.read_text())
    with Session(engine) as db:
        if db.scalars(select(Item)).first() is not None:
            print("tabel item sudah berisi, seed dilewati")
            return
        kategori_by_nama = {}
        for r in resep:
            nama = r["kategori"]
            if nama not in kategori_by_nama:
                kat = db.scalar(select(Kategori).where(Kategori.nama == nama))
                if kat is None:
                    kat = Kategori(nama=nama)
                    db.add(kat)
                    db.flush()
                kategori_by_nama[nama] = kat
            db.add(
                Item(
                    judul=r["judul"],
                    kategori_id=kategori_by_nama[nama].id,
                    daerah_asal=r["daerahAsal"],
                    waktu_masak=r["waktuMasak"],
                    tingkat_kesulitan=r["tingkatKesulitan"],
                )
            )
        db.commit()
        print(f"seed selesai: {len(kategori_by_nama)} kategori, {len(resep)} item")


if __name__ == "__main__":
    main()
