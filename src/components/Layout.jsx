import React from "react";

export const Layout = ({ sections, activeTab, setActiveTab, isAdmin, onLogout, onLoginClick, showLogin }) => (
    <div className="d-flex justify-content-between align-items-center mb-4 shadow-sm p-3 bg-white rounded border-bottom border-primary border-4">
        <div className="d-flex align-items-center gap-3">
            <h2 className="text-primary fw-bold m-0">نظام المتابعة</h2>
            <div className="badge bg-primary fs-6">{sections.find(s => s.id === activeTab)?.name || 'كل الأقسام'}</div>
        </div>
        {!isAdmin ? (
            <button className="btn btn-dark" onClick={onLoginClick}>{showLogin ? 'إلغاء' : '🔐 دخول الأدمن'}</button>
        ) : (
            <button className="btn btn-danger btn-sm" onClick={onLogout}>تسجيل خروج (ميدو)</button>
        )}
    </div>
);