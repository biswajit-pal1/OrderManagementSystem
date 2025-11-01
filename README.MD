# 🛒 Order Management System (OMS)

The **Order Management System** is a full-stack web application built with **Spring Boot**, **MongoDB**, and **React.js** to manage products, users, and orders efficiently.
It provides role-based access for **buyers** and **sellers**, automated order updates, and a clean, modern user interface.

---

## 🚀 Features

### 🔐 Authentication & Authorization

* Secure **JWT-based** authentication system.
* Role-based access control (**Buyer** / **Seller**).
* Passwords are **hashed** before storage for maximum security.

### 📦 Product Management

* Sellers can **create, edit, delete, and view** their products.
* Each product includes:

  * Name
  * Description
  * Price
  * Stock
  * Image
* Product images are uploaded and stored securely using **Cloudinary**.

### 🧾 Order Management

* Buyers can **place orders** for multiple products.
* Each order contains:

  * Buyer details and shipping address
  * Ordered items, total amount, and timestamps
* Automated order status updates:

  * **Confirmed → Shipped** after 3 minutes
  * **Shipped → Delivered** after 9 minutes
* MongoDB stores timestamps:

  * `createdAt`
  * `shippedAt`
  * `deliveredAt`

### 🕓 Scheduled Background Service

* Uses Spring’s `@Scheduled` tasks for automated order status updates.
* A background process checks for orders ready to transition to the next status.

### 🖼️ Image Uploads

* Integrated **Cloudinary API** for product image uploads.
* Each product stores:

  * `imageUrl`
  * `imagePublicId`

### 💾 Database

* Built using **MongoDB** for scalability and flexible data modeling.
* Entities:

  * `User`
  * `Product`
  * `Order`
  * Embedded `Address` class

### 🌐 Frontend (React + Tailwind)

* Responsive, modern UI built with **React.js** and **Tailwind CSS**.
* Includes:

  * Authentication pages (Login/Register)
  * Product listing and detail pages
  * Order creation and tracking
  * Dashboard views for sellers and buyers

---

## ⚙️ Setup & Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/order-management-system.git
cd order-management-system
```

### 2️⃣ Backend Setup (Spring Boot)

1. Open the project in your IDE (e.g., IntelliJ, VS Code, or Eclipse).
2. Navigate to `src/main/resources/application.properties`.
3. Add your configuration values:

```properties
spring.data.mongodb.uri=your_mongodb_connection_uri
jwt.secret=your_jwt_secret_key
jwt.expiration=your_jwt_expiration_time_in_ms
```

4. In the `config` folder, open or create the `CloudinaryConfig.java` file and add your Cloudinary credentials:

```java
@Bean
public Cloudinary cloudinary() {
    return new Cloudinary(ObjectUtils.asMap(
            "cloud_name", "add your cloudinary cloud name",
            "api_key", "add your cloud api key",
            "api_secret", "add your cloud api secret"
    ));
}
```

5. Run the backend using:

```bash
mvn spring-boot:run
```

---

### 3️⃣ Frontend Setup (React + Tailwind)

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the React development server:

```bash
npm run dev
```

4. The app will be available at:

```
http://localhost:5173
```

---

## 🧠 Tech Stack

**Backend:**

* Spring Boot
* Spring Security (JWT)
* MongoDB
* Cloudinary
* Lombok

**Frontend:**

* React.js
* Tailwind CSS
* Axios
* React Router DOM
* Toastify (for alerts)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to fork the repository and submit pull requests.

---

