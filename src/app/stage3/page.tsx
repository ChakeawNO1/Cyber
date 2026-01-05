'use client';
import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

export default function Stage3() {
  const router = useRouter();
  const [question, setQuestion] = useState<any>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true); // ✅ เพิ่ม loading state

  useEffect(() => {
    fetch('/api/stage3?action=get_question')
      .then(res => res.json())
      .then(data => {
        if (data && data.question) {
          setQuestion(data.question);
          
          // ✅ ตั้งค่า Cookie หลอกๆ หลังจากได้โจทย์แล้ว (Safe Setup)
          if (data.question.subType.includes('Role')) {
            Cookies.set('user_role', 'student');
          } else if (data.question.subType.includes('Attribute')) {
            Cookies.set('department', 'general');
          }
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const checkAccess = async () => {
    if (!question) return;

    // ยิง Request ไปหา Server
    const res = await fetch('/api/stage3', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId: question.id }),
    });

    const data = await res.json();
    if (data.success) {
      router.push('/success');
    } else {
      setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Access Denied: ${data.message}`]);
    }
  };

  // ✅ ส่วนป้องกัน Error (Safe Guards)
  if (loading) return <div className="min-h-screen bg-black text-red-500 p-10 font-mono">Checking Permissions...</div>;
  if (!question) return <div className="min-h-screen bg-black text-red-500 p-10 font-mono">Error: ไม่พบข้อมูลโจทย์ Stage 3</div>;

  return (
    <div className="min-h-screen bg-black text-red-500 font-mono p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl border border-red-800 bg-gray-900 p-8 rounded shadow-2xl">
        <div className="flex justify-between items-center mb-8 border-b border-red-900 pb-4">
          <h1 className="text-3xl font-bold">ACCESS CONTROL LIST</h1>
          <span className="bg-red-900 text-white text-xs px-2 py-1 rounded">RESTRICTED</span>
        </div>

        <div className="bg-black p-6 mb-6 rounded border border-red-900/50">
          <h2 className="text-xl text-white mb-2">Target: {question?.title}</h2>
          <p className="text-gray-400">{question?.description}</p>
          <div className="mt-4 text-sm text-yellow-500 bg-yellow-900/20 p-2 inline-block rounded">
            💡 Hint: {question?.hint}
          </div>
        </div>

        <button 
          onClick={checkAccess}
          className="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-4 rounded text-xl transition-transform active:scale-95"
        >
          REQUEST ACCESS PERMISSION
        </button>

        {/* Logs Area */}
        <div className="mt-8 font-mono text-sm h-32 overflow-y-auto bg-black p-4 rounded border border-gray-800 text-gray-500">
          <p className="border-b border-gray-800 pb-1 mb-2">SYSTEM LOGS:</p>
          {logs.map((log, i) => <p key={i} className="mb-1 text-red-400">{log}</p>)}
        </div>
      </div>
    </div>
  );
}