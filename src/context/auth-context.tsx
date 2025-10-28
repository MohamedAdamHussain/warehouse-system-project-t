// AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // تسجيل الدخول
  const login = async (email, password) => {
    try {
      // هنا نتواصل مع API للتحقق من البيانات
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const user = await response.json();
        setCurrentUser(user);
        localStorage.setItem('token', user.token);
        return { success: true };
      } else {
        return { success: false, error: 'بيانات الدخول غير صحيحة' };
      }
    } catch (error) {
      return { success: false, error: 'حدث خطأ أثناء التسجيل' };
    }
  };

  // تسجيل الخروج
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('token');
  };

  // التسجيل كـ مستخدم جديد
  const signup = async (email, password, name) => {
    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name }),
      });

      if (response.ok) {
        const user = await response.json();
        setCurrentUser(user);
        localStorage.setItem('token', user.token);
        return { success: true };
      } else {
        return { success: false, error: 'فشل في إنشاء الحساب' };
      }
    } catch (error) {
      return { success: false, error: 'حدث خطأ أثناء التسجيل' };
    }
  };

  useEffect(() => {
    // التحقق من وجود token في localStorage عند تحميل التطبيق
    const token = localStorage.getItem('token');
    if (token) {
      // جلب بيانات المستخدم باستخدام الـ token
      fetchUserData(token);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUserData = async (token) => {
    try {
      const response = await fetch('/api/user', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const user = await response.json();
        setCurrentUser(user);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    currentUser,
    login,
    logout,
    signup
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};