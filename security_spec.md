# Security Specification - Hermina Luxury Skincare

## Data Invariants
1. A user can only read and write their own profile (`users/{userId}`).
2. Products are read-only for public/customers, and writeable only by admins (simulated via lack of client-side write rules).
3. Orders can be created by authenticated users, but once created, only the processing status can be updated by a system/admin (simulated).
4. Consultation records are private to the user who took them.
5. All IDs must match standard ID patterns.
6. Timestamps must use server time.

## The Dirty Dozen Payloads (Expect PERMISSION_DENIED)

1. **Identity Spoofing**: Attempt to create a user profile for a different UID.
2. **PII Leak**: Attempt to read all user profiles as a standard user.
3. **Price Manipulation**: Attempt to update a product price from the client.
4. **Illegal Order Creation**: Attempt to create an order for a different user.
5. **Ghost Fields**: Adding a `role: 'admin'` field to a user profile during registration.
6. **Negative Quantity**: Creating an order with -5 items.
7. **Bypassing Validation**: Sending a string for a price field in a product (if write were allowed).
8. **Stateless Update**: Updating a 'delivered' order back to 'pending'.
9. **Resource Poisoning**: Using a 2MB string as a product ID.
10. **Consultation Hijack**: Reading someone else's skin consultation results.
11. **Timestamp Forgery**: Manually setting `createdAt` to a date in the past.
12. **Unauthorized Product Addition**: Attempting to add a new product via the client SDK.
