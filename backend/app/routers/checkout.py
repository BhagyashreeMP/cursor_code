import random
import string
from fastapi import APIRouter, Depends, Request, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Cart, CartItem, Order, OrderItem
from app.schemas import CheckoutRequest, OrderResponse, OrderItemResponse

router = APIRouter(prefix="/api", tags=["checkout"])


def generate_order_number() -> str:
    return "AJ" + "".join(random.choices(string.digits, k=8))


def get_cart_session_id(request: Request) -> str | None:
    return request.headers.get("X-Cart-Session") or request.cookies.get("cart_session")


@router.post("/checkout", response_model=OrderResponse)
def checkout(
    body: CheckoutRequest,
    request: Request,
    db: Session = Depends(get_db),
):
    session_id = get_cart_session_id(request)
    if not session_id:
        raise HTTPException(status_code=400, detail="Cart is empty or session missing")
    cart = db.query(Cart).filter(Cart.session_id == session_id).first()
    if not cart or not cart.items:
        raise HTTPException(status_code=400, detail="Cart is empty")
    total = 0.0
    order_items_data = []
    for item in cart.items:
        p = item.product
        if p.stock < item.quantity:
            raise HTTPException(
                status_code=400,
                detail=f"Insufficient stock for {p.name}",
            )
        subtotal = p.price * item.quantity
        total += subtotal
        order_items_data.append(
            OrderItem(
                product_id=p.id,
                product_name=p.name,
                price=p.price,
                weight_grams=p.weight_grams,
                quantity=item.quantity,
            )
        )
        p.stock -= item.quantity
    order_number = generate_order_number()
    full_address = body.shipping_address
    if body.city:
        full_address += f", {body.city}"
    if body.state:
        full_address += f", {body.state}"
    if body.postal_code:
        full_address += f" - {body.postal_code}"
    order = Order(
        order_number=order_number,
        customer_name=body.customer_name,
        customer_email=body.customer_email,
        customer_phone=body.customer_phone,
        shipping_address=full_address,
        city=body.city,
        state=body.state,
        postal_code=body.postal_code,
        payment_method=body.payment_method,
        total_amount=round(total, 2),
        status="confirmed",
    )
    db.add(order)
    db.flush()
    for oi in order_items_data:
        oi.order_id = order.id
        db.add(oi)
    db.query(CartItem).filter(CartItem.cart_id == cart.id).delete()
    db.commit()
    db.refresh(order)
    return OrderResponse(
        id=order.id,
        order_number=order.order_number,
        customer_name=order.customer_name,
        customer_email=order.customer_email,
        shipping_address=order.shipping_address,
        city=order.city,
        total_amount=order.total_amount,
        status=order.status,
        items=[
            OrderItemResponse(
                product_name=oi.product_name,
                price=oi.price,
                weight_grams=oi.weight_grams,
                quantity=oi.quantity,
                subtotal=oi.price * oi.quantity,
            )
            for oi in order.items
        ],
        created_at=order.created_at,
    )


@router.get("/orders/{order_id}", response_model=OrderResponse)
def get_order(order_id: int, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return OrderResponse(
        id=order.id,
        order_number=order.order_number,
        customer_name=order.customer_name,
        customer_email=order.customer_email,
        shipping_address=order.shipping_address,
        city=order.city,
        total_amount=order.total_amount,
        status=order.status,
        items=[
            OrderItemResponse(
                product_name=oi.product_name,
                price=oi.price,
                weight_grams=oi.weight_grams,
                quantity=oi.quantity,
                subtotal=oi.price * oi.quantity,
            )
            for oi in order.items
        ],
        created_at=order.created_at,
    )
