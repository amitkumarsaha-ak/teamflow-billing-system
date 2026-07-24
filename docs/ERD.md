# TeamFlow Billing System - Database Schema

## Entity Relationship Diagram

```text
                    +----------------------+
                    |    organizations     |
                    +----------------------+
                    | id (PK)              |
                    | name                 |
                    | base_price           |
                    | included_members     |
                    | included_credits     |
                    | extra_member_price   |
                    | extra_credit_unit... |
                    | billing_period_start |
                    | created_at           |
                    | updated_at           |
                    +----------+-----------+
                               |
                 1             |             Many
                               |
        +----------------------+----------------------+
        |                                             |
        |                                             |
+-------v----------------+             +--------------v---------------+
| organization_members   |             |        credit_usage          |
+------------------------+             +------------------------------+
| id (PK)                |             | id (PK)                      |
| organization_id (FK)   |             | organization_id (FK)         |
| name                   |             | amount                       |
| email                  |             | source                       |
| status                 |             | reference_id                 |
| created_at             |             | created_at                   |
| updated_at             |             +------------------------------+
+------------------------+

                               |
                               |
                               |
                     +---------v---------+
                     |     invoices      |
                     +-------------------+
                     | id (PK)           |
                     | organization_id   |
                     | billing_period... |
                     | billing_period... |
                     | total             |
                     | breakdown (JSONB) |
                     | created_at        |
                     | updated_at        |
                     +-------------------+
```

---

## Tables

### organizations

Stores organization information and pricing plan.

### organization_members

Stores members belonging to an organization.

Only members with status **active** are counted for billing.

### credit_usage

Stores usage events.

Each usage event has a unique `reference_id` within an organization.

### invoices

Stores finalized invoices.

The invoice breakdown is stored as JSONB.

Only one invoice can exist for an organization within the same billing period.