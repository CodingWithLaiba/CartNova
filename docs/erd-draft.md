# ERD Draft: CartNova

**Author:** Laiba  
**Date:** 29 December 2026  
**Status:** Draft before Chapter 5 implementation

## 1. Overview

CartNova is a multi-vendor grocery marketplace. Customers can browse products from different stores, add products to their cart and place orders.

This document describes the planned MongoDB collections and how they relate to each other. It will be used as a reference when creating Mongoose models.

## 2. Entity Relationship Diagram

The diagram shows the main collections and their relationships.

```mermaid
erDiagram
    USERS ||--o| PROFILES : has
    USERS ||--o| STORES : owns
    STORES ||--o{ PRODUCTS : lists
    USERS ||--o{ CARTITEMS : has
    PRODUCTS ||--o{ CARTITEMS : referenced_by
    STORES ||--o{ CARTITEMS : groups
    USERS ||--o{ ORDERS : places
    STORES ||--o{ ORDERS : receives

    USERS {
        ObjectId _id
        string email
        string passwordHash
        string role
    }

    PROFILES {
        ObjectId _id
        ObjectId userId
        string displayName
        string avatarUrl
    }

    STORES {
        ObjectId _id
        ObjectId userId
        string name
        string address
    }

    PRODUCTS {
        ObjectId _id
        ObjectId storeId
        string name
        number price
        string unit
        number stockQty
        boolean isPerishable
    }

    CARTITEMS {
        ObjectId _id
        ObjectId userId
        ObjectId productId
        ObjectId storeId
        number quantity
    }

    ORDERS {
        ObjectId _id
        ObjectId customerId
        ObjectId storeId
        string status
        array orderItems
    }
```

### Embedded order items

Order items are not a separate collection. They are stored inside each order document as an embedded array.

Each order item will contain:

- `productId`
- `nameAtPurchase`
- `priceAtPurchase`
- `unitAtPurchase`
- `quantity`

The snapshot fields preserve the product details at the time of checkout.

## 3. Collection Inventory

| Collection | Purpose | Key fields |
|---|---|---|
| users | Stores account and login information | email, passwordHash, role |
| profiles | Stores user profile details | userId, displayName, avatarUrl |
| stores | Stores vendor shop information | userId, name, address |
| products | Stores grocery product listings | storeId, name, price, unit, stockQty, isPerishable |
| cartitems | Stores products added to customer carts | userId, productId, storeId, quantity |
| orders | Stores completed or ongoing purchases | customerId, storeId, status, orderItems[] |

## 4. Embed vs Reference Decisions

### User and Profile

**Decision: Reference**

The profile document stores `userId` as a reference to the users collection. Profile information is kept separate from login credentials.

### User and Store

**Decision: Reference**

The store document stores `userId` as a reference to its vendor. This keeps vendor account information separate from store information.

### Store and Product

**Decision: Reference**

Each product stores `storeId` as a reference to its store. A store can have many products, and products can be updated independently.

### User and CartItem

**Decision: Reference**

Each cart item stores `userId` to identify which customer's cart it belongs to. Cart items are stored separately because they change frequently.

### Product and CartItem

**Decision: Reference**

Each cart item stores `productId` to access the current product information, including its latest price and availability.

### Store and CartItem

**Decision: Reference**

Each cart item stores `storeId`. This helps group cart items by vendor during multi-vendor checkout.

### User and Order

**Decision: Reference**

Each order stores `customerId` to identify the customer who placed it.

### Store and Order

**Decision: Reference**

Each order stores `storeId` to identify the vendor responsible for fulfilling it. Multi-vendor checkout can create separate orders for different stores.

### Order and Order Items

**Decision: Embed**

Order items are embedded inside the order document. They contain purchase snapshots such as product name, price and unit. These values should not change when the original product is updated.

## 5. Important Data-Modelling Decisions

- Products will remain in their own collection instead of being embedded inside stores.
- Cart items will reference live products.
- Order items will contain purchase snapshots.
- Store and vendor ownership will be represented through ObjectId references.
- Product images will be stored as URL strings, not binary image data.
- Mongoose schemas will define and validate the collection structures in Chapter 5.

## 6. Status

This is the initial data-model draft for CartNova. The collection fields and relationships will be reviewed before implementation and may be refined as the project develops.