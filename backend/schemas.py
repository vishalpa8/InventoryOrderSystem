from pydantic import BaseModel, EmailStr
from uuid import UUID
from typing import List, Optional
from datetime import datetime

class ProductBase(BaseModel):
    name: str
    sku: str
    price: float
    stock_quantity: int

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: UUID

    class Config:
        from_attributes = True

class CustomerBase(BaseModel):
    name: str
    email: EmailStr
    phone: str

class CustomerCreate(CustomerBase):
    pass

class Customer(CustomerBase):
    id: UUID

    class Config:
        from_attributes = True

class OrderItemBase(BaseModel):
    product_id: UUID
    quantity: int

class OrderItemCreate(OrderItemBase):
    pass

class OrderItem(OrderItemBase):
    id: UUID
    price_per_unit: float

    class Config:
        from_attributes = True

class OrderCreate(BaseModel):
    customer_id: UUID
    items: List[OrderItemCreate]

class Order(BaseModel):
    id: UUID
    customer_id: UUID
    total_price: float
    status: str
    created_at: datetime
    items: List[OrderItem]

    class Config:
        from_attributes = True
