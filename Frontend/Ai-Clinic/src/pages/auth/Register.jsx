import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import API from '../../services/api';
import InputField from '../../components/form/InputField';
import SelectField from '../../components/form/SelectField';
import { toast } from 'react-hot-toast';
import { UserPlus, Loader } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    role: 'patient',
    phone: '',
    age: '',
    gender: 'Male'
  });

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/auth/register', values);
      toast.success('Gazaab! Registration successful.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Check all fields!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 py-8 px-4">
      <div className="max-w-lg w-full space-y-6 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-primary">Join AI Clinic</h2>
        </div>

        <form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
          <div className="sm:col-span-2">
            <InputField label="Name" name="name" value={values.name} onChange={handleChange} required />
          </div>
          <InputField label="Email" name="email" type="email" value={values.email} onChange={handleChange} required />
          <InputField label="Phone" name="phone" value={values.phone} onChange={handleChange} required />
          
          {/* Patient specific fields to avoid Validation Error */}
          {values.role === 'patient' && (
            <>
              <InputField label="Age" name="age" type="number" value={values.age} onChange={handleChange} required />
              <SelectField 
                label="Gender" 
                name="gender" 
                value={values.gender} 
                onChange={handleChange} 
                options={[{label:'Male', value:'Male'}, {label:'Female', value:'Female'}]} 
              />
            </>
          )}

          <div className="sm:col-span-2">
             <InputField label="Password" name="password" type="password" value={values.password} onChange={handleChange} required />
          </div>

          <div className="sm:col-span-2">
            <SelectField 
              label="Account Type" 
              name="role" 
              value={values.role} 
              onChange={handleChange} 
              options={[{label:'Patient', value:'patient'}, {label:'Doctor', value:'doctor'}]} 
            />
          </div>

          <button type="submit" disabled={loading} className="sm:col-span-2 w-full py-3 bg-primary text-white rounded-lg font-bold">
            {loading ? <Loader className="animate-spin inline mr-2"/> : 'Register Now'}
          </button>
        </form>
      </div>
    </div>
  );
};
export default Register;