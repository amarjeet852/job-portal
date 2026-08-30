# 💼 Job Portal Application

A full-stack Job Portal built with the **MERN Stack** — supporting two user roles: **Job Seeker** and **Recruiter**. Features JWT authentication, resume upload via Cloudinary, real-time application tracking, and a responsive React.js frontend.

🌐 **Live Demo:** [job-portal-bay-nine.vercel.app](https://job-portal-bay-nine.vercel.app/)  
🐙 **GitHub:** [github.com/amarjeet852/job-portal](https://github.com/amarjeet852/job-portal)

---

## 🚀 Tech Stack

| Area | Technologies |
|---|---|
| **Backend** | Node.js, Express.js, REST APIs, JWT, bcryptjs |
| **Frontend** | React.js, Redux Toolkit, React Router DOM, Tailwind CSS |
| **Database** | MongoDB (Mongoose) |
| **File Upload** | Multer + Cloudinary |
| **Deployment** | Vercel (Frontend) · Railway (Backend) · MongoDB Atlas |

---

## ✨ Features

**Job Seeker**
- Register/Login with JWT authentication
- Browse, search & filter job listings
- Apply for jobs & track application status
- Upload resume (PDF) via Cloudinary
- Update profile with bio, skills & photo

**Recruiter**
- Post & manage job listings
- Register & manage company profile
- View applicants per job
- Accept / Reject / Pending status update

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/user/register` | Register user |
| POST | `/api/v1/user/login` | Login user |
| POST | `/api/v1/user/profile/update` | Update profile |
| POST | `/api/v1/job/post` | Post a job |
| GET | `/api/v1/job/get` | Get all jobs |
| GET | `/api/v1/job/get/:id` | Get job by ID |
| GET | `/api/v1/job/getadminjobs` | Recruiter's jobs |
| POST | `/api/v1/company/register` | Register company |
| PUT | `/api/v1/company/update/:id` | Update company |
| GET | `/api/v1/application/apply/:id` | Apply for job |
| GET | `/api/v1/application/get` | Get applied jobs |
| POST | `/api/v1/application/status/:id/update` | Update status |

---

## ⚙️ Setup & Run Locally

**1. Clone the repo**
```bash
git clone https://github.com/amarjeet852/job-portal.git
cd job-portal
```

**2. Backend**
```bash
cd backend
npm install
```

Create `.env` in `/backend`:
```env
PORT=3000
MONGO_URI=your_mongodb_uri
SECRET_KEY=your_jwt_secret
CLOUD_NAME=your_cloudinary_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```
```bash
npm run dev
```

**3. Frontend**
```bash
cd ../frontend
npm install
npm run dev
```

---

## 👨‍💻 Author

**Amarjeet Kushwaha**  
🌐 [Portfolio](https://amarjeet852.github.io) · 💼 [LinkedIn](https://www.linkedin.com/in/amarjeet852/) · 🐙 [GitHub](https://github.com/amarjeet852)

---

📄 Open source · MIT License
