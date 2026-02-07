import uuid
from fastapi import APIRouter, Depends, Request, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Cart, CartItem, Product
from app.schemas import CartItemAdd, CartItemUpdate, CartResponse, CartItemResponse

router = APIRouter(prefix="/api/cart", tags=["cart"])


def get_or_create_session_id(request: Request) -> str:
    session_id = request.headers.get("X-Cart-Session") or request.cookies.get("cart_session")
    if not session_id:
        session_id = str(uuid.uuid4())
    return session_id


def get_or_create_cart(db: Session, session_id: str) -> Cart:
    cart = db.query(Cart).filter(Cart.session_id == session_id).first()
    if not cart:
        cart = Cart(session_id=session_id)
        db.add(cart)
        db.commit()
        db.refresh(cart)
    return cart


@router.get("", response_model=CartResponse)
def get_cart(request: Request, db: Session = Depends(get_db)):
    session_id = get_or_create_session_id(request)
    cart = get_or_create_cart(db, session_id)
    items_data = []
    total_amount = 0.0
    total_weight = 0.0
    for item in cart.items:
        p = item.product
        subtotal = p.price * item.quantity
        total_amount += subtotal
        total_weight += p.weight_grams * item.quantity
        items_data.append(
            CartItemResponse(
                id=item.id,
                product_id=p.id,
                product_name=p.name,
                price=p.price,
                weight_grams=p.weight_grams,
                quantity=item.quantity,
                image_url=p.image_url,
            )
        )
    return CartResponse(
        id=cart.id,
        session_id=cart.session_id,
        items=items_data,
        total_items=sum(i.quantity for i in cart.items),
        total_amount=round(total_amount, 2),
        total_weight_grams=round(total_weight, 2),
    )


@router.post("", response_model=CartResponse)
def add_to_cart(
    body: CartItemAdd,
    request: Request,
    db: Session = Depends(get_db),
):
    product = db.query(Product).filter(Product.id == body.product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    if product.stock < body.quantity:
        raise HTTPException(status_code=400, detail="Insufficient stock")
    session_id = get_or_create_session_id(request)
    cart = get_or_create_cart(db, session_id)
    existing = db.query(CartItem).filter(
        CartItem.cart_id == cart.id,
        CartItem.product_id == body.product_id,
    ).first()
    if existing:
        existing.quantity += body.quantity
    else:
        cart.items.append(
            CartItem(product_id=body.product_id, quantity=body.quantity)
        )
    db.commit()
    return get_cart(request, db)


@router.put("/items/{item_id}", response_model=CartResponse)
def update_cart_item(
    item_id: int,
    body: CartItemUpdate,
    request: Request,
    db: Session = Depends(get_db),
):
    session_id = get_or_create_session_id(request)
    cart = get_or_create_cart(db, session_id)
    item = db.query(CartItem).filter(
        CartItem.id == item_id,
        CartItem.cart_id == cart.id,
    ).first()
    if not item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    if body.quantity <= 0:
        db.delete(item)
        db.commit()
        return get_cart(request, db)
    item.quantity = body.quantity
    db.commit()
    return get_cart(request, db)


@router.delete("/items/{item_id}", response_model=CartResponse)
def remove_cart_item(
    item_id: int,
    request: Request,
    db: Session = Depends(get_db),
):
    session_id = get_or_create_session_id(request)
    cart = get_or_create_cart(db, session_id)
    item = db.query(CartItem).filter(
        CartItem.id == item_id,
        CartItem.cart_id == cart.id,
    ).first()
    if not item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    db.delete(item)
    db.commit()
    return get_cart(request, db)
