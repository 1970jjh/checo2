import React, { useState } from 'react';
import { User, Hash, Mail, LogIn, ShieldCheck } from 'lucide-react';
import bgImage from '../assets/images/about_nuclear_bg_1782932813310.jpg';
import InteractiveRadiation from '../components/InteractiveRadiation';

// 새로운 Apps Script 배포 주소를 이곳에 입력해주세요.
export const AUTH_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwM2qRosGdUsiY6P0oVb-gVs_E7RcTs_GwYZps7MMqZDEkFZfZmfYH42hiw-ELqTUxW/exec';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [formData, setFormData] = useState({ name: '', empId: '', email: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(AUTH_SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify({ action: 'login', ...formData }),
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }
      });
      
      const json = await response.json();

      if (json.result === 'success') {
        sessionStorage.setItem('isAuthenticated', 'true');
        onLogin();
      } else {
        setError(json.message || '인증에 실패했습니다. 입력 정보를 확인해주세요.');
      }
    } catch (err) {
      setError('서버와 통신 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="flex-1 flex flex-col min-h-screen bg-cover bg-center animate-[pan-bg_60s_linear_infinite] relative items-center justify-center p-4"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <InteractiveRadiation />
      
      {/* Light overlay for readability */}
      <div className="absolute inset-0 bg-khnp-bg/80 pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-md p-8 md:p-10 border-4 border-khnp-accent rounded-[2rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl -ml-10 -mb-10 pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-khnp-accent border-2 border-orange-200">
                <ShieldCheck className="w-8 h-8" />
              </div>
            </div>
            
            <h1 className="font-display text-3xl font-black text-center mb-2 text-khnp-ink tracking-tight">임직원 인증</h1>
            <p className="text-center text-gray-500 font-sans font-medium mb-8">안전한 접속을 위해 정보를 입력해주세요.</p>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl text-red-600 text-sm font-bold text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-1">
                  <User className="w-4 h-4" /> 성명
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="예: 홍길동"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-khnp-accent focus:ring-0 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-1">
                  <Hash className="w-4 h-4" /> 사번
                </label>
                <input
                  type="text"
                  name="empId"
                  value={formData.empId}
                  onChange={handleInputChange}
                  required
                  placeholder="사번 입력"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-khnp-accent focus:ring-0 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-1">
                  <Mail className="w-4 h-4" /> 이메일
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="khnp@khnp.co.kr"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-khnp-accent focus:ring-0 transition-colors"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-khnp-accent hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl transition-transform hover:-translate-y-1 flex items-center justify-center gap-2 shadow-lg disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {isLoading ? '인증 중...' : '인증 및 접속하기'} <LogIn className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
