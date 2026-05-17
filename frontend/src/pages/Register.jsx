import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import useAuth from '../hooks/useAuth.js';
import useToast from '../hooks/useToast.js';

const Register = () => {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await api.post('/auth/register', data);
      login(response.data);
      push('success', 'Account created');
      navigate('/app');
    } catch (error) {
      push('error', error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-display mb-2">Create your account</h1>
        <p className="text-sm text-ink/60 mb-6">Start digitizing operations today.</p>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <input className="w-full rounded-xl border border-ink/10 px-4 py-3" placeholder="Name" {...register('name', { required: true })} />
          <input
            className="w-full rounded-xl border border-ink/10 px-4 py-3"
            placeholder="Email"
            type="email"
            {...register('email', { required: true })}
          />
          <input
            className="w-full rounded-xl border border-ink/10 px-4 py-3"
            placeholder="Password"
            type="password"
            {...register('password', { required: true })}
          />
          <select className="w-full rounded-xl border border-ink/10 px-4 py-3" {...register('role')}>
            <option value="operator">Operator</option>
            <option value="reviewer">Reviewer</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" className="w-full rounded-xl bg-ink text-white py-3 font-semibold">
            Create account
          </button>
        </form>
        <p className="text-xs text-ink/60 mt-4">
          Already have an account? <Link className="text-accent font-semibold" to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
