from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from database import get_db
from models import Item, Kategori

app = FastAPI(title="API Katalog Resep Nusantara")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ItemIn(BaseModel):
    judul: str = Field(min_length=3)
    kategori: str
    daerahAsal: str = Field(min_length=3)
    waktuMasak: int = Field(gt=0)
    tingkatKesulitan: str = Field(pattern=r"^(mudah|sedang|sulit)$")


class ItemOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    judul: str
    kategori: str
    daerahAsal: str
    waktuMasak: int
    tingkatKesulitan: str


class KategoriOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    nama: str


def ke_out(item: Item) -> ItemOut:
    return ItemOut(
        id=item.id,
        judul=item.judul,
        kategori=item.kategori.nama,
        daerahAsal=item.daerah_asal,
        waktuMasak=item.waktu_masak,
        tingkatKesulitan=item.tingkat_kesulitan,
    )


def cari_kategori(db: Session, nama: str) -> Kategori:
    kat = db.scalar(select(Kategori).where(Kategori.nama == nama))
    if kat is None:
        raise HTTPException(status_code=422, detail="Kategori tidak dikenal")
    return kat


@app.get("/kategori", response_model=list[KategoriOut])
def daftar_kategori(db: Session = Depends(get_db)):
    return db.scalars(select(Kategori).order_by(Kategori.id)).all()


@app.get("/item", response_model=list[ItemOut])
def daftar_item(db: Session = Depends(get_db)):
    items = db.scalars(select(Item).order_by(Item.id)).all()
    return [ke_out(i) for i in items]


@app.get("/item/{item_id}", response_model=ItemOut)
def detail_item(item_id: int, db: Session = Depends(get_db)):
    item = db.get(Item, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Item tidak ditemukan")
    return ke_out(item)


@app.post("/item", response_model=ItemOut, status_code=201)
def tambah_item(data: ItemIn, db: Session = Depends(get_db)):
    kat = cari_kategori(db, data.kategori)
    baru = Item(
        judul=data.judul,
        kategori_id=kat.id,
        daerah_asal=data.daerahAsal,
        waktu_masak=data.waktuMasak,
        tingkat_kesulitan=data.tingkatKesulitan,
    )
    db.add(baru)
    db.commit()
    db.refresh(baru)
    return ke_out(baru)


@app.put("/item/{item_id}", response_model=ItemOut)
def ubah_item(item_id: int, data: ItemIn, db: Session = Depends(get_db)):
    item = db.get(Item, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Item tidak ditemukan")
    kat = cari_kategori(db, data.kategori)
    item.judul = data.judul
    item.kategori_id = kat.id
    item.daerah_asal = data.daerahAsal
    item.waktu_masak = data.waktuMasak
    item.tingkat_kesulitan = data.tingkatKesulitan
    db.commit()
    db.refresh(item)
    return ke_out(item)


@app.delete("/item/{item_id}", status_code=204)
def hapus_item(item_id: int, db: Session = Depends(get_db)):
    item = db.get(Item, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Item tidak ditemukan")
    db.delete(item)
    db.commit()
    return None
