import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { SectionForm } from './components/SectionForm';
import { RecordsSheet } from './components/RecordsSheet';
import { AdminLogin } from './components/AdminLogin';
import { Layout } from './components/Layout';
import { AdminStats } from './components/AdminStats';
import { UserLogin } from './components/UserLogin';

const SECTIONS = [
  { id: 'fish', name: 'السمك', icon: '🐟' },
  { id: 'butcher', name: 'الجزارة', icon: '🥩' },
  { id: 'dairy', name: 'البقالة', icon: '🧀' },
  { id: 'bakery', name: 'البيكري', icon: '🥖' },
  { id: 'veggies', name: 'الخضار والفاكهة', icon: '🥦' },
  { id: 'meals', name: 'الوجبات الجاهزة', icon: '🍱' },
  { id: 'grocery', name: 'الجروسري', icon: '🛒' },
  { id: 'cleaning', name: 'النظافة العامة', icon: '✨' },
];

const BRANCHES = ["الحجاز", "سفنكس", "الدقي", "الكيت كات", "الحكمة", "المعادي 1", "المعادي 2", "دارك المعادي", "زايد", "مول العرب", "سوديك", "دريم", "حسنين هيكل", "التجمع", "مكرم", "سوديك إيست", "واتر واي", "سيتي ستارز", "روكسي", "الشروق", "شيراتون", "ديستركت", "دارك زايد", "هايد بارك", "المخازن المركزية"];

