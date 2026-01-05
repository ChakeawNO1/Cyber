'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Stage1() {
  const router = useRouter();
  const [question, setQuestion] = useState<any>(null);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(true); // เพิ่มตัวแปรสถานะการโหลด

  useEffect(() => {
    fetch('/api/stage1?action=get_question')
      .then(res => res.json())
      .then(data => {
        console.log("Data received:", data); // เช็คใน Console ว่าได้ข้อมูลมาไหม
        if (data && data.question) {
          setQuestion(data.question);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question) return; // ป้องกันการกด Submit ถ้าไม่มีโจทย์

    const res = await fetch('/api/stage1', {
      method: 'POST',
      body: JSON.stringify({ questionId: question?.id, answer }), // ใช้ ?. ป้องกัน Error
    });
    const data = await res.json();
    if (data.success) {
      alert('ถูกต้อง! ผ่านด่าน 1');
      router.push('/stage2');
    } else {
      alert('คำตอบผิด ลองใหม่นะ');
    }
  };

  // ส่วนแสดงผลตอนโหลด หรือ ตอน Error
  if (loading) return <div className="p-10 text-yellow-500">Loading Question...</div>;
  if (!question) return <div className="p-10 text-red-500">Error: ไม่พบข้อมูลโจทย์ (เช็คไฟล์ src/lib/questions.ts)</div>;

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono flex flex-col items-center justify-center p-6">
      <div className="border border-green-600 p-8 max-w-lg w-full bg-gray-900 rounded-lg">
        <h1 className="text-2xl font-bold mb-4">
          STAGE 1: {question?.subType}
        </h1>
        <p className="mb-4">{question?.title}</p>
        <div className="bg-black p-4 mb-6 border-l-4 border-green-500 text-white">
          {question?.description}
        </div>
        <p className="text-sm text-gray-500 mb-2">HINT: {question?.hint}</p>
        
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input 
            className="flex-1 bg-gray-800 border border-green-700 p-2 text-white rounded"
            placeholder="Type answer..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button type="submit" className="bg-green-700 text-black font-bold px-4 py-2 rounded">
            SUBMIT
          </button>
        </form>
      </div>
    </div>
  );
}