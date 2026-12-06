# Viva Guide – 6.3 Student View Bill History

Backend Java files are under `billHistory/src/main/java/billHistory/com/example/billHistory/` (shortened to `…/` below).
Frontend files are under `frontend/src/`.

## 1. How one request flows

```
Browser (React)                         Spring Boot                              PostgreSQL
───────────────                         ───────────                              ──────────
StudentBillsPage
  → billApi.fetchMyBills()
  → axiosInstance (adds "Bearer <jwt>") → JwtAuthenticationFilter (reads role)
                                        → SecurityConfig (STUDENT only?)
                                        → BillController.getMyBills()
                                        → BillService.getByEmail()
                                        → StudentRepository                 →  students (+ domains)
                                        → StudentBillRepository             →  student_bills + bills
                                        → StudentPaymentRepository          →  student_payment
                                        ← BillHistoryResponse (DTO, JSON)
  ← asyncHandler returns { data, error }
BillHistoryView → BillCard (instalments, totals, receipt)
```

## 2. Login flow (Google OAuth + RBAC)

1. `LoginPage.jsx`: the Google button returns an **ID token**.
2. `authApi.js` sends `POST /api/auth/google { idToken }`.
3. `AuthService.login()` verifies the token with Google (checking that the audience is our client ID).
4. Role: the email is in `app.admin-emails` → **ADMIN**. Any other Google account → **STUDENT**.
5. `JwtService.generateToken()` signs our own JWT (subject = email, claim = role, valid 1 day).
6. Frontend: `AuthProvider` saves the token and user in localStorage, and `AppRoutes` redirects by role.
7. Every request after that: `JwtAuthenticationFilter` reads the role from the JWT, and `SecurityConfig` allows `/api/student/**` only for STUDENT and `/api/admin/**` only for ADMIN.

Roles are enforced in **two places**: the backend (`SecurityConfig`, the real security) and the frontend (`ProtectedRoute`, which only decides what is shown).

## 3. Where to change what

| Change | Files to touch (in order) |
|---|---|
| **Add a column to bills** (e.g. `bill_category`) | `sql/create_tables.sql` (+ `alter_tables.sql` if it has a constraint) → `entity/Bill.java` → `dto/BillResponse.java` → `BillService.toBillResponse()` → `components/BillCard.jsx` (and `receiptGenerator.js` to show it on the receipt) |
| **Add a column to payments** (e.g. payment mode) | `create_tables.sql` → `entity/StudentPayment.java` → `dto/PaymentResponse.java` → `BillService.toBillResponse()` → `BillCard.jsx` table |
| **New endpoint** | `controller/BillController.java` → `service/BillService.java` → repository method if new data is needed → `SecurityConfig` rule if it's a new URL prefix → `frontend/src/api/billApi.js` → page/component |
| **New page in the frontend** | `pages/NewPage.jsx` → route in `routes/AppRoutes.jsx` (wrap in `ProtectedRoute` for a role) → `ROUTES` in `utils/constants.js` |
| **New role** (e.g. FACULTY) | `enums/Role.java` → role decision in `AuthService.login()` → URL rules in `config/SecurityConfig.java` → `ROLES` and `getHomeRoute` in `utils/constants.js` → `AppRoutes.jsx` |
| **Change who is admin** | `secrets.properties` → `app.admin-emails` (no code change) |
| **Change "paid" logic / totals** | `BillService.toBillResponse()` (the frontend only displays the values) |
| **Change an error message / status** | Where it's thrown: `new ApiException(HttpStatus.X, "...")` in the services. Generic handling: `exception/GlobalExceptionHandler.java`. 401/403 JSON: `SecurityConfig` |
| **Change the receipt layout** | `utils/receiptGenerator.js` |
| **Change the bill sort order** | Method name in `repository/StudentBillRepository.java` (`findByStudentIdOrderByBillDeadlineDesc`) |
| **Assign an existing bill to another student** | Data only: `INSERT INTO student_bills (student_id, bill_id)` (no code change) |
| **Token lifetime / DB / CORS** | `application.properties` (`app.jwt.expiration-ms`, datasource, `app.cors.allowed-origin`) |
| **Backend URL used by the frontend** | `frontend/.env` → `VITE_API_BASE_URL` |

