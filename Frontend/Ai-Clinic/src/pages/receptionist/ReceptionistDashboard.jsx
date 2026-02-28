import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import SelectField from '../../components/form/SelectField';
import useForm from '../../hooks/useForm';
import useAxios from '../../hooks/useAxios';
import { toast } from 'react-hot-toast';
import InputField from '../../components/form/InputField';
import { 
  UserPlus, 
  Calendar, 
  Search, 
  CheckCircle, 
  Loader, 
  X,
  Activity 
} from 'lucide-react';

const ReceptionistDashboard = () => {
  const { loading, sendRequest } = useAxios();
  const [doctors, setDoctors] = useState([]);
  const [showRegModal, setShowRegModal] = useState(false);
  
  // 1. Booking Form State
  const [bookingData, handleBookingChange, resetBooking] = useForm({
    patientEmail: '', 
    doctorId: '', 
    date: '', 
    time: ''
  });

  // 2. Patient Registration Form State (Added password for Portal login)
  const [patientData, handlePatientChange, resetPatient] = useForm({
    name: '', 
    email: '', 
    phone: '', 
    cnic: '',
    password: 'patient123' // Default password for their portal
  });

  // Fetch Doctors with Filtering and Sorting
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await sendRequest({ url: '/admin/staff', method: 'GET' });
        
        if (data && Array.isArray(data)) {
          const options = data
            .filter(u => u.role === 'doctor')
            .sort((a, b) => a.name.localeCompare(b.name))
            .map(doc => ({ 
              label: `Dr. ${doc.name} — ${doc.specialty || 'Generalist'}`, 
              value: doc._id 
            }));
          
          setDoctors(options);
        }
      } catch (err) {
        toast.error("Doctors ki list load nahi ho saki!");
      }
    };
    fetchDoctors();
  }, [sendRequest]);

  // Handle Patient Registration
  const handleRegisterPatient = async (e) => {
    e.preventDefault();
    try {
      await sendRequest({
        url: '/receptionist/register-patient',
        method: 'POST',
        data: patientData
      });
      toast.success('Patient Registered! Ab appointment book karein.');
      setShowRegModal(false);
      resetPatient();
    } catch (err) {
      // Error handling automatically done by useAxios toast or custom here
    }
  };

  // Handle Appointment Booking
  const handleBookAppointment = async (e) => {
    e.preventDefault();
    try {
      await sendRequest({
        url: '/receptionist/book-appointment',
        method: 'POST',
        data: bookingData
      });
      toast.success('Appointment Booked! Doctor assign ho gaya. 🎉');
      resetBooking();
    } catch (err) {}
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Reception Desk</h1>
            <p className="text-slate-500 font-medium">Manage patient registrations and doctor assignments.</p>
          </div>
          <div className="bg-blue-50 px-4 py-2 rounded-full border border-blue-100">
            <span className="text-blue-600 font-bold text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
              Live Desk Active
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Section 1: Appointment Booking Form */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-6 text-blue-600">
              <Calendar size={24} strokeWidth={3} />
              <h2 className="text-xl font-black">Book Appointment</h2>
            </div>

            <form onSubmit={handleBookAppointment} className="space-y-4">
              <InputField 
                label="Patient Email" 
                name="patientEmail" 
                placeholder="registered-email@test.com"
                value={bookingData.patientEmail} 
                onChange={handleBookingChange} 
                required 
              />
              
              <SelectField 
                label="Assign Doctor" 
                name="doctorId" 
                options={doctors}
                value={bookingData.doctorId} 
                onChange={handleBookingChange} 
                required 
              />

              <div className="grid grid-cols-2 gap-4">
                <InputField label="Date" name="date" type="date" value={bookingData.date} onChange={handleBookingChange} required />
                <InputField label="Time" name="time" type="time" value={bookingData.time} onChange={handleBookingChange} required />
              </div>

              <button 
                type="submit" 
                disabled={loading} 
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
              >
                {loading ? <Loader className="animate-spin" /> : <CheckCircle size={20} />} 
                Confirm Appointment
              </button>
            </form>
          </div>

          {/* Section 2: Quick Actions & Status */}
          <div className="space-y-6">
            <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-xl font-black mb-2 tracking-wide">New Patient Registration</h3>
                <p className="text-slate-400 text-sm mb-6 font-medium max-w-[250px]">
                  Register a new patient to create their digital file and portal access.
                </p>
                <button 
                  onClick={() => setShowRegModal(true)}
                  className="bg-blue-500 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2 hover:bg-blue-400 active:scale-95 transition-all shadow-xl shadow-blue-500/20"
                >
                  <UserPlus size={18} /> Open Registration Form
                </button>
              </div>
              <Activity className="absolute -bottom-4 -right-4 text-white/5 group-hover:text-white/10 transition-all duration-500" size={180} />
            </div>
            
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                <h3 className="font-black text-slate-800 mb-4 flex items-center gap-2">
                  <Search size={18} className="text-blue-500" /> Verify Patient Identity
                </h3>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Search by Email or Phone..." 
                    className="flex-1 px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 ring-blue-500 outline-none transition-all" 
                  />
                  <button className="bg-slate-900 text-white px-6 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all">
                    Search
                  </button>
                </div>
            </div>
          </div>
        </div>

        {/* --- REGISTRATION MODAL --- */}
        {showRegModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-[2.5rem] w-full max-w-lg p-10 shadow-2xl relative animate-in fade-in zoom-in duration-300">
              <button 
                onClick={() => setShowRegModal(false)} 
                className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition-colors"
              >
                <X size={28}/>
              </button>
              
              <h2 className="text-3xl font-black text-slate-900 mb-2">Patient Details</h2>
              <p className="text-slate-500 mb-8 font-medium">Create a new account for the patient portal.</p>
              
              <form onSubmit={handleRegisterPatient} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="Full Name" name="name" value={patientData.name} onChange={handlePatientChange} required />
                  <InputField label="Phone Number" name="phone" value={patientData.phone} onChange={handlePatientChange} required />
                </div>
                
                <InputField label="Email Address" name="email" type="email" value={patientData.email} onChange={handlePatientChange} required />
                
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="CNIC / ID" name="cnic" value={patientData.cnic} onChange={handlePatientChange} required />
                  <InputField 
                    label="Portal Password" 
                    name="password" 
                    type="text" // Kept text so receptionist can tell the patient
                    value={patientData.password} 
                    onChange={handlePatientChange} 
                    required 
                  />
                </div>
                
                <div className="pt-4">
                  <button 
                    disabled={loading} 
                    className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black shadow-xl hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? <Loader className="animate-spin" /> : <UserPlus size={20} />} 
                    Finalize Registration
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ReceptionistDashboard;