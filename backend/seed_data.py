"""
Run this script to create the database and seed sample antique jewelry products.
Usage: python seed_data.py
Ensure MySQL is running and database 'antique_jewelry' exists, or create it:
  CREATE DATABASE antique_jewelry;
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy import create_engine, text
from app.config import settings
from app.database import Base
from app.models import Category, Product

def create_db_if_not_exists():
    # Connect without database to create it
    base_url = settings.database_url.rsplit("/", 1)[0]
    engine = create_engine(base_url + "/")
    with engine.connect() as conn:
        conn.execute(text("CREATE DATABASE IF NOT EXISTS antique_jewelry"))
        conn.commit()


def seed():
    create_db_if_not_exists()
    engine = create_engine(settings.database_url)
    Base.metadata.create_all(bind=engine)

    from sqlalchemy.orm import sessionmaker
    Session = sessionmaker(bind=engine)
    db = Session()

    if db.query(Category).first():
        print("Data already seeded. Skipping.")
        db.close()
        return

    categories_data = [
        {"name": "Necklaces", "slug": "necklaces"},
        {"name": "Rings", "slug": "rings"},
        {"name": "Earrings", "slug": "earrings"},
        {"name": "Bracelets", "slug": "bracelets"},
        {"name": "Brooches", "slug": "brooches"},
    ]
    for c in categories_data:
        db.add(Category(**c))
    db.commit()

    categories = {c.slug: c.id for c in db.query(Category).all()}

    products_data = [
        {
            "name": "Victorian Locket Necklace",
            "description": "Elegant Victorian-era silver locket with intricate filigree. Circa 1890.",
            "price": 245.00,
            "weight_grams": 18.5,
            "category_id": categories["necklaces"],
            "image_url": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400",
            "stock": 1,
        },
        {
            "name": "Art Deco Crystal Drop Necklace",
            "description": "Stunning Art Deco crystal and rhinestone drop necklace. 1920s.",
            "price": 389.00,
            "weight_grams": 42.0,
            "category_id": categories["necklaces"],
            "image_url": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
            "stock": 1,
        },
        {
            "name": "Antique Gold Signet Ring",
            "description": "18K gold signet ring with family crest. Edwardian period.",
            "price": 1250.00,
            "weight_grams": 12.2,
            "category_id": categories["rings"],
            "image_url": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400",
            "stock": 1,
        },
        {
            "name": "Edwardian Sapphire Ring",
            "description": "Platinum and sapphire cocktail ring. Early 1900s.",
            "price": 2890.00,
            "weight_grams": 8.5,
            "category_id": categories["rings"],
            "image_url": "https://images.unsplash.com/photo-1603561589922-2d2b2b2b2b2b?w=400",
            "stock": 1,
        },
        {
            "name": "Art Nouveau Pearl Earrings",
            "description": "Handcrafted Art Nouveau sterling silver and freshwater pearl drops.",
            "price": 165.00,
            "weight_grams": 6.8,
            "category_id": categories["earrings"],
            "image_url": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
            "stock": 2,
        },
        {
            "name": "Victorian Jet Drop Earrings",
            "description": "Mourning-style jet and silver earrings. Victorian era.",
            "price": 198.00,
            "weight_grams": 9.2,
            "category_id": categories["earrings"],
            "image_url": "https://images.unsplash.com/photo-1573408301185-6a1b8a2b2b2b?w=400",
            "stock": 1,
        },
        {
            "name": "Antique Silver Bangle Bracelet",
            "description": "Sterling silver bangle with engraved floral motif. Circa 1880.",
            "price": 320.00,
            "weight_grams": 35.0,
            "category_id": categories["bracelets"],
            "image_url": "https://images.unsplash.com/photo-1611652022419-a9419f74343a?w=400",
            "stock": 1,
        },
        {
            "name": "Georgian Link Bracelet",
            "description": "18K gold link bracelet with rose-cut diamonds. Georgian period.",
            "price": 4200.00,
            "weight_grams": 22.5,
            "category_id": categories["bracelets"],
            "image_url": "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400",
            "stock": 1,
        },
        {
            "name": "Art Deco Enamel Brooch",
            "description": "Platinum and enamel geometric brooch. 1920s.",
            "price": 675.00,
            "weight_grams": 15.3,
            "category_id": categories["brooches"],
            "image_url": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400",
            "stock": 1,
        },
        {
            "name": "Victorian Cameo Brooch",
            "description": "Shell cameo in carved gold frame. Mid-Victorian.",
            "price": 445.00,
            "weight_grams": 28.0,
            "category_id": categories["brooches"],
            "image_url": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
            "stock": 1,
        },
    ]

    for p in products_data:
        db.add(Product(**p))
    db.commit()
    print("Seeded categories and products successfully.")
    db.close()


if __name__ == "__main__":
    seed()
