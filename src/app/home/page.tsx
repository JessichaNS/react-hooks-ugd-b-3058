"use client";
import { useEffect, useState } from "react"; 
import { useRouter } from "next/navigation";
import React from "react";
import Game1 from "../../components/Game1";

export default function Home() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const session = localStorage.getItem('user_session');
    
    if (!session) {
      router.push('/auth/not-authorized');
    } else {
      setIsAuthorized(true);
    }
  }, [router]);

  if (!isAuthorized) {
    return null; 
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen min-w-screen bg-slate-900">
      <h1 className="text-4xl font-bold mb-4 text-white">Selamat Datang</h1>
      <Game1 />
      <button 
        onClick={() => { 
          localStorage.removeItem('user_session'); 
          router.push('/auth/login'); 
        }}
        className="mt-8 bg-red-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700 transition-colors"
      >
        Logout
      </button>
    </div>
  );
}