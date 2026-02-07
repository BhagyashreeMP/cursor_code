from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database import get_db
from app.models import Product, Category
from app.schemas import ProductResponse, ProductListResponse

router = APIRouter(prefix="/api/products", tags=["products"])


@router.get("", response_model=list[ProductListResponse])
def list_products(
    db: Session = Depends(get_db),
    category: int | None = Query(None, description="Category ID"),
    min_price: float | None = Query(None),
    max_price: float | None = Query(None),
    search: str | None = Query(None),
):
    q = db.query(Product).join(Category, Product.category_id == Category.id)
    if category is not None:
        q = q.filter(Product.category_id == category)
    if min_price is not None:
        q = q.filter(Product.price >= min_price)
    if max_price is not None:
        q = q.filter(Product.price <= max_price)
    if search:
        term = f"%{search}%"
        q = q.filter(
            or_(
                Product.name.like(term),
                Product.description.like(term),
            )
        )
    products = q.all()
    return [
        ProductListResponse(
            id=p.id,
            name=p.name,
            description=p.description,
            price=p.price,
            weight_grams=p.weight_grams,
            category_id=p.category_id,
            image_url=p.image_url,
            stock=p.stock,
            category_name=p.category.name if p.category else None,
        )
        for p in products
    ]


@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Product not found")
    return product
