import React, { useState, useEffect } from 'react';

export const SectionForm = ({ section, onSave, branches, doctors, sections }) => {
    const isAllMode = !section;

    const [formData, setFormData] = useState({
        doctorName: '',
        branchName: '',
        date: new Date().toISOString().split('T')[0],
        notes: [{ text: '', sectionId: section?.id || '' }]
    });

    // تحديث القسم أوتوماتيكياً لما تغير التاب من الجنب
    useEffect(() => {
        setFormData(prev => ({
            ...prev,
            notes: prev.notes.map(n => ({ ...n, sectionId: section?.id || '' }))
        }));
    }, [section]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const isValid = formData.notes.every(n => n.sectionId !== '');
        if (!isValid) return alert("برجاء اختيار القسم لكل ملحوظة");

        onSave(formData);

        // ريسيت للفورم مع الحفاظ على التاريخ والقسم الحالي
        setFormData({
            ...formData,
            notes: [{ text: '', sectionId: section?.id || '' }]
        });
        alert('تم حفظ البيانات بنجاح!');
    };

    const addNote = () => {
        setFormData({
            ...formData,
            notes: [...formData.notes, { text: '', sectionId: section?.id || '' }]
        });
    };

    return (
        <div className="card shadow border-0 mb-4 bg-light p-3" dir="rtl">
            <h5 className="text-primary mb-3 fw-bold text-center">
                {isAllMode ? "🌐 تسجيل تقرير مجمع (كل الأقسام)" : `${section.icon} تسجيل قسم: ${section.name}`}
            </h5>
            <form onSubmit={handleSubmit}>
                <div className="row g-2 mb-4">
                    <div className="col-md-4">
                        <select className="form-select shadow-sm border-primary" value={formData.doctorName} onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })} required>
                            <option value="">👨‍⚕️ الدكتور...</option>
                            {doctors.map(doc => <option key={doc} value={doc}>{doc}</option>)}
                        </select>
                    </div>
                    <div className="col-md-4">
                        <select className="form-select shadow-sm border-primary" value={formData.branchName} onChange={(e) => setFormData({ ...formData, branchName: e.target.value })} required>
                            <option value="">🏪 الفرع...</option>
                            {branches.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                    </div>
                    <div className="col-md-4">
                        <input type="date" className="form-control shadow-sm border-primary" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
                    </div>
                </div>

                {formData.notes.map((note, idx) => (
                    <div key={idx} className="bg-white p-3 rounded shadow-sm border mb-3">
                        <div className="row g-2">
                            {/* خانة القسم: تكون disabled لو إنت جوه قسم معين، وactive لو إنت في "عرض الكل" */}
                            <div className="col-md-4 mb-2">
                                <select
                                    className={`form-select form-select-sm ${!isAllMode ? 'bg-light text-muted' : 'border-info bg-info bg-opacity-10'}`}
                                    value={note.sectionId}
                                    disabled={!isAllMode} // مقفولة لو مش في وضع "عرض الكل"
                                    onChange={(e) => {
                                        const newNotes = [...formData.notes];
                                        newNotes[idx].sectionId = e.target.value;
                                        setFormData({ ...formData, notes: newNotes });
                                    }}
                                    required
                                >
                                    <option value="">📁 اختر القسم...</option>
                                    {sections.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
                                </select>
                            </div>

                            <div className="col-md-8">
                                <textarea
                                    className="form-control shadow-sm"
                                    placeholder="اكتب الملاحظة هنا..."
                                    value={note.text}
                                    onChange={(e) => {
                                        const newNotes = [...formData.notes];
                                        newNotes[idx].text = e.target.value;
                                        setFormData({ ...formData, notes: newNotes });
                                    }}
                                    required
                                />
                            </div>
                        </div>
                    </div>
                ))}

                <div className="d-flex gap-2 text-center">
                    <button type="button" className="btn btn-outline-info flex-grow-1 fw-bold" onClick={addNote}>
                        ➕ إضافة ملحوظة جديدة
                    </button>
                    <button type="submit" className="btn btn-primary flex-grow-1 fw-bold shadow">
                        💾 حفظ السجل
                    </button>
                </div>
            </form>
        </div>
    );
};