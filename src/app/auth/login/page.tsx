'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthFromWrapper from '../../../components/AuthFormWrapper';
import SocialAuth from '../../../components/SocialAuth';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash, FaSyncAlt } from 'react-icons/fa'; 

interface LoginFormData {
  email: string;
  password: string;
  captchaInput: string;
  remberMe: boolean;
}

interface ErrorObject {
  email?: string;
  password?: string;
  captcha?: string;
}

const LoginPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    captchaInput: '',
    remberMe: false
  });
  const [errors, setErrors] = useState<ErrorObject>({});
  
  // --- INSTRUKSI UNGUIDED 1 & 2 ---
  const [attempts, setAttempts] = useState(3); 
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState('AbCdEf');
  const MY_NPM = "241713058"; 

  const generateCaptcha = () => {
    const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < 6; i++) result += chars[Math.floor(Math.random() * chars.length)];
    setCaptcha(result);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleReset = () => {
    setAttempts(3);
    toast.success('Kesempatan login berhasil direset', { theme: 'dark' });
  };

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: any = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email tidak boleh kosong'; 
    } else if (formData.email !== `${MY_NPM}@gmail.com`) {
      newErrors.email = 'Email harus sesusi dengan NPM'; 
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password tidak boleh kosong';
    } else if (formData.password !== MY_NPM) {
      newErrors.password = 'Password harus sesuai dengan NPM';
    }

    if (!formData.captchaInput.trim()) {
      newErrors.captcha = 'Captcha belum diisi';
    } else if (formData.captchaInput !== captcha) {
      newErrors.captcha = 'Captcha harus sesuai dengan captcha yang di tampilkan';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      
      const remaining = Math.max(0, attempts - 1);
      setAttempts(remaining);

      if (remaining === 0) {
        toast.error('Kesempatan login habis!', { theme: 'dark' });
      } else {
        toast.error(`Login Gagal! Sisa kesempatan: ${remaining}`, { theme: 'dark' });
      }
      return;
    }

    toast.success('Login Berhasil!', { theme: 'dark' });
    localStorage.setItem('user_session', 'active');
    router.push('/home');
  };

  return (
    <AuthFromWrapper title="Login">
      <div className={`text-center p-2 mb-4 rounded font-bold ${attempts > 0 ? 'text-black-700' : 'bg-red-100 text-red-700'}`}>
        Sisa kesempatan: {attempts}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 w-full">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
          <input
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Masukan email"
          />
          {errors.email && <p className="text-red-600 text-sm italic mt-1">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-lg border ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Masukan password"
            />

            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-gray-500">
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {errors.password && <p className="text-red-600 text-sm italic mt-1">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-between mt-2">
          <label className="flex items-center text-sm text-gray-700">
            <input
              type="checkbox"
              name="remberMe"
              checked={formData.remberMe || false}
              onChange={(e) => setFormData(prev => ({ ...prev, remberMe: e.target.checked }))}
              className="mr-2 h-4 w-4 rounded border-gray-300"
            />
            Ingat Saya
          </label>
          <Link href="/auth/forgot-password" className="text-blue-600 hover:text-blue-800 text-sm font-semibold">
            Forgot Password?
          </Link>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-700">Captcha:</span>
            <span className="font-mono text-lg font-bold text-gray-800 bg-gray-100 px-3 py-1.5 rounded italic select-none">
              {captcha}
            </span>
            <button type="button" onClick={generateCaptcha} className="text-blue-500"><FaSyncAlt /></button>
          </div>
          <input
            type="text"
            name="captchaInput"
            value={formData.captchaInput}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border ${errors.captcha ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Masukan captcha"
          />
          {errors.captcha && <p className="text-red-600 text-sm italic mt-1">{errors.captcha}</p>}
        </div>

        <button
          type="submit"
          disabled={attempts === 0}
          className={`w-full font-semibold py-2.5 px-4 rounded-lg transition-colors ${attempts === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
        >
          Sign In
        </button>

        <button
          type="button"
          onClick={handleReset}
          disabled={attempts > 0}
          className={`w-full font-semibold py-2.5 px-4 rounded-lg transition-colors ${attempts === 0 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
        >
          Reset Kesempatan
        </button>

        <SocialAuth />

        <p className="mt-6 text-center text-sm text-gray-600">
          Tidak punya akun?{' '}
          <Link href="/auth/register" className="text-blue-600 hover:text-blue-800 font-semibold">
            Daftar
          </Link>
        </p>
      </form>
    </AuthFromWrapper>
  );
};

export default LoginPage;