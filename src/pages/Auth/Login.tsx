// // Login.js
// import React, { useState } from "react";
// import { useAuth } from "../AuthContext";
// import { useNavigate, Link } from "react-router-dom";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setError("");
//       setLoading(true);
//       const result = await login(email, password);

//       if (result.success) {
//         navigate("/dashboard");
//       } else {
//         setError(result.error);
//       }
//     } catch {
//       setError("فشل في تسجيل الدخول");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="">
//       <div className="login-form">
//         <h2>تسجيل الدخول</h2>
//         {error && <div className="text-red-500">{error}</div>}
//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label>البريد الإلكتروني</label>
//             <input
//               className="input"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label>كلمة المرور</label>
//             <input
//               className="input"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>
//           <button type="submit" disabled={loading} className="login-button">
//             {loading ? "جاري التسجيل..." : "تسجيل الدخول"}
//           </button>
//         </form>
//         <div className="signup-link">
//           ليس لديك حساب؟ <Link to="/signup">إنشاء حساب جديد</Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
