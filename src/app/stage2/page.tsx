'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Stage2() {
  const router = useRouter();
  const [question, setQuestion] = useState<any>(null);
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [loading, setLoading] = useState(true); // ✅ เพิ่ม loading state

  useEffect(() => {
    fetch('/api/stage2?action=get_question')
      .then(res => res.json())
      .then(data => {
        if (data && data.question) {
          setQuestion(data.question);
        }
        setLoading(false); // ✅ โหลดเสร็จแล้ว
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question) return;

    // รวมคำตอบ (ถ้าเป็น GPS ต้องรวม Lat,Long)
    const answerPayload = question.subType.includes('Location') 
      ? `${input1},${input2}` 
      : input1;

    const res = await fetch('/api/stage2', {
      method: 'POST',
      body: JSON.stringify({ questionId: question.id, answer: answerPayload }),
    });
    const data = await res.json();
    
    if (data.success) {
      alert('ยืนยันตัวตนสำเร็จ!');
      router.push('/stage3');
    } else {
      alert('ข้อมูลยืนยันตัวตนไม่ถูกต้อง');
    }
  };

  // ✅ ส่วนป้องกัน Error (Safe Guards)
  if (loading) return <div className="min-h-screen bg-gray-900 text-blue-400 p-10 font-mono">Loading Security Protocol...</div>;
  if (!question) return <div className="min-h-screen bg-gray-900 text-red-500 p-10 font-mono">Error: ไม่พบข้อมูลโจทย์ Stage 2</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-blue-400 font-mono flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full border-2 border-blue-500 bg-black p-8 rounded-xl relative shadow-[0_0_20px_rgba(0,100,255,0.3)]">
        <div className="absolute top-0 right-0 bg-blue-500 text-black px-3 py-1 text-sm font-bold">
          SECURE LOGIN
        </div>
        
        {/* ใช้ ?. เพื่อความปลอดภัย */}
        <h2 className="text-xl mb-6 mt-4 text-center text-blue-300">{question?.subType} REQUIRED</h2>
        
        <div className="text-center mb-6">
          <p className="text-white text-lg mb-2">{question?.title}</p>
          <p className="text-sm text-gray-400">{question?.description}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {question?.subType?.includes('Location') ? (
            <div className="flex gap-2">
              <input placeholder="Lat (14.xx)" className="w-1/2 p-3 bg-gray-800 text-white rounded border border-blue-700" value={input1} onChange={e=>setInput1(e.target.value)} />
              <input placeholder="Lng (102.xx)" className="w-1/2 p-3 bg-gray-800 text-white rounded border border-blue-700" value={input2} onChange={e=>setInput2(e.target.value)} />
            </div>
          ) : (
            <input 
              type={question?.subType?.includes('PIN') ? "number" : "text"}
              placeholder="Enter Code"
              className="w-full p-4 bg-gray-800 text-white text-center text-2xl tracking-widest rounded border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={input1}
              onChange={e=>setInput1(e.target.value)}
            />
          )}
          
          <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded transition-all">
            AUTHENTICATE
          </button>
        </form>
      </div>
    </div>
  );
}