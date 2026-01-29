import React from 'react';

export const AdminStats = ({ records, sections, branches, doctors }) => {
    // 1. الإحصائيات العامة (كل سجل الآن يمثل ملحوظة واحدة)
    const totalNotesCount = records.length;
    const totalBranches = branches.length;
    const totalSections = sections.length;
    const totalReports = new Set(records.map(r => r.reportId)).size; // عدد التقارير الأصلية

    // 2. إحصائيات الدكاترة (عدد التقارير لكل دكتور)
    const statsByDoctor = doctors.map(doc => ({
        name: doc,
        count: records.filter(r => r.doctorName === doc).length
    }));

    // 3. إحصائيات الأقسام (عدد الملاحظات لكل قسم)
    const statsBySection = sections.map(sec => ({
        name: sec.name,
        count: records.filter(r => r.sectionId === sec.id).length
    }));

    // 4. إحصائيات الفروع (عدد الملاحظات لكل فرع)
    const statsByBranch = branches.map(branch => ({
        name: branch,
        count: records.filter(r => r.branchName === branch).length
    }));

    return (
        <div className="admin-dashboard mb-5" dir="rtl">
            <div className="row g-3 mb-4 text-white text-center">
                <div className="col-md-3">
                    <div className="card bg-primary shadow border-0 p-3 h-100">
                        <small>إجمالي الملاحظات</small>
                        <h3 className="fw-bold m-0">{totalNotesCount}</h3>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-success shadow border-0 p-3 h-100">
                        <small>عدد الفروع</small>
                        <h3 className="fw-bold m-0">{totalBranches}</h3>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-info shadow border-0 p-3 h-100">
                        <small>عدد الأقسام</small>
                        <h3 className="fw-bold m-0">{totalSections}</h3>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card bg-secondary shadow border-0 p-3 h-100">
                        <small>إجمالي السجلات</small>
                        <h3 className="fw-bold m-0">{totalReports}</h3>
                    </div>
                </div>
            </div>

            <div className="row g-3">
                <div className="col-md-6">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-dark text-white fw-bold">📊 ملاحظات الأقسام</div>
                        <div className="card-body p-0">
                            <table className="table table-hover m-0 text-center">
                                <thead className="table-light"><tr><th>القسم</th><th>العدد</th></tr></thead>
                                <tbody>
                                    {statsBySection.map(s => (
                                        <tr key={s.name}><td>{s.name}</td><td><span className="badge rounded-pill bg-primary px-3">{s.count}</span></td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-dark text-white fw-bold">🏪 ملاحظات الفروع</div>
                        <div className="card-body p-0">
                            <table className="table table-hover m-0 text-center">
                                <thead className="table-light"><tr><th>الفرع</th><th>العدد</th></tr></thead>
                                <tbody>
                                    {statsByBranch.map(b => (
                                        <tr key={b.name}><td>{b.name}</td><td><span className="badge rounded-pill bg-success px-3">{b.count}</span></td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card shadow-sm border-0 mt-4 text-center">
                <div className="card-header bg-primary text-white fw-bold">👨‍⚕️ إحصائيات الدكاترة</div>
                <div className="card-body p-0">
                    <table className="table table-hover m-0">
                        <thead className="table-light"><tr><th>الدكتور</th><th>إجمالي الملاحظات</th></tr></thead>
                        <tbody>
                            {statsByDoctor.map(d => (
                                <tr key={d.name}><td>{d.name}</td><td><span className="badge bg-primary px-3">{d.count}</span></td></tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};