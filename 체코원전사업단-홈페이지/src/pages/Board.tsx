import React, { useState, useRef, useEffect } from 'react';
import { Download, Upload, Image as ImageIcon, Send, Lock } from 'lucide-react';
import bgImage from '../assets/images/about_nuclear_bg_1782932813310.jpg';
import InteractiveRadiation from '../components/InteractiveRadiation';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwM2qRosGdUsiY6P0oVb-gVs_E7RcTs_GwYZps7MMqZDEkFZfZmfYH42hiw-ELqTUxW/exec';

interface Post {
  id: string;
  affiliation: string;
  name: string;
  content: string;
  fileName?: string;
  fileUrl?: string;
  isImage?: boolean;
  date: string;
}

export default function Board() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    affiliation: '',
    name: '',
    password: '',
    content: ''
  });
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${SCRIPT_URL}?action=get_board`);
      const json = await response.json();
      if (json.result === 'success') {
        setPosts(json.data.map((item: any) => ({
          ...item,
          date: item.date ? item.date.split('T')[0] : ''
        })));
      }
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        alert('파일 크기는 10MB 이하여야 합니다.');
        return;
      }
      setSelectedFile(file);
    }
  };

  const getBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        let encoded = reader.result?.toString().replace(/^data:(.*,)?/, '') || '';
        if ((encoded.length % 4) > 0) {
          encoded += '='.repeat(4 - (encoded.length % 4));
        }
        resolve(encoded);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password.length !== 4 || isNaN(Number(formData.password))) {
      alert('비밀번호는 4자리 숫자여야 합니다.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      let fileBase64 = '';
      let fileMimeType = '';
      let fileName = '';
      
      if (selectedFile) {
        fileBase64 = await getBase64(selectedFile);
        fileMimeType = selectedFile.type;
        fileName = selectedFile.name;
      }

      const payload = {
        action: 'post_board',
        affiliation: formData.affiliation,
        name: formData.name,
        password: formData.password,
        content: formData.content,
        fileBase64,
        fileMimeType,
        fileName
      };

      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      const json = await response.json();

      if (json.result === 'success') {
        alert('게시글이 성공적으로 등록되었습니다.');
        setFormData({ affiliation: '', name: '', password: '', content: '' });
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        fetchPosts(); // Refresh posts
      } else {
        alert('게시글 등록에 실패했습니다. 다시 시도해주세요.');
      }
    } catch (error) {
      console.error('Failed to submit post:', error);
      alert('게시글 등록 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div 
      className="flex-1 flex flex-col min-h-screen bg-cover bg-center animate-[pan-bg_60s_linear_infinite] relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <InteractiveRadiation />
      
      {/* Light overlay for readability */}
      <div className="absolute inset-0 bg-khnp-bg/80 pointer-events-none"></div>

      <div className="relative z-10 flex-1 flex flex-col pb-20">
        {/* Page Header */}
        <div className="border-b-2 border-khnp-ink py-16 px-4 md:px-16 bg-white/50 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-black text-khnp-ink mb-4 tracking-tight drop-shadow-sm">자유 게시판</h1>
            <p className="font-sans text-khnp-ink/80 text-lg font-bold bg-white/60 inline-block px-4 py-1 rounded-full">
              자유롭게 글을 남기고 자료를 공유해주세요.
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto w-full px-4 md:px-8 mt-12 space-y-12">
          
          {/* Write Form */}
          <section className="bg-white/95 backdrop-blur-md rounded-2xl border-4 border-khnp-accent p-6 md:p-8 shadow-xl">
            <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
              <Send className="w-6 h-6 text-khnp-accent" />
              게시글 작성
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">소속</label>
                  <input
                    type="text"
                    name="affiliation"
                    value={formData.affiliation}
                    onChange={handleInputChange}
                    required
                    placeholder="예: 한수원 본사"
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-khnp-accent focus:ring-0 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">이름</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="이름 입력"
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-khnp-accent focus:ring-0 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-1">
                    <Lock className="w-4 h-4" /> 비밀번호 (수정/삭제용)
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    maxLength={4}
                    pattern="\d{4}"
                    placeholder="숫자 4자리"
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-khnp-accent focus:ring-0 transition-colors"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">내용</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  placeholder="내용을 입력하세요..."
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-khnp-accent focus:ring-0 transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-1">
                  <Upload className="w-4 h-4" /> 첨부파일 (10MB 이하)
                </label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  ref={fileInputRef}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-khnp-accent/10 file:text-khnp-accent hover:file:bg-khnp-accent/20 cursor-pointer"
                />
              </div>
              
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-khnp-accent hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? '등록 중...' : '게시물 등록'}
                </button>
              </div>
            </form>
          </section>

          {/* Posts List */}
          <section className="space-y-6">
            <h3 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
              최신 글
              {isLoading && <span className="text-sm font-normal text-gray-500 animate-pulse">(불러오는 중...)</span>}
            </h3>
            
            {!isLoading && posts.length === 0 && (
              <div className="bg-white rounded-2xl border-2 border-gray-100 p-12 text-center text-gray-500">
                등록된 게시글이 없습니다. 첫 게시글을 작성해보세요!
              </div>
            )}
            
            {posts.map(post => (
              <div key={post.id} className="bg-white rounded-2xl border-2 border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-lg">{post.name} <span className="text-sm font-normal text-gray-500 ml-2">{post.affiliation}</span></h4>
                    <p className="text-xs text-gray-400 mt-1">{post.date}</p>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4 whitespace-pre-wrap leading-relaxed">{post.content}</p>
                
                {post.fileUrl && (
                  <div className="mt-4 border-t border-gray-100 pt-4">
                    {post.isImage && (
                      <div className="mb-4 rounded-xl overflow-hidden border border-gray-200">
                        <img src={post.fileUrl} alt="첨부 이미지" className="max-h-96 w-auto object-contain" />
                      </div>
                    )}
                    <a 
                      href={post.fileUrl} 
                      download={post.fileName}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium transition-colors"
                    >
                      {post.isImage ? <ImageIcon className="w-4 h-4 text-khnp-accent" /> : <Download className="w-4 h-4 text-khnp-accent" />}
                      {post.fileName} 다운로드
                    </a>
                  </div>
                )}
              </div>
            ))}
          </section>
          
        </div>
      </div>
    </div>
  );
}
