from sqlalchemy import CheckConstraint, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship


from database import Base


class Kategori(Base):
    __tablename__ = "kategori"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    nama: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)

    items: Mapped[list["Item"]] = relationship(back_populates="kategori")


class Item(Base):
    __tablename__ = "item"
    __table_args__ = (
        CheckConstraint("waktu_masak > 0", name="item_waktu_masak_positif"),
        CheckConstraint(
            "tingkat_kesulitan IN ('mudah', 'sedang', 'sulit')",
            name="item_tingkat_kesulitan_valid",
        ),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    judul: Mapped[str] = mapped_column(String(150), nullable=False)
    kategori_id: Mapped[int] = mapped_column(
        ForeignKey("kategori.id"), nullable=False
    )
    daerah_asal: Mapped[str] = mapped_column(String(100), nullable=False)
    waktu_masak: Mapped[int] = mapped_column(Integer, nullable=False)
    tingkat_kesulitan: Mapped[str] = mapped_column(String(10), nullable=False)

    kategori: Mapped["Kategori"] = relationship(back_populates="items")
