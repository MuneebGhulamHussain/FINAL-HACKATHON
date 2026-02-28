import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import { toast } from 'react-hot-toast';
import { 
  Users, ShieldCheck, Activity, LogOut, Trash2, 
  X, UserPlus, Loader2, LayoutDashboard, Plus,
  Link2 // Naya icon assignments ke liye
} from 'lucide-react';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('staff'); // 'staff' ya 'users'
  const [showModal, setShowModal] = useState(false);
  const [staffList, setStaffList] = useState([]);
  const [assignments, setAssignments] = useState([]); // Assignments ke liye state
  const [loading, setLoading] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'doctor', specialty: ''
  });

  // --- Data Fetching Logic ---
  const fetchData = async () => {
    try {
      setLoading(true);
      const staffRes = await API.get('/admin/staff');
      setStaffList(staffRes.data);
      
      const assignRes = await API.get('/admin/assignments'); // Backend route check karna
      setAssignments(assignRes.data);
    } catch (err) {
      console.log("Data load error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- Add Staff Logic (Existing) ---
  const handleAddStaff = async (e) => {
    e.preventDefault();
    setBtnLoading(true);
    try {
      await API.post('/admin/add-staff', formData);
      toast.success("Staff DB mein save ho gaya!");
      setShowModal(false);
      setFormData({ name: '', email: '', password: '', role: 'doctor', specialty: '' });
      fetchData(); 
    } catch (err) {
      toast.error(err.response?.data?.message || "Error saving staff");
    } finally {
      setBtnLoading(false);
    }
  };

  // --- Delete Staff Logic (Existing) ---
  const handleDelete = async (id) => {
    if (!window.confirm("Delete kar dain?")) return;
    try {
      await API.delete(`/admin/staff/${id}`);
      toast.success("Nikal diya!");
      fetchData();
    } catch (err) {
      toast.error("Delete nahi ho saka");
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100 font-sans">
      {/* Sidebar - Switching Logic Integrated */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-10">
          <ShieldCheck className="text-blue-400" size={30} />
          <span className="font-black text-xl uppercase">Admin Panel</span>
        </div>
        <nav className="flex-1 space-y-4">
          <div 
            onClick={() => setActiveTab('staff')}
            className={`flex items-center gap-3 p-3 rounded-xl font-bold cursor-pointer transition ${activeTab === 'staff' ? 'bg-blue-600' : 'text-slate-400 hover:text-white'}`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </div>
          <div 
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-3 p-3 rounded-xl font-bold cursor-pointer transition ${activeTab === 'users' ? 'bg-blue-600' : 'text-slate-400 hover:text-white'}`}
          >
            <Users size={20} /> Manage Users
          </div>
        </nav>
        <button onClick={logout} className="flex items-center gap-3 p-3 text-red-400 hover:bg-red-500/10 rounded-xl font-bold transition">
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">
            {activeTab === 'staff' ? "System Staff" : "User Assignments"}
          </h1>
          {activeTab === 'staff' && (
            <button 
              onClick={() => setShowModal(true)}
              className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition shadow-lg"
            >
              <Plus size={20} /> Add Staff
            </button>
          )}
        </div>

        {activeTab === 'staff' ? (
          <>
            {/* Stats (Aapka Purana Code) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Total Doctors</p>
                <h2 className="text-4xl font-black text-blue-600 mt-2">{staffList.filter(s=>s.role==='doctor').length}</h2>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Receptionists</p>
                <h2 className="text-4xl font-black text-purple-600 mt-2">{staffList.filter(s=>s.role==='receptionist').length}</h2>
              </div>
            </div>

            {/* Staff Table (Aapka Purana Code) */}
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
              {loading ? (
                <div className="p-20 flex justify-center"><Loader2 className="animate-spin text-blue-600" size={40} /></div>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black">
                    <tr>
                      <th className="px-8 py-4 tracking-widest">Name</th>
                      <th className="px-8 py-4 tracking-widest">Role</th>
                      <th className="px-8 py-4 tracking-widest">Email</th>
                      <th className="px-8 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {staffList.map((st) => (
                      <tr key={st._id} className="hover:bg-slate-50 transition">
                        <td className="px-8 py-5 font-bold text-slate-700">{st.name}</td>
                        <td className="px-8 py-5">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${st.role === 'doctor' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                            {st.role}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-slate-500 text-sm">{st.email}</td>
                        <td className="px-8 py-5 text-right">
                          <button onClick={() => handleDelete(st._id)} className="text-slate-300 hover:text-red-500 transition">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        ) : (
          /* --- INTEGRATED: MANAGE USERS (Assignments) --- */
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black">
                <tr>
                  <th className="px-8 py-4 tracking-widest">Patient</th>
                  <th className="px-8 py-4 tracking-widest">Assigned Doctor</th>
                  <th className="px-8 py-4 tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {assignments.length > 0 ? assignments.map((asgn) => (
                  <tr key={asgn._id} className="hover:bg-slate-50 transition">
                    <td className="px-8 py-5">
                      <p className="font-bold text-slate-800">{asgn.patientId?.name || "N/A"}</p>
                      <p className="text-xs text-slate-400">{asgn.patientId?.email}</p>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px] font-bold">
                          {asgn.doctorId?.name?.charAt(0)}
                        </div>
                        <p className="font-bold text-slate-700">{asgn.doctorId?.name || "Unassigned"}</p>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">
                        {asgn.status}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="3" className="p-10 text-center text-slate-400">Abhi tak koi user kisi doctor ke paas nahi hai.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal Logic (Existing) */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-[2.5rem] w-full max-w-md p-10 shadow-2xl relative border border-white">
              <button onClick={() => setShowModal(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-800"><X size={24}/></button>
              <h2 className="text-2xl font-black text-slate-900 mb-6 text-center">Register New Staff</h2>
              <form onSubmit={handleAddStaff} className="space-y-4">
                <select className="w-full p-4 bg-slate-100 rounded-xl font-bold outline-none" value={formData.role} onChange={(e)=>setFormData({...formData, role:e.target.value})}>
                  <option value="doctor">Doctor</option>
                  <option value="receptionist">Receptionist</option>
                </select>
                <input type="text" placeholder="Full Name" required className="w-full p-4 border border-slate-200 rounded-xl outline-none" onChange={(e)=>setFormData({...formData, name:e.target.value})} />
                <input type="email" placeholder="Email" required className="w-full p-4 border border-slate-200 rounded-xl outline-none" onChange={(e)=>setFormData({...formData, email:e.target.value})} />
                <input type="password" placeholder="Password" required className="w-full p-4 border border-slate-200 rounded-xl outline-none" onChange={(e)=>setFormData({...formData, password:e.target.value})} />
                {formData.role === 'doctor' && <input type="text" placeholder="Specialty" className="w-full p-4 border border-slate-200 rounded-xl outline-none" onChange={(e)=>setFormData({...formData, specialty:e.target.value})} />}
                <button disabled={btnLoading} className="w-full bg-blue-600 text-white py-4 rounded-xl font-black shadow-lg hover:bg-blue-700 transition active:scale-95">
                  {btnLoading ? 'Saving...' : 'Confirm Registration'}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;