## 4. Demo script

**Normal flow (student account):**
1. Open http://localhost:5173 → Sign in with Google (student account).
2. **Due Bills** tab: a partly paid bill shows its instalments, total paid and balance. An unpaid bill shows "No payments made yet", and its receipt button is disabled.
3. **Paid Bills** tab: the Exam Fee shows 3 instalments and the total.
4. Click **Download Receipt** → a PDF with every instalment, the total and the balance.

**Admin flow (second account):**
1. Log out → sign in with the admin account → you land on the admin search page.
2. Search `IMT2020001` → the same history view for that student.

**Exception flows:**

| Action | Result | Handled by |
|---|---|---|
| Admin searches an empty box | "Please enter a roll number" | `AdminBillsPage` validation |
| Admin searches `XYZ999` | "No student found with roll number XYZ999" (404) | `BillService` → `ApiException` → `GlobalExceptionHandler` |
| Student types `/admin/bills` in the URL | Redirected back to their own page | `ProtectedRoute` |
| Call `/api/admin/...` with a student token | 403 JSON | `SecurityConfig` accessDeniedHandler |
| Call the API without logging in | 401 JSON | `SecurityConfig` authenticationEntryPoint |
| Google account with no student record | "No student record is linked to …" | `BillService.getByEmail` |
| Backend stopped | "Unable to reach the server" | `asyncHandler.js` |
| Expired / tampered JWT | 401 → frontend logs out to the login page | `JwtAuthenticationFilter` + `axiosInstance` interceptor |

Quick API checks (PowerShell):
```powershell
curl.exe -i http://localhost:8080/api/student/bills                                  # 401
curl.exe -i -X POST -H "Content-Type: application/json" -d "{}" http://localhost:8080/api/auth/google   # 400
```

## 5. Likely questions

- **Why DTOs instead of returning entities?** To control exactly what JSON goes out, avoid lazy-loading and circular-reference errors, and keep the API stable when the tables change.
- **Why is `totalPaid` not a column?** It is derived from the payments. Storing it would duplicate data that could go out of sync. `BillService` computes it.
- **Why `NUMERIC(10,2)` / `BigDecimal` for money?** They are exact decimals. `double` gives rounding errors.
- **Why our own JWT and not the Google token on every request?** The Google token only proves who the user is. Our JWT also carries the **role**, has our expiry, and lets the backend check requests without calling Google each time.
- **Why `ddl-auto=validate`?** The schema is owned by the SQL scripts (as the deliverable requires). Hibernate only checks the entities match, and never changes tables.
- **Why separate create / alter / insert scripts?** Tables can be created in any order and constraints added after. Constraints can be changed without recreating tables, and data loads last.
- **How does a student only see their own bills?** `/api/student/bills` takes no ID. The email comes from the verified JWT (`authentication.getName()`), so a student cannot request another student's bills.
- **What prevents a 500 error?** Expected failures throw `ApiException` with a proper status. Bad input is caught by `GlobalExceptionHandler` (400), and security errors return JSON 401/403. Only truly unexpected errors become a 500, with a generic message.
- **What is `@EntityGraph` in `StudentBillRepository`?** It loads each assignment together with its bill in one query, avoiding the N+1 query problem. Payments are fetched in one more query and grouped by bill in `BillService`.
- **Why is there a `student_bills` table?** It follows the reference schema: a bill (e.g. "Hostel Fee – Semester 1") is defined once in `bills` and assigned to many students, so student ↔ bill is many-to-many. The `UNIQUE (student_id, bill_id)` key stops the same bill being assigned twice.
- **Why does `student_payment` have both `student_id` and `bill_id`?** A shared bill is paid separately by each student, so a payment must say who paid and for which bill. Totals are per student–bill pair.
