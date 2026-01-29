export const RecordsSheet = ({ records, activeTab, isAdmin, onDelete, onEdit, sections, filterDate }) => {

    // 1. الفلترة (حسب القسم والتاريخ)
    let filteredRecords = records.filter(r => {
        const matchesTab = activeTab === 'all' || r.sectionId === activeTab;
        const matchesDate = filterDate ? r.date === filterDate : true;
        return matchesTab && matchesDate;
    });

    // 2. الترتيب من الأحدث للأقدم (بناءً على التاريخ)
    // بنعمل slice() عشان م نلعبش في المصفوفة الأصلية ونبوظ الـ State
    const sortedRecords = filteredRecords.slice().sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });

    return (
        <div className="mt-4 bg-white p-3 rounded shadow-sm border" dir="rtl">
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
                <h4 className="fw-bold text-primary m-0">
                    {activeTab === 'all' ? "🌐 أرشيف الملاحظات العام" : `📄 ملاحظات ${sections.find(s => s.id === activeTab)?.name}`}
                </h4>
                <span className={`badge ${filterDate ? 'bg-warning text-dark' : 'bg-danger'} fs-6 shadow-sm`}>
                    {filterDate ? `بتاريخ: ${filterDate}` : "كل الأيام"}
                </span>
            </div>

            <div className="table-responsive">
                <table className="table table-hover table-bordered text-center align-middle shadow-sm">
                    <thead className="table-info">
                        <tr>
                            {activeTab === 'all' && <th>القسم</th>}
                            <th>الدكتور</th>
                            <th>الفرع</th>
                            <th>التاريخ</th>
                            <th style={{ width: '40%' }}>الملاحظة</th>
                            {isAdmin && <th>الإجراءات</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {sortedRecords.length > 0 ? sortedRecords.map((rec, idx) => {
                            const sectionData = sections.find(s => s.id === rec.sectionId);
                            // هنا بنجيب الـ index الحقيقي من المصفوفة الأصلية "records" 
                            // عشان لما ندوس حذف أو تعديل يروح للسطر الصح مش للترتيب الجديد
                            const originalIndex = records.indexOf(rec);

                            return (
                                <tr key={idx} className="animate__animated animate__fadeIn">
                                    {activeTab === 'all' && (
                                        <td>
                                            <span className="badge w-50 h-50 bg-secondary py-2 px-3">
                                                {sectionData?.icon} {sectionData?.name}
                                            </span>
                                        </td>
                                    )}
                                    <td className="fw-bold text-dark">{rec.doctorName}</td>
                                    <td>{rec.branchName}</td>
                                    <td>
                                        <span className="badge bg-light text-primary border fw-bold">
                                            {rec.date}
                                        </span>
                                    </td>
                                    <td className="text-start bg-light p-3" style={{ lineHeight: '1.6' }}>{rec.text}</td>
                                    {isAdmin && (
                                        <td>
                                            <div className="btn-group shadow-sm">
                                                <button className="btn btn-outline-warning btn-sm" onClick={() => onEdit(originalIndex)}>تعديل</button>
                                                <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(originalIndex)}>حذف</button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            );
                        }) : (
                            <tr>
                                <td colSpan="7" className="text-muted p-5 text-center">
                                    لا توجد سجلات مطابقة حالياً..
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};