'use client';
import { useRouter } from 'next/navigation';

export default function NotAuthorized() {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-center p-10 rounded-xl shadow-lg">
      <h1 className="text-6xl mb-4">🚫</h1>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Akses Ditolak!</h1>
      <p className="text-gray-600 mb-6">Silakan login terlebih dahulu untuk mengakses halaman ini.</p>
      <button 
        onClick={() => router.push('/auth/login')}
        className="bg-blue-600 text-white px-8 py-2 rounded-full font-bold hover:bg-blue-700"
      >
        Kembali ke Login
      </button>
    </div>
  );
}