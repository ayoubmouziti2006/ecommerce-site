# HTTP Status Codes Reference Guide

This document provides a comprehensive reference of all HTTP status codes used in the PFE E-Commerce Chatbot application and their corresponding frontend error pages.

## HTTP Status Codes Overview

### 2xx Success Codes

| Code | Status | Controller | Endpoint | Description |
|------|--------|------------|----------|-------------|
| 200 | OK | All | All GET/PUT requests | Standard successful request |
| 201 | Created | Product, Auth | POST requests | Resource successfully created |

### 4xx Client Error Codes

| Code | Status | Controller | Endpoint | Frontend Page | Description |
|------|--------|------------|----------|---------------|-------------|
| 401 | Unauthorized | Auth, Cart, Order | Protected routes | `/` (redirect) | Missing or invalid authentication token |
| 403 | Forbidden | Admin, Order | `/api/admin/*` | `/403` | User lacks required permissions (non-admin accessing admin routes) |
| 404 | Not Found | Product | `/api/products/{id}` | `/404` | Requested resource does not exist |
| 422 | Unprocessable Entity | Product, Cart, Order | POST/PUT requests | Console log | Validation error - invalid input data |

### 5xx Server Error Codes

| Code | Status | Controller | Endpoint | Frontend Page | Description |
|------|--------|------------|----------|---------------|-------------|
| 500 | Internal Server Error | Any | Any | `/500` | Unexpected server error during request processing |

---

## Detailed Endpoint Status Code Mapping

### Authentication Endpoints (`ApiAuthController`)

```
POST /api/register
├── 201 Created ............ Account created successfully
├── 422 Unprocessable ..... Validation errors (name, email, password)
└── 500 Server Error ....... Database or unexpected error

POST /api/login
├── 200 OK ................ Login successful
├── 401 Unauthorized ...... Email or password incorrect
├── 422 Unprocessable ..... Validation errors
└── 500 Server Error ....... Database or unexpected error

POST /api/logout (Protected)
├── 200 OK ................ Logout successful
├── 401 Unauthorized ...... Invalid token
└── 500 Server Error ....... Database or unexpected error
```

### Product Endpoints (`ProductController`)

```
GET /api/products
├── 200 OK ................ Products retrieved
└── 500 Server Error ....... Database error

GET /api/products/{id}
├── 200 OK ................ Product found
├── 404 Not Found ......... Product does not exist → Frontend: /404
└── 500 Server Error ....... Database error → Frontend: /500

POST /api/admin/products (Protected, Admin only)
├── 201 Created ............ Product created successfully
├── 401 Unauthorized ...... Missing authentication
├── 403 Forbidden ......... User is not admin → Frontend: /403
├── 422 Unprocessable ..... Validation errors
└── 500 Server Error ....... File upload or database error

PUT /api/admin/products/{id} (Protected, Admin only)
├── 200 OK ................ Product updated
├── 401 Unauthorized ...... Missing authentication
├── 403 Forbidden ......... User is not admin → Frontend: /403
├── 404 Not Found ......... Product does not exist
├── 422 Unprocessable ..... Validation errors
└── 500 Server Error ....... File upload or database error

DELETE /api/admin/products/{id} (Protected, Admin only)
├── 200 OK ................ Product deleted
├── 401 Unauthorized ...... Missing authentication
├── 403 Forbidden ......... User is not admin → Frontend: /403
├── 404 Not Found ......... Product does not exist
└── 500 Server Error ....... Database error
```

### Cart Endpoints (`CartController`)

```
GET /api/cart (Protected)
├── 200 OK ................ Cart retrieved
├── 401 Unauthorized ...... Missing authentication
└── 500 Server Error ....... Database error

POST /api/cart/add (Protected)
├── 200 OK ................ Item added to cart
├── 401 Unauthorized ...... Missing authentication
├── 404 Not Found ......... Product does not exist
├── 422 Unprocessable ..... Validation errors
└── 500 Server Error ....... Database error

PUT /api/cart/update (Protected)
├── 200 OK ................ Quantity updated
├── 401 Unauthorized ...... Missing authentication
├── 404 Not Found ......... Item not in cart
├── 422 Unprocessable ..... Validation errors
└── 500 Server Error ....... Database error

DELETE /api/cart/remove/{productId} (Protected)
├── 200 OK ................ Item removed from cart
├── 401 Unauthorized ...... Missing authentication
└── 500 Server Error ....... Database error
```

### Order Endpoints (`OrderController`)

```
POST /api/checkout (Protected)
├── 201 Created ............ Order created successfully
├── 401 Unauthorized ...... Missing authentication
├── 404 Not Found ......... Product in cart not found
├── 422 Unprocessable ..... Validation errors (missing address/phone)
└── 500 Server Error ....... Database error

GET /api/orders (Protected)
├── 200 OK ................ Orders retrieved
├── 401 Unauthorized ...... Missing authentication
└── 500 Server Error ....... Database error

GET /api/orders/{id} (Protected)
├── 200 OK ................ Order found
├── 401 Unauthorized ...... Missing authentication
├── 403 Forbidden ......... User doesn't own this order
├── 404 Not Found ......... Order does not exist
└── 500 Server Error ....... Database error

POST /api/orders/{id}/cancel (Protected)
├── 200 OK ................ Order cancelled successfully
├── 401 Unauthorized ...... Missing authentication
├── 403 Forbidden ......... User doesn't own this order or order not pending
├── 404 Not Found ......... Order does not exist
└── 500 Server Error ....... Database error
```

