import { useEffect, useState } from 'react';
import Layout from '../../components/common/Layout';
import StatCard from '../../components/dashboard/StatCard';
import useAxios from '../../hooks/useAxios';
import { Calendar, Users, ClipboardList, Clock, ArrowRight, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';

const DoctorDashboard = () => {
  const { loading, sendRequest } = useAxios();
  const [data, setData] = useState({
    todayCount: 0,
    totalPatientsHandled: 0,
    appointments: []
  });

  useEffect(() => {
    const fetchDoctorData = async () => {
      try {
        const response = await sendRequest({ url: '/doctor/dashboard', method: 'GET' });
        setData(response);
      } catch (err) {
        // Error handled by useAxios toast
      }
    };
    fetchDoctorData();
  }, [sendRequest]);

  if (loading) return (
    <Layout>
      <div className="flex h-96 items-center justify-center">
        <Loader className="animate-spin text-secondary" size={48} />
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-primary">Doctor's Portal</h1>
            <p className="text-gray-500">Manage your daily appointments and patient records</p>
          </div>
          <div className="bg-blue-50 text-secondary px-4 py-2 rounded-lg font-semibold border border-blue-100">
            {new Date().toLocaleDateString('en-PK', { weekday: 'long', day: 'numeric', month: 'long' })}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            title="Today's Appointments" 
            value={data.todayCount} 
            icon={Calendar} 
            color="bg-blue-500" 
          />
          <StatCard 
            title="Patients Treated" 
            value={data.totalPatientsHandled} 
            icon={Users} 
            color="bg-green-500" 
          />
          <StatCard 
            title="Pending Reports" 
            value="3" 
            icon={ClipboardList} 
            color="bg-orange-500" 
          />
        </div>

        {/* Appointments Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Clock size={20} className="text-secondary" />
              Upcoming Appointments
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-xs font-semibold uppercase">
                <tr>
                  <th className="px-6 py-4">Patient Name</th>
                  <th className="px-6 py-4">Age/Gender</th>
                  <th className="px-6 py-4">Time</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.appointments.length > 0 ? (
                  data.appointments.map((apt) => (
                    <tr key={apt._id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">{apt.patient?.name}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {apt.patient?.age}Y / {apt.patient?.gender}
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-sm font-medium">
                          {apt.time}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Link 
                          to={`/doctor/diagnose?patientId=${apt.patient?._id}&aptId=${apt._id}`}
                          className="flex items-center gap-1 text-secondary font-bold hover:underline"
                        >
                          Treat Now <ArrowRight size={16} />
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-10 text-center text-gray-400 italic">
                      No appointments for today. Chill karein! ☕
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DoctorDashboard;