'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import AuthFormWrapper from '../../../components/AuthFormWrapper';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash, FaSyncAlt } from 'react-icons/fa';

type RegisterFormData = {
  username: string;
  email: string;
  nomorTelp: string;
  password: string;
  confirmPassword: string;
  captchaInput: string;
};

const RegisterPage = () => {
  const router = useRouter();
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterFormData>();
  
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  
  const [captcha, setCaptcha] = useState('');
  const [strength, setStrength] = useState(0);

  const password = watch('password', '');

  useEffect(() => {
    let s = 0;
    if (password.length >= 8) s += 25;
    if (/[A-Z]/.test(password)) s += 25;
    if (/[0-9]/.test(password)) s += 25;
    if (/[^A-Za-z0-9]/.test(password)) s += 25;
    setStrength(s);
  }, [password]);

  const generateCaptcha = () => {
    setCaptcha(Math.random().toString(36).substring(2, 8));
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const onSubmit = (data: RegisterFormData) => {
    if (data.password !== data.confirmPassword) {
      return toast.error('Konfirmasi password tidak cocok', { theme: 'dark', position: 'top-right' });
    }
    
    if (data.captchaInput !== captcha) {
      return toast.error('Captcha salah', { theme: 'dark', position: 'top-right' });
    }
    
    toast.success('Pendaftaran Berhasil!', { theme: 'dark', position: 'top-right' });
    router.push('/auth/login');
  };

  const getStrengthColor = () => {
    if (strength <= 25) return 'bg-red-500';
    if (strength <= 50) return 'bg-orange-500';
    if (strength <= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <AuthFormWrapper title="Register">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
        
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Username</label>
          <input 
            {...register('username', { required: true, minLength: 3, maxLength: 8 })} 
            placeholder="Masukkan username" 
            className={`w-full p-2.5 border rounded-lg focus:ring-1 focus:ring-blue-400 outline-none ${errors.username ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.username && <p className="text-red-500 text-xs italic">Username wajib 3-8 karakter</p>}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input 
            type="email" 
            {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })} 
            placeholder="Masukkan email" 
            className={`w-full p-2.5 border rounded-lg focus:ring-1 focus:ring-blue-400 outline-none ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
          />
        </div>
        
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Nomor Telepon</label>
          <input 
            {...register('nomorTelp', { required: true, minLength: 10, pattern: /^[0-9]+$/ })} 
            placeholder="Masukkan no telepon" 
            className={`w-full p-2.5 border rounded-lg focus:ring-1 focus:ring-blue-400 outline-none ${errors.nomorTelp ? 'border-red-500' : 'border-gray-300'}`}
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <div className="relative">
            <input 
              type={showPw ? 'text' : 'password'} 
              {...register('password', { required: true, minLength: 8 })} 
              placeholder="Masukkan password" 
              className={`w-full px-4 py-2.5 border rounded-lg focus:ring-1 focus:ring-blue-400 outline-none ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
            />

            <button 
              type="button" 
              onClick={() => setShowPw(!showPw)} 
              className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 transition"
              title={showPw ? 'Sembunyikan Kata Sandi' : 'Tampilkan Kata Sandi'}
            >
               {showPw ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
            </button>
          </div>
          
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mt-2.5 border border-gray-200">
            <div className={`h-full transition-all duration-700 ease-out ${getStrengthColor()}`} style={{ width: `${strength}%` }}></div>
          </div>
          <p className="text-[10px] text-gray-500 mt-1">Strength: <span className="font-semibold">{strength}%</span></p>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Konfirmasi Password</label>
          <div className="relative">
            <input 
              type={showConfirmPw ? 'text' : 'password'} 
              {...register('confirmPassword', { required: true })} 
              placeholder="Masukkan konfirmasi password" 
              className={`w-full px-4 py-2.5 border rounded-lg focus:ring-1 focus:ring-blue-400 outline-none border-gray-300`}
            />

            <button 
              type="button" 
              onClick={() => setShowConfirmPw(!showConfirmPw)} 
              className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 transition"
              title={showConfirmPw ? 'Sembunyikan Kata Sandi' : 'Tampilkan Kata Sandi'}
            >
               {showConfirmPw ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5 pt-1">
          {/* Baris Label, Kotak Kode, dan Tombol Refresh */}
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Captcha:</label>
            <span className="font-mono font-bold text-gray-800 text-base bg-gray-100 px-3 py-1.5 rounded-md border border-gray-200 shadow-inner select-none tracking-wider italic">
              {captcha}
            </span>
            
            <button 
              type="button" 
              onClick={generateCaptcha} 
              className="text-blue-500 hover:text-blue-700 transition duration-300 ease-in-out transform hover:rotate-180"
              title="Perbarui Captcha"
            >
              <FaSyncAlt size={16}/>
            </button>
          </div>

          <input 
            {...register('captchaInput', { required: true })} 
            placeholder="Masukkan captcha" 
            className={`w-full p-2.5 border rounded-lg focus:ring-1 focus:ring-blue-400 outline-none border-gray-300`} 
          />
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition duration-300 shadow-md">Register</button>
      </form>
    </AuthFormWrapper>
  );
};

export default RegisterPage;