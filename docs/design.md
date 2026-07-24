# TeamFlow Billing System - Solution Design

## Project Overview

The goal of this project is to build the billing module for TeamFlow, a team chat application.

Each organization subscribes to a pricing plan.

The system must:

- Store organization information.
- Store team members.
- Store credit usage.
- Calculate monthly billing.
- Generate invoices.
- Allow users to preview upcoming invoices.

---

# Billing Rule

Each organization has a pricing plan.

A pricing plan contains:

- Base Price
- Included Members
- Included Credits
- Extra Member Price
- Extra Credit Unit Price

Invoice Formula

Total =
Base Price
+
(Member Overage × Extra Member Price)
+
(Credit Overage Units × Extra Credit Unit Price)

Credit overage is billed per 1000 credits.

Any partial 1000 credits must be rounded UP.

Example:

Included Credits = 10000

Used Credits = 14500

Extra Credits = 4500

4500 / 1000 = 4.5

Rounded Up = 5 Units

---

# Main Components

The system consists of four parts.

1. Database
2. REST API
3. Billing Engine
4. Frontend Billing Page

---

# Database

The database stores:

- Organizations
- Organization Members
- Credit Usage
- Invoices

---

# REST API

The API provides endpoints to:

- Manage members
- Record credit usage
- Preview upcoming invoices
- Generate invoices
- View invoice history

---

# Billing Engine

The billing engine performs:

- Count active members
- Calculate member overage
- Calculate credit overage
- Calculate invoice total
- Save invoice

---

# Frontend

The billing page displays:

- Current plan
- Current billing period
- Active member count
- Credit usage
- Upcoming invoice preview
- Invoice history

---

# High-Level Architecture

Organization
        |
        |
        v
Organization Members
        |
        |
        v
Credit Usage
        |
        |
        v
Billing Calculation
        |
        |
        v
Invoice
        |
        |
        v
Frontend

---

# Assumptions

The following assumptions are made based only on the provided requirements.

1. Every organization has exactly one pricing plan.

2. Only ACTIVE members are counted for billing.

3. Credit usage belongs to one organization.

4. Each credit usage event has a unique reference_id within an organization.

5. One invoice can exist for only one organization and one billing period.

6. Upcoming invoice is calculated in real time and is not saved.

7. Generated invoices are stored in the database.

8. No payment gateway is required.

9. Email sending is optional.