import React, { useState } from 'react';
import { AdminStats } from './AdminStats';

export const AdminLogin = ({ onLogin }) => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (credentials.username === 'medosmagdy' && credentials.password === '123456') {
            onLogin(true);
        } else {
            alert('بيانات الدخول غير صحيحة');
        }
    };

    return (
        <div className="card shadow-sm border-warning mb-4">
            <div className="card-header bg-warning text-dark fw-bold">🔐 تسجيل دخول الإدارة</div>
            <form className="card-body d-flex gap-2" onSubmit={handleSubmit}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="اسم المستخدم"
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                    required
                />
                <input
                    type="password"
                    className="form-control"
                    placeholder="كلمة المرور"
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    required
                />
                <button type="submit" className="btn btn-warning px-4">دخول</button>
            </form>


        </div>

    );
};