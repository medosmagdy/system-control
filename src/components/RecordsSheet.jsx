export const RecordsSheet = ({ records, activeTab, isAdmin, onDelete, onEdit, sections }) => (
    <div className="mt-4 bg-white p-3 rounded shadow-sm border">
        <h4 className="mb-3">📄 السجلات المسجلة</h4>
        <div className="table-responsive">
            <table className="table table-hover table-bordered text-center align-middle">
                <thead className="table-light">
                    <tr>
                        <th>القسم</th>
                        <th>البيانات</th>
                        <th>الملاحظات</th>
                        {isAdmin && <th>التحكم</th>}
                    </tr>
                </thead>
                <tbody>
                    {records.filter(r => activeTab === 'all' || r.sectionId === activeTab).map((rec, idx) => (
                        <tr key={idx}>
                            <td><span className="badge bg-secondary">{sections.find(s => s.id === rec.sectionId)?.name}</span></td>
                            <td>{rec.doctorName} - {rec.branchName} <br /> <small>{rec.date}</small></td>
                            <td className="text-end">{rec.notes.map((n, i) => <div key={i} className="small border-bottom">- {n.text}</div>)}</td>
                            {isAdmin && (
                                <td>
                                    <button className="btn btn-warning btn-sm me-1" onClick={() => onEdit(idx)}>تعديل</button>
                                    <button className="btn btn-danger btn-sm" onClick={() => onDelete(idx)}>حذف</button>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);