const DOCTORS = ["د. عبدالهادي محمد", "م. مصطفي علي", "م. خالد بدر", "د. ماجد عبدالفتاح", "د. محمد سعيد", "د. محمود رضوان", "د. مصطفي اسماعيل", "د. محمد حسن", "د. محمد عثمان", "د. محمد عماد", "د. ابو بكر محمد", "د. منه الله حمدي", "د. احمد علي", "د. محمد مجدي", "د. انس فوزي", "د. عبدالرحمن سامي", "د. مهند ابمن", "د. أحمد جاسر", "د. مصطفي حمدي", "د. آميرة السيد", "د. عبدالمنعم عماد"];

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [records, setRecords] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [tempEditData, setTempEditData] = useState(null);
  const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const saved = localStorage.getItem('inspection_data');
    if (saved) setRecords(JSON.parse(saved));
  }, []);

  const saveToLocal = (formData) => {
    const reportId = Date.now();
    // تفكيك الملاحظات: كل ملاحظة هتبقى سجل مستقل عشان تروح قسمها
    const newEntries = formData.notes.map(note => ({
      reportId: reportId,
      doctorName: formData.doctorName,
      branchName: formData.branchName,
      date: formData.date,
      sectionId: note.sectionId,
      text: note.text
    }));

    const updatedRecords = [...records, ...newEntries];
    setRecords(updatedRecords);
    localStorage.setItem('inspection_data', JSON.stringify(updatedRecords));
  };

  const handleDelete = (index) => {
    if (window.confirm('مسح السجل؟')) {
      const updated = records.filter((_, i) => i !== index);
      setRecords(updated);
      localStorage.setItem('inspection_data', JSON.stringify(updated));
    }
  };

  const handleEditClick = (index) => {
    setEditingIndex(index);
    setTempEditData({ ...records[index] });
  };

  const handleSaveEdit = () => {
    const updated = [...records];
    updated[editingIndex] = tempEditData;
    setRecords(updated);
    localStorage.setItem('inspection_data', JSON.stringify(updated));
    setEditingIndex(null);
  };

  if (!isAuthenticated) {
    return <UserLogin onLogin={setIsAuthenticated} />;
  }

  return (
    <div className="container-fluid py-4" dir="rtl">
      <Layout sections={SECTIONS} activeTab={activeTab} isAdmin={isAdmin} onLoginClick={() => setShowLogin(!showLogin)} onLogout={() => setIsAdmin(false)} />

      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="list-group shadow-sm sticky-top" style={{ top: '20px' }}>
            <button className={`list-group-item ${activeTab === 'all' && 'active'}`} onClick={() => setActiveTab('all')}>🌐 عرض الكل</button>
            {SECTIONS.map(s => (
              <button key={s.id} className={`list-group-item ${activeTab === s.id && 'active'}`} onClick={() => setActiveTab(s.id)}>{s.icon} {s.name}</button>
            ))}
          </div>
        </div>

        <div className="col-md-9">
          {showLogin && !isAdmin && <AdminLogin onLogin={(val) => { setIsAdmin(val); setShowLogin(false); }} />}
          {isAdmin && <AdminStats records={records} sections={SECTIONS} branches={BRANCHES} doctors={DOCTORS} />}

          <SectionForm
            section={activeTab === 'all' ? null : SECTIONS.find(s => s.id === activeTab)}
            onSave={saveToLocal}
            branches={BRANCHES}
            doctors={DOCTORS}
            sections={SECTIONS}
          />


          <div className="d-flex justify-content-between align-items-center mb-3 bg-white p-3 rounded shadow-sm border-start border-4 border-info mt-4">
            <div className="d-flex align-items-center gap-2">
              <span style={{ fontSize: '20px' }}>📅</span>
              <h5 className="m-0 fw-bold text-secondary">تاريخ العرض:</h5>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <input
                type="date"
                className="form-control w-auto shadow-sm border-primary fw-bold text-primary text-center"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
              />
              {filterDate && (
                <button
                  className="btn btn-outline-secondary btn-sm shadow-sm"
                  onClick={() => setFilterDate('')} // بيمسح التاريخ عشان يعرض كله
                >
                  عرض كل الأيام 🔄
                </button>
              )}
            </div>
          </div>


          <RecordsSheet records={records} activeTab={activeTab} isAdmin={isAdmin} sections={SECTIONS} onDelete={handleDelete} onEdit={handleEditClick} filterDate={filterDate} />
        </div>
      </div>

      {editingIndex !== null && (
        <div className="modal d-block shadow" style={{ background: 'rgba(0,0,0,0.7)' }} dir="rtl">
          <div className="modal-dialog modal-lg border-0 shadow-lg">
            <div className="modal-content border-0">
              <div className="modal-header bg-warning fw-bold text-dark">تعديل الملاحظة</div>
              <div className="modal-body p-4">
                <div className="row g-2 mb-3">
                  <div className="col-4">
                    <label className="small">الدكتور</label>
                    <select className="form-select shadow-sm" value={tempEditData.doctorName} onChange={(e) => setTempEditData({ ...tempEditData, doctorName: e.target.value })}>
                      <option value="">اختر الدكتور...</option>
                      {DOCTORS.map(doc => <option key={doc} value={doc}>{doc}</option>)}
                    </select>
                  </div>
                  <div className="col-4">
                    <label className="small">الفرع</label>
                    <select className="form-select shadow-sm" value={tempEditData.branchName} onChange={(e) => setTempEditData({ ...tempEditData, branchName: e.target.value })}>
                      <option value="">اختر الفرع...</option>
                      {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div className="col-4"><label className="small">التاريخ</label><input type="date" className="form-control shadow-sm" value={tempEditData.date} onChange={(e) => setTempEditData({ ...tempEditData, date: e.target.value })} /></div>
                </div>
                <h6>الملاحظة:</h6>
                <textarea className="form-control mb-2 shadow-sm" value={tempEditData.text} onChange={(e) => setTempEditData({ ...tempEditData, text: e.target.value })} />
              </div>
              <div className="modal-footer bg-light">
                <button className="btn btn-secondary shadow-sm" onClick={() => setEditingIndex(null)}>إلغاء</button>
                <button className="btn btn-success px-4 shadow-sm" onClick={handleSaveEdit}>حفظ التغييرات</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;