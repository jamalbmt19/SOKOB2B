# SokoB2B — East Africa B2B Wholesale Marketplace

A full-stack B2B marketplace connecting East African suppliers with domestic and international buyers. Built with Next.js 14, Supabase, and TypeScript.

---

## What's included

| Deliverable | File |
|---|---|
| TypeScript types | `src/types/index.ts` |
| PostgreSQL schema | `supabase/migrations/001_initial_schema.sql` |
| Seed data | `supabase/migrations/002_seed_data.sql` |
| Supabase client | `src/lib/supabase.ts` |
| Zod validators | `src/lib/validators.ts` |
| API helpers (auth, pagination) | `src/lib/api-helpers.ts` |
| Shipping estimator | `src/lib/shipping-estimator.ts` |
| POST /api/products/create | Supplier creates product listing |
| GET /api/products | Public paginated product catalog |
| POST /api/rfq/create | Buyer submits RFQ |
| GET /api/rfq | Buyer's RFQ list with quotes |
| POST /api/suppliers/onboard | Supplier profile registration |
| GET/PATCH /api/admin/suppliers | Admin verification dashboard |
| Supplier onboarding UI | `src/components/SupplierOnboarding.tsx` |
| Admin dashboard UI | `src/components/AdminVerificationDashboard.tsx` |

---

## Quick start

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com) → New project. Copy your project URL and API keys.

### 2. Run the database migrations

In Supabase dashboard → SQL Editor, run in order:
1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_seed_data.sql` (dev only)

Or with the Supabase CLI:
```bash
supabase db push
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
# Fill in your Supabase URL and keys
```

### 4. Install and run

```bash
npm install
npm run dev
```

---

## Database schema

```
auth.users (Supabase built-in)
    │
    └─► public.users (role: buyer | supplier | admin)
            │
            └─► supplier_profiles (verification_status, certifications JSONB)
                    │
                    ├─► products (tiered_pricing JSONB, quality_specs JSONB)
                    │
                    ├─► supplier_documents (for admin review)
                    │
                    └─► rfq_quotes (supplier responses to RFQs)

public.users (buyer)
    │
    ├─► rfqs (targeted or broadcast)
    │       └─► rfq_quotes
    │
    └─► saved_suppliers
```

---

## API reference

### Products

**POST /api/products/create** — `Authorization: Bearer <token>`
```json
{
  "title": "Arabica Coffee Beans AA",
  "category": "coffee_tea",
  "unit_type": "MT",
  "moq": 1,
  "tiered_pricing": [
    { "min_quantity": 1, "max_quantity": 5, "price_per_unit": 3.20, "currency": "USD" },
    { "min_quantity": 6, "max_quantity": null, "price_per_unit": 2.80, "currency": "USD" }
  ],
  "quality_certifications": ["Organic", "Fair Trade"],
  "quality_specs": [
    { "key": "Moisture content", "value": "≤12.5%" },
    { "key": "Grade", "value": "AA" }
  ],
  "lead_time_days": 14,
  "port_of_loading": "Dar es Salaam"
}
```

**GET /api/products?category=coffee_tea&country=Tanzania&page=1&page_size=20**

---

### RFQ

**POST /api/rfq/create** — `Authorization: Bearer <token>`
```json
{
  "product_id": "uuid",
  "supplier_profile_id": "uuid",
  "is_broadcast": false,
  "product_description": "Arabica Coffee AA",
  "quantity": 10,
  "unit_type": "MT",
  "target_price_per_unit": 2.90,
  "currency": "USD",
  "incoterm": "FOB",
  "shipping_method": "sea_container",
  "delivery_deadline": "2026-10-01",
  "quality_requirements": "Organic cert required. Moisture ≤12.5%."
}
```

---

### Supplier onboarding

**POST /api/suppliers/onboard** — `Authorization: Bearer <token>`
```json
{
  "company_name": "Kilimanjaro Agro Exports Ltd",
  "business_reg_number": "TZ-BRN-4421987",
  "country": "Tanzania",
  "city": "Arusha",
  "phone": "+255754000001",
  "description": "Coffee and maize exporter...",
  "certifications": [
    { "name": "ISO 22000", "issuer": "Bureau Veritas", "valid_until": "2025-12-01" }
  ]
}
```

---

### Admin

**GET /api/admin/suppliers?status=pending** — `Authorization: Bearer <admin_token>`

**PATCH /api/admin/suppliers**
```json
{
  "supplier_profile_id": "uuid",
  "status": "verified",
  "notes": "Documents verified. Registration confirmed with TZ Business Registry."
}
```

---

## Shipping estimator

```typescript
import { estimateShipping, compareShippingOptions } from '@/lib/shipping-estimator'

// Single estimate
const estimate = estimateShipping({
  total_weight_kg: 10_000,   // 10 MT
  transport_type: 'sea_container_20ft',
  origin_hub: 'dar_es_salaam',
  destination_region: 'middle_east',
})

console.log(estimate.estimated_cost_usd)   // e.g. 1830
console.log(estimate.estimated_transit_days) // e.g. 12

// Compare all options at once
const options = compareShippingOptions(10_000, 'dar_es_salaam', 'middle_east')
```

---

## Next steps

- [ ] Wire up Supabase Auth UI (sign-up / login pages)
- [ ] Add Supabase Storage for product images and supplier documents
- [ ] Build the buyer-facing product detail page
- [ ] Implement WhatsApp notifications via Twilio (for RFQ broadcast)
- [ ] Add Resend for transactional email (verification, quote received)
- [ ] Build supplier dashboard (manage listings, view incoming RFQs)
- [ ] Add Stripe or Flutterwave for premium listing fees
- [ ] Deploy to Vercel