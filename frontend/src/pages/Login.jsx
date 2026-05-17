import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import useAuth from '../hooks/useAuth.js';
import useToast from '../hooks/useToast.js';

const Login = () => {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await api.post('/auth/login', data);
      login(response.data);
      push('success', 'Welcome back!');
      navigate('/app');
    } catch (error) {
      push('error', error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-display mb-2">Welcome to Factory Lens</h1>
        <p className="text-sm text-ink/60 mb-6">Sign in to continue digitizing operations.</p>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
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
          <button type="submit" className="w-full rounded-xl bg-ink text-white py-3 font-semibold">
            Sign in
          </button>
        </form>
        <p className="text-xs text-ink/60 mt-4">
          No account? <Link className="text-accent font-semibold" to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
