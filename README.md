# Hussaini Kameti

Next.js + Supabase starter for the Hussaini Kameti committee website.

## Planned modules
- Public website
- Admin / Member authentication
- Functions
- Donations (Cash / UPI)
- Expenses
- Member money requests
- 5-member approval workflow for edits/removals
- Audit logs
- English + Gujarati
- Future payment-gateway integration

## Setup
1. Create a Next.js app or copy this starter into your repository.
2. Install dependencies.
3. Add Supabase environment variables:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
4. Run the SQL in `supabase/schema.sql`.
5. Create the first admin securely in Supabase Auth and assign the admin role.
6. Never put Supabase service-role keys in browser/client code.
