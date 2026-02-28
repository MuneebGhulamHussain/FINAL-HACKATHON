import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, UserPlus, Calendar, 
  FileText, Stethoscope, Settings, Activity 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const menuItems = {
    admin: [
      { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      { name: 'System Usage', path: '/admin/usage', icon: Activity },
    ],
    doctor: [
      { name: 'Dashboard', path: '/doctor/dashboard', icon: LayoutDashboard },
      { name: 'AI Diagnose', path: '/doctor/diagnose', icon: Stethoscope },
      { name: 'Prescriptions', path: '/doctor/prescriptions', icon: FileText },
    ],
    receptionist: [
      { name: 'Booking', path: '/receptionist/dashboard', icon: Calendar },
      { name: 'Register Patient', path: '/receptionist/register', icon: UserPlus },
    ],
    patient: [
      { name: 'My Profile', path: '/patient/dashboard', icon: LayoutDashboard },
      { name: 'Appointments', path: '/patient/appointments', icon: Calendar },
      { name: 'Medical History', path: '/patient/history', icon: FileText },
    ]
  };

  const activeLinks = menuItems[user?.role] || [];

  return (
    <aside className="fixed left-0 top-0 z-20 h-full w-64 pt-16 transition-transform bg-white border-r border-gray-200">
      <div className="h-full px-3 py-4 overflow-y-auto">
        <ul className="space-y-2 font-medium">
          {activeLinks.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center p-3 rounded-lg group transition ${
                  location.pathname === item.path 
                  ? 'bg-secondary text-white' 
                  : 'text-gray-900 hover:bg-gray-100'
                }`}
              >
                <item.icon size={20} />
                <span className="ml-3">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;