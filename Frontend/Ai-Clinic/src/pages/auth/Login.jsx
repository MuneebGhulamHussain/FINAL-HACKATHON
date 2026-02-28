import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import InputField from '../../components/form/InputField';
import { toast } from 'react-hot-toast';
import { LogIn, User, Shield, Loader2 } from 'lucide-react';

const Login = () => {
  const [values, setValues] = useState({ email: '', password: '', userType: 'staff' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userData = await login(values);
      toast.success(`Welcome back, ${userData.name}! 🔥`);
      
      // Navigate to root, App.jsx will handle role-based redirection
      navigate('/', { replace: true });
      
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "Login Failed. Detail check karo!";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-6 font-sans">
      <div className="max-w-md w-full bg-white shadow-2xl rounded-[2.5rem] overflow-hidden border border-white/50 backdrop-blur-sm">
        
        <div className="p-8 pb-0 text-center">
          <div className="inline-flex p-4 bg-blue-50 rounded-3xl text-blue-600 mb-4 shadow-inner">
            <LogIn size={32} />
          </div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">Login</h1>
          <p className="text-slate-500 mt-2 font-medium">AI Health Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="flex p-1.5 bg-slate-100/80 rounded-2xl mb-2 border border-slate-200">
            <button 
              type="button" 
              onClick={() => setValues({...values, userType: 'staff'})}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition-all duration-300 ${values.userType === 'staff' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Shield size={18} /> Staff
            </button>
            <button 
              type="button" 
              onClick={() => setValues({...values, userType: 'patient'})}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition-all duration-300 ${values.userType === 'patient' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <User size={18} /> Patient
            </button>
          </div>
          
          <div className="space-y-1">
            <InputField 
              label="Email Address" 
              name="email" 
              type="email" 
              placeholder="doctor@clinic.com"
              onChange={(e) => setValues({...values, email: e.target.value})} 
              required 
            />
            <InputField 
              label="Password" 
              name="password" 
              type="password" 
              placeholder="••••••••"
              onChange={(e) => setValues({...values, password: e.target.value})} 
              required 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-extrabold text-lg shadow-xl shadow-blue-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Shield size={20} />}
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>

          <p className="text-center text-slate-400 font-medium">
            Don't have an account? {' '}
            <Link to="/register" className="text-blue-600 font-bold hover:text-blue-700 underline underline-offset-4">
              Register Now
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;