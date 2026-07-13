# 🏗️ "Organizer" Database Architecture Documentation

This document describes the design logic, relationships, and optimization strategy of the database for the "Organizer" SaaS application.

## 🛠️ Tech Stack & Data Structure
* **DBMS:** MongoDB (NoSQL)
* **Architectural Pattern:** Multi-tenant isolated structure with cascading relationships.

## 📂 Collections and Relationships Description (Data Model)

1. **collection_users (Users)**
   * *Role:* Stores user profiles and account data.
   * *Relationships:* The root anchor of the entire system. Independent entity.

2. **collection_categories (Dynamic Categories)**
   * *Role:* Main menu tabs (e.g., "Clients", "Orders").
   * *Relationships:* Many-to-One (`N:1`) to `collection_users` via the `user_id` field.

3. **collection_catalogs (Dynamic Catalogs)**
   * *Role:* Subfolders inside categories (e.g., "Organizations", "Individuals").
   * *Relationships:* Many-to-One (`N:1`) to `collection_categories` via the `category_id` field. Contains a cascading `user_id` field for data isolation security.

4. **collection_items (Counterparties / Elements)**
   * *Role:* Record cards stored inside catalogs.
   * *Relationships:* Many-to-One (`N:1`) to `collection_catalogs` via the `catalog_id` field.
   * *Features:* Implements the "Attribute Pattern" (`dynamic_fields`) to handle custom dynamic fields.

5. **collection_tasks (Tasks with Timer)**
   * *Role:* Specific tasks assigned to counterparties.
   * *Relationships:* Many-to-One (`N:1`) to `collection_items` via the `item_id` field.
   * *Features:* Embedded `timer` object for precise accumulated time tracking (Delta Time Pattern).

## 🛡️ Security & Performance (Indexes)
Every collection (except `collection_users`) contains a `user_id` field. This enables the backend to enforce multi-tenant data isolation and reject unauthorized cross-user requests at the query level.

To ensure high performance in production, the following compound indexes must be created:
* `db.collection_items.createIndex({ user_id: 1, catalog_id: 1 })`
* `db.collection_tasks.createIndex({ user_id: 1, item_id: 1 })`
