import React, { useState } from 'react';

export const UserLogin = ({ onLogin }) => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });

    const users = [
        { username: "menna", password: "1" },
        { username: "mostafaesmail", password: "1" },
        { username: "mohamedmagdy", password: "1" },
        { username: "medosmagdy", password: "123456" }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();

        // استخدام find للبحث عن مستخدم يطابق الاسم والباسورد
        const userExists = users.find(u =>
            u.username === credentials.username && u.password === credentials.password
        );

        if (userExists) {
            onLogin(true);
        } else {
            alert('بيانات الدخول غير صحيحة');
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <div className="card shadow-lg border-0 p-4 text-center" style={{ maxWidth: '400px', width: '100%' }}>
                <div className="mb-4">
                    <span style={{ fontSize: '50px' }}>🔐</span>
                    <h3 className="fw-bold mt-2 text-primary">تسجيل دخول المستخدم</h3>
                </div>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        className="form-control form-control-lg text-center mb-3 shadow-sm"
                        placeholder="الأسم"
                        value={credentials.username}
                        // تحديث اليوزر نيم مع الحفاظ على الباسورد
                        onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                        required
                    />
                    <input
                        type="password"
                        className="form-control form-control-lg text-center mb-3 shadow-sm"
                        placeholder="كلمة المرور"
                        value={credentials.password}
                        // تحديث الباسورد مع الحفاظ على اليوزر نيم
                        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                        required
                    />

                    <button type="submit" className="btn btn-primary btn-lg w-100 shadow">دخول النظام</button>
                </form>
            </div>
        </div>
    );
};