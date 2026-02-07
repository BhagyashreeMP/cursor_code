from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class CategoryBase(BaseModel):
    name: str
    slug: str


class CategoryResponse(CategoryBase):
    id: int

    class Config:
        from_attributes = True


class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    weight_grams: float
    category_id: int
    image_url: Optional[str] = None
    stock: int = 1


class ProductResponse(ProductBase):
    id: int
    category: Optional[CategoryResponse] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ProductListResponse(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    price: float
    weight_grams: float
    category_id: int
    image_url: Optional[str] = None
    stock: int = 1
    category_name: Optional[str] = None

    class Config:
        from_attributes = True


class CartItemAdd(BaseModel):
    product_id: int
    quantity: int = 1


class CartItemUpdate(BaseModel):
    quantity: int


class CartItemResponse(BaseModel):
    id: int
    product_id: int
    product_name: str
    price: float
    weight_grams: float
    quantity: int
    image_url: Optional[str] = None

    class Config:
        from_attributes = True


class CartResponse(BaseModel):
    id: int
    session_id: str
    items: List[CartItemResponse] = []
    total_items: int = 0
    total_amount: float = 0.0
    total_weight_grams: float = 0.0

    class Config:
        from_attributes = True


class CheckoutRequest(BaseModel):
    customer_name: str
    customer_email: str
    customer_phone: Optional[str] = None
    shipping_address: str
    city: str
    state: Optional[str] = None
    postal_code: Optional[str] = None
    payment_method: str = "card"


class OrderItemResponse(BaseModel):
    product_name: str
    price: float
    weight_grams: float
    quantity: int
    subtotal: float

    class Config:
        from_attributes = True


class OrderResponse(BaseModel):
    id: int
    order_number: str
    customer_name: str
    customer_email: str
    shipping_address: str
    city: str
    total_amount: float
    status: str
    items: List[OrderItemResponse] = []
    created_at: datetime

    class Config:
        from_attributes = True
