import React, { useState } from 'react';

export const SectionForm = ({ section, onSave, branches, doctors }) => {
    const [formData, setFormData] = useState({
        doctorName: '', branchName: '', date: '',
        notes: [{ text: '' }]
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        setFormData({ doctorName: '', branchName: '', date: '', notes: [{ text: '' }] });
        alert('تم الحفظ بنجاح!');
    };

    const addNote = () => {
        setFormData({ ...formData, notes: [...formData.notes, { text: '' }] });
    };

    return (
        <div className="card shadow-sm border-0 mb-4 bg-light p-3" dir="rtl">
            <h5 className="text-primary mb-3">{section.icon} تسجيل قسم: {section.name}</h5>
            <form onSubmit={handleSubmit}>
                <div className="row g-2 mb-3">
                    <div className="col-md-4">
                        <select
                            className="form-select shadow-sm"
                            value={formData.doctorName}
                            onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                            required
                        >
                            <option value="">👨‍⚕️ اختر اسم الدكتور...</option>
                            {doctors && doctors.map(doc => (
                                <option key={doc} value={doc}>{doc}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-4">
                        <select
                            className="form-select shadow-sm"
                            value={formData.branchName}
                            onChange={(e) => setFormData({ ...formData, branchName: e.target.value })}
                            required
                        >
                            <option value="">🏪 اختر الفرع...</option>
                            {branches && branches.map(branch => (
                                <option key={branch} value={branch}>{branch}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-4">
                        <input type="date" className="form-control shadow-sm" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
                    </div>
                </div>
                {formData.notes.map((note, idx) => (
                    <div key={idx} className="input-group mb-2 shadow-sm">
                        <textarea className="form-control" placeholder="اكتب الملاحظة..." value={note.text} onChange={(e) => {
                            const newNotes = [...formData.notes];
                            newNotes[idx].text = e.target.value;
                            setFormData({ ...formData, notes: newNotes });
                        }} required />
                        {idx === formData.notes.length - 1 && (
                            <button type="button" className="btn btn-success" onClick={addNote}>+ ملاحظة</button>
                        )}
                    </div>
                ))}
                <button type="submit" className="btn btn-primary w-100 mt-2 fw-bold shadow">تسجيل السجل بالكامل</button>
            </form>
        </div>
    );
};