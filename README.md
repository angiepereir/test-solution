

I’ve completed the three tasks and pushed the code to my repository:

Repo: https://github.com/angiepereir/test-solution

What’s included:
1) Top bar: shows the user’s time zone (IANA name + GMT offset).
2) New Employee: replaced alerts with inline, field-level validation messages.
3) Clients: added an “Add client” button and modal with inline validation; list refresh on success.

How to run:
- Requirements: Node 20+
- Backend: configure server .env (Mongo/keys), run `npm install` and `npm run dev`


Endpoints used:
- POST /api/v1/user/create/employee
- POST /api/v1/user/create/client

Verification:
- Time zone is visible in the top bar.
- Employees → “+” (Add New Employee): leaving required fields empty shows inline errors.
- Clients → “Add client” button opens modal; inline validation and list refresh after create.

