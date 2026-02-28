import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import { 
  User, Calendar, FileText, Download, 
  BrainCircuit, LogOut, Activity 
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const PatientDashboard = () => {
  const { user, logout } = useAuth();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Data Fetching (History aur Prescriptions)
  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        const res = await API.get('/patients/my-records'); // Iska backend route banana hoga
        setPrescriptions(res.data);
      } catch (err) {
        console.error("Data fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPatientData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <Activity size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">AI Health</h2>
        </div>

        <nav className="space-y-2 flex-1">
          <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-blue-50 text-blue-600 font-bold">
            <User size={20} /> Profile
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-xl text-slate-600 hover:bg-slate-50 transition">
            <Calendar size={20} /> Appointments
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-xl text-slate-600 hover:bg-slate-50 transition">
            <FileText size={20} /> Prescriptions
          </button>
        </nav>

        <button 
          onClick={logout}
          className="flex items-center gap-3 p-3 text-red-500 font-bold hover:bg-red-50 rounded-xl transition"
        >
          <LogOut size={20} /> Logout
        </button>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800">Welcome, {user?.name}! 👋</h1>
            <p className="text-slate-500">Aapki sehat hamari pehli tarjeeh hai.</p>
          </div>
          <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
             <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
               {user?.name?.charAt(0)}
             </div>
             <span className="font-semibold text-slate-700">{user?.role}</span>
          </div>
        </header>

        {/* Stats / Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm mb-1">Total Visits</p>
            <h3 className="text-2xl font-bold text-slate-800">12</h3>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm mb-1">Upcoming Appointments</p>
            <h3 className="text-2xl font-bold text-blue-600">2</h3>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm mb-1">Health Score</p>
            <h3 className="text-2xl font-bold text-green-600">85%</h3>
          </div>
        </div>

        {/* Prescription Section */}
        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <FileText className="text-blue-600" /> Recent Prescriptions
            </h2>
          </div>

          <div className="p-6">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-sm uppercase tracking-wider">
                  <th className="pb-4 font-medium">Date</th>
                  <th className="pb-4 font-medium">Doctor</th>
                  <th className="pb-4 font-medium">Diagnosis</th>
                  <th className="pb-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-700">
                {/* Demo Row - Isay map() se replace karein baad mein */}
                <tr>
                  <td className="py-4">Oct 24, 2023</td>
                  <td className="py-4 font-semibold">Dr. Jani AI</td>
                  <td className="py-4 italic">Seasonal Flu</td>
                  <td className="py-4 text-right space-x-2">
                    <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition" title="Download PDF">
                      <Download size={18} />
                    </button>
                    <button className="p-2 hover:bg-purple-50 text-purple-600 rounded-lg transition" title="AI Explain">
                      <BrainCircuit size={18} />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
            
            {loading && <p className="text-center py-10 text-slate-400">Loading records...</p>}
            {!loading && prescriptions.length === 0 && (
              <div className="text-center py-10">
                <p className="text-slate-400">Abhi tak koi prescription nahi mili.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;