### Category Endpoints (`CategoryController`)

```
GET /api/categories
├── 200 OK ................ Categories retrieved
└── 500 Server Error ....... Database error

GET /api/categories/{id}
├── 200 OK ................ Category found
├── 404 Not Found ......... Category does not exist
└── 500 Server Error ....... Database error

POST /api/admin/categories (Protected, Admin only)
├── 201 Created ............ Category created
├── 401 Unauthorized ...... Missing authentication
├── 403 Forbidden ......... User is not admin
├── 422 Unprocessable ..... Validation errors
└── 500 Server Error ....... Database error

PUT /api/admin/categories/{id} (Protected, Admin only)
├── 200 OK ................ Category updated
├── 401 Unauthorized ...... Missing authentication
├── 403 Forbidden ......... User is not admin
├── 404 Not Found ......... Category does not exist
├── 422 Unprocessable ..... Validation errors
└── 500 Server Error ....... Database error

DELETE /api/admin/categories/{id} (Protected, Admin only)
├── 200 OK ................ Category deleted
├── 401 Unauthorized ...... Missing authentication
├── 403 Forbidden ......... User is not admin
├── 404 Not Found ......... Category does not exist
└── 500 Server Error ....... Database error
```

---

## Frontend Error Page Routing

The frontend has the following error pages that are displayed based on HTTP status codes:

### Available Error Pages

1. **`/404` - Not Found Page**
   - Triggered when: Product doesn't exist, page doesn't exist
   - HTTP Code: 404
   - Shows: "Page Not Found" with suggestion to browse products
   - Action Buttons: Return to Home, View Products

2. **`/403` - Forbidden Page**
   - Triggered when: Non-admin tries to access admin routes, user lacks permissions
   - HTTP Code: 403
   - Shows: "Access Forbidden" with permission info
   - Action Buttons: Return to Home, Shop/Login (depending on auth state)

3. **`/500` - Server Error Page**
   - Triggered when: Server error occurs
   - HTTP Code: 500
   - Shows: "Internal Server Error" with retry suggestion
   - Action Buttons: Return to Home, Contact Support

4. **`*` (Catch-all) - Not Found**
   - Any undefined route redirects to `/404`
   - Prevents blank screens for invalid routes

---

## How to Handle HTTP Status Codes in Frontend

### Example: ProductDetails Component
```javascript
if (!response.ok) {
  if (response.status === 404) {
    navigate('/404');  // Product not found
    return;
  } else if (response.status === 403) {
    navigate('/403');  // Access forbidden
    return;
  }
  // ... handle other errors
}
```

### Example: Admin Component
```javascript
const userData = JSON.parse(storedUser);
if (userData.role !== 'admin') {
  navigate('/403');  // User is not admin
}
```

---

## Error Response Format

### Success Response (200, 201)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* resource data */ }
}
```

### Error Response (4xx, 5xx)
```json
{
  "success": false,
  "message": "Error description",
  "errors": { /* validation errors if 422 */ }
}
```

---

## Testing HTTP Status Codes

To test different status codes:

1. **404 Test**: Try accessing `/product/99999` (non-existent product)
2. **403 Test**: Log in as client, try accessing `/admin`
3. **422 Test**: Submit checkout form without address/phone
4. **500 Test**: Simulate server error (check backend logs)

---

## Related Files

- Frontend Error Pages:
  - `src/Pages/NotFound.jsx` (404)
  - `src/Pages/Forbidden.jsx` (403)
  - `src/Pages/ServerError.jsx` (500)
  - `src/Pages/ErrorPages.css` (styling)

- Frontend Components with Error Handling:
  - `src/Pages/ProductDetails.jsx` (404/403 handling)
  - `src/Pages/Admin.jsx` (403 handling)
  - `src/Pages/Cart.jsx` (auth check)

- Backend Error Handling:
  - `app/Http/Middleware/IsAdmin.php` (403 responses)
  - `app/Http/Controllers/Api/ProductController.php` (404 responses)
  - All API Controllers (validation 422 responses)

---

## Best Practices

1. ✅ Always check `response.ok` or `response.status` before processing
2. ✅ Navigate to appropriate error pages for 404/403 errors
3. ✅ Log errors to console for debugging
4. ✅ Display user-friendly messages in UI
5. ✅ Provide action buttons to recover from errors
6. ✅ Keep error pages consistent in styling and messaging
7. ✅ Test error scenarios during development

---

## Support

For questions about HTTP status codes or error handling:
- Check the backend controller files listed above
- Review the frontend error page components
- Consult the Laravel HTTP Response documentation
