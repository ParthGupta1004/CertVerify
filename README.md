# CredCheck - Secure Certificate Verification Platform

CredCheck is a production-ready, full-stack application designed to streamline the document and certificate verification process. Built with the MERN stack (MongoDB, Express, React, Node.js), it provides a secure environment for students to upload credentials, verifiers to approve them, and external parties to verify authenticity via unique, unguessable public links and QR codes.

## 🚀 Key Features

### 👨‍🎓 For Students
*   **Secure Upload**: Upload certificates and documents directly to secure Cloudinary storage.
*   **Verifier Designation**: Assign a specific verifier by email during the upload process.
*   **Verification Dashboard**: View the real-time status (Pending, Approved, Rejected) of all uploaded documents.
*   **Public Sharing**: Access a unique **"View Approved Credential"** button and download a **QR Code** for any approved document.

### 🔍 For Verifiers
*   **Assigned Dashboard**: A dedicated view showing only the certificates assigned to them for review.
*   **One-Click Approval**: Easily approve or reject documents with a single click.
*   **Automatic Generation**: Upon approval, the system automatically generates a unique UUID-based public link and a matching QR code.

### 🛡️ For Administrators
*   **User Management**: Oversee all users (Students, Verifiers, Admins) and manage their account statuses.
*   **Global Overview**: Monitor all certificates across the platform and remove invalid or fraudulent entries.

### 🔒 Public Verification
*   **Secure Public Links**: Each approved certificate gets a unique, non-guessable URL (e.g., `/verify/{UUID}`).
*   **QR Code Integration**: Scan the generated QR code with any mobile device to land directly on the official verification page.
*   **Professional Interface**: A read-only, premium verification page displaying the owner, issuer, date, and official status.

---

## 🛠️ Tech Stack

**Frontend:**
*   React.js 18+
*   Tailwind CSS (Modern, Responsive Styling)
*   React Router (SPA Navigation)
*   Axios (API Communication)
*   Vite (Fast Build Tooling)

**Backend:**
*   Node.js & Express.js
*   MongoDB & Mongoose (Database & ORM)
*   Passport.js (Local & Google OAuth Authentication)
*   JWT (Secure JSON Web Tokens)
*   Cloudinary (Encrypted Media Storage & Signed URLs)
*   QRCode (Dynamic QR Code Generation)
*   Nodemailer (Automated Email Notifications)

---

## ⚙️ Installation & Setup

### Prerequisites
*   Node.js installed on your machine.
*   MongoDB (Local or Atlas) connection string.
*   Cloudinary account for media storage.

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/credcheck.git
cd credcheck
```

### 2. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` directory with the following variables:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   FRONTEND_URL=http://localhost:5173
   
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   ```
4. Start the backend:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```

---

## 📂 Project Structure

```text
CredCheck/
├── backend/
│   ├── config/         # Database & Cloudinary config
│   ├── middleware/     # Auth & Role-based access
│   ├── models/         # Mongoose Schemas (User, Certificate)
│   ├── routes/         # API Endpoints (Auth, Certs, Verifier, Admin)
│   └── utils/          # Email service & helpers
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI elements
│   │   ├── context/    # Global Auth state
│   │   ├── pages/      # Dashboard & Verification views
│   │   └── api/        # Axios interceptors
└── README.md
```

---

## 🔐 Security Information
*   **Signed URLs**: Document previews are served through Cloudinary Signed URLs that expire, ensuring documents are not public without valid authentication or a specific verification ID.
*   **UUID Mapping**: The system uses a secondary `publicId` (UUID) for public links to prevent enumeration of internal database IDs.
*   **Robust Clipboard API**: The "Copy Link" feature includes a fallback mechanism to ensure it works across different browser security contexts (HTTP/HTTPS).

---

## 📄 License
This project is for educational and internship purposes. 

**Developed by Parth for CredCheck Platform.**
