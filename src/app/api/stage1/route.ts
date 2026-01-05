import { NextResponse } from 'next/server';
import { QUESTIONS } from '@/lib/questions';

export async function GET() {
  // สุ่มโจทย์ Crypto จากไฟล์กลาง
  const cryptoQuestions = QUESTIONS.filter(q => q.category === 'CRYPTO');
  const randomQ = cryptoQuestions[Math.floor(Math.random() * cryptoQuestions.length)];
  
  // ส่งไปแค่คำถาม (อย่าส่งเฉลย answer ไป)
  const { answer, ...publicData } = randomQ;
  return NextResponse.json({ question: publicData });
}

export async function POST(request: Request) {
  const { questionId, answer } = await request.json();
  const problem = QUESTIONS.find(q => q.id === questionId);

  // ตรวจคำตอบ (Server Side Check)
  if (problem && problem.answer.toString().toLowerCase() === answer.toLowerCase().trim()) {
    return NextResponse.json({ success: true });
  }
  return NextResponse.json({ success: false }, { status: 400 });
}