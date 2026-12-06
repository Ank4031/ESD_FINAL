# Academic ERP – 6.3 Student View Bill History (Frontend)

React + Vite + Tailwind CSS, with Google OAuth and two roles:
- **STUDENT** (normal user): sees their own due and paid bills, every instalment and the total paid, and downloads a receipt.
- **ADMIN** (accounts employee): looks up any student's bill history by roll number.

## Run

```bash
npm install
cp .env.example .env   # set VITE_GOOGLE_CLIENT_ID and VITE_API_BASE_URL
npm run dev            # http://localhost:5173
```

## Structure

```
src/
├── api/         axiosInstance (adds the JWT, handles 401), authApi, billApi
├── components/  Navbar, BillHistoryView (due/paid tabs), BillCard (instalments + receipt)
├── context/     AuthContext, AuthProvider, useAuth
├── pages/       LoginPage, StudentBillsPage, AdminBillsPage
├── routes/      AppRoutes, ProtectedRoute (role check)
└── utils/       asyncHandler, constants, formatters, receiptGenerator (PDF)
```

## Login flow

1. Google returns an ID token.
2. The frontend sends `POST /api/auth/google { idToken }`.
3. The backend returns `{ token, name, email, role, rollNumber }`.
4. The token is stored and sent as `Authorization: Bearer <token>` on every request.

## API

- `GET /api/student/bills` (STUDENT)
- `GET /api/admin/students/{rollNumber}/bills` (ADMIN)

Both return:
```json
{ "rollNumber": "IMT2020001", "name": "Student One", "domain": "iMTech CSE",
  "bills": [{ "billId": 1, "description": "Tuition Fee", "amount": 150000, "dueDate": "2026-08-01",
              "totalPaid": 150000, "balance": 0, "paid": true,
              "payments": [{ "paymentId": 1, "amount": 75000, "paymentDate": "2026-07-10" }] }] }
```
Errors come back as `{ "status": 404, "message": "..." }`.
