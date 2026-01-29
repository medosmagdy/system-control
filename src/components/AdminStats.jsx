import React from 'react';

export const AdminStats = ({ records, sections, branches, doctors }) => {
    // 1. حساب الإحصائيات الأساسية
    const totalRecords = records.length; // مجموع التقارير
    const totalNotesCount = records.reduce((acc, rec) => acc + rec.notes.length, 0); // مجموع الملاحظات
    const totalSections = sections.length;
    const totalBranches = branches.length;

    // 2. إحصائيات الدكاترة (عدد التقارير لكل دكتور)
    const statsByDoctor = doctors.map(doc => ({
        name: doc,
        count: records.filter(r => r.doctorName === doc).length
    }));

    // 3. إحصائيات الأقسام (عدد الملاحظات داخل كل قسم)
    const statsBySection = sections.map(sec => {
        const sectionRecords = records.filter(r => r.sectionId === sec.id);
        const notesCount = sectionRecords.reduce((acc, rec) => acc + rec.notes.length, 0);
        return { name: sec.name, count: notesCount };
    });

    // 4. إحصائيات الفروع (عدد الملاحظات داخل كل فرع)
    const statsByBranch = branches.map(branch => {
        const branchRecords = records.filter(r => r.branchName === branch);
        const notesCount = branchRecords.reduce((acc, rec) => acc + rec.notes.length, 0);
        return { name: branch, count: notesCount };
    });

    return (
        <div className="admin-dashboard mb-5" dir="rtl">
            {/* كروت المجاميع السريعة */}
            <div className="row g-3 mb-4 text-white text-center">
                <div className="col-md-3">
                    <div className="card bg-primary shadow-sm border-0 p-3 h-100">
                        <small>إجمالي الملاحظات</small>
                        <h3 className="fw-bold m-0">{totalNotesCount}</h3>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-success shadow-sm border-0 p-3 h-100">
                        <small>عدد الفروع</small>
                        <h3 className="fw-bold m-0">{totalBranches}</h3>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-info shadow-sm border-0 p-3 h-100">
                        <small>عدد الأقسام</small>
                        <h3 className="fw-bold m-0">{totalSections}</h3>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-secondary shadow-sm border-0 p-3 h-100">
                        <small>إجمالي التقارير</small>
                        <h3 className="fw-bold m-0">{totalRecords}</h3>
                    </div>
                </div>
            </div>

            <div className="row g-3">
                {/* جدول الأقسام */}
                <div className="col-md-6">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-dark text-white fw-bold">📊 ملاحظات الأقسام</div>
                        <div className="card-body p-0">
                            <table className="table table-hover m-0 text-center">
                                <thead className="table-light">
                                    <tr><th>القسم</th><th>عدد الملاحظات</th></tr>
                                </thead>
                                <tbody>
                                    {statsBySection.map(s => (
                                        <tr key={s.name}>
                                            <td>{s.name}</td>
                                            <td><span className="badge rounded-pill bg-primary px-3">{s.count}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* جدول الفروع */}
                <div className="col-md-6">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-dark text-white fw-bold">🏪 ملاحظات الفروع</div>
                        <div className="card-body p-0">
                            <table className="table table-hover m-0 text-center">
                                <thead className="table-light">
                                    <tr><th>الفرع</th><th>عدد الملاحظات</th></tr>
                                </thead>
                                <tbody>
                                    {statsByBranch.map(b => (
                                        <tr key={b.name}>
                                            <td>{b.name}</td>
                                            <td><span className="badge rounded-pill bg-success px-3">{b.count}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* جدول الدكاترة (اللي إنت طلبته) */}
            <div className="card shadow-sm border-0 mt-4">
                <div className="card-header bg-primary text-white fw-bold text-center">👨‍⚕️ إحصائيات الدكاترة (عدد التقارير)</div>
                <div className="card-body p-0 text-center">
                    <table className="table table-hover m-0">
                        <thead className="table-light">
                            <tr><th>اسم الدكتور</th><th>إجمالي التقارير المسجلة</th></tr>
                        </thead>
                        <tbody>
                            {statsByDoctor.map(d => (
                                <tr key={d.name}>
                                    <td>{d.name}</td>
                                    <td><span className="badge bg-primary px-3">{d.count}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};