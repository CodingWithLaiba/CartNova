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
## 7. Actors and collections

CartNova has two main actors: vendors and customers. Each actor has different permissions for reading and writing data. These permissions protect customer information and prevent vendors from accessing other vendors' data.

### Vendor (role: vendor)

A vendor registers in the `users` collection with the role `vendor`. Each vendor creates exactly one store document in the `stores` collection, linked through `userId`.

The vendor can create and manage products in the `products` collection. Each product must have a `storeId` pointing to the vendor's own store. Vendors can only read and manage products belonging to their own store.

Vendors can read orders where `storeId` matches their own store. They must never access orders belonging to other vendors. They can also update the order status for their own store's orders.

### Customer (role: customer)

A customer registers in the `users` collection with the role `customer`.

Customers can browse published products from all stores through the public catalogue. They can view public store information but cannot create or modify products or stores.

Customers can create and manage their own cart items in the `cartitems` collection. Each cart item is linked to their `userId`. A single cart can contain products from multiple vendors.

During checkout, CartNova groups cart items by `storeId` and creates one separate order document for each distinct store. Customers can only read their own cart items and orders.

### Actor × collection permissions

| Collection | Vendor read | Vendor write | Customer read | Customer write |
|---|---|---|---|---|
| users | Own account | Own registration/account | Own account | Own registration/account |
| profiles | Own profile | Own profile | Own profile | Own profile |
| stores | Own store | Create one and manage own store | Public information | No |
| products | Own store's products | Own store's product CRUD | Published products | No |
| cartitems | No | No | Own cart items | Own cart items |
| orders | Own store's orders | Update own order status | Own orders | Create through checkout |

## 8. Seed Data Preview

The seed script will create enough data to test vendor isolation, customer cart ownership, and the public product catalogue.

| Entity | Count | Purpose |
|---|---:|---|
| Vendor users | 2 | Test vendor isolation |
| Customer users | 2 | Test customer cart ownership |
| Stores | 2 | One store per vendor |
| Products | 5–10 per store | Test catalogue and cart functionality |

Each vendor will own one store, and each store will contain its own products. This will help verify that vendors can access only their own data.

## 9. Isolation Tests to Implement

The following authorization checks will be implemented in Chapter 8:

- [ ] Vendor cannot PATCH another vendor's product.
- [ ] Vendor cannot PATCH another vendor's store.
- [ ] Customer cannot GET another customer's cart.

These checks will verify that users can only access or modify resources they are authorized to use.

## 10. Updated Status

The initial data model and actor permissions are documented. The collection fields, relationships, and access rules will be reviewed before implementation and may be refined as the project develops.