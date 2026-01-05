import { NextResponse } from 'next/server';
import { QUESTIONS } from '@/lib/questions';

export async function GET() {
  const authQuestions = QUESTIONS.filter(q => q.category === 'AUTH');
  const randomQ = authQuestions[Math.floor(Math.random() * authQuestions.length)];
  const { answer, ...publicData } = randomQ;
  return NextResponse.json({ question: publicData });
}

export async function POST(request: Request) {
  const { questionId, answer } = await request.json();
  const problem = QUESTIONS.find(q => q.id === questionId);
  
  if (!problem) return NextResponse.json({ success: false });

  // กรณีเช็ค Location (Lat,Long)
  if (problem.subType.includes('Location')) {
    const [lat, lng] = answer.split(',').map((s:string) => parseFloat(s));
    // ให้ error ได้นิดหน่อย (0.01)
    if (Math.abs(lat - problem.meta.lat) < 0.01) {
      return NextResponse.json({ success: true });
    }
  } 
  // กรณีเช็ค PIN หรือ MFA
  else if (answer === problem.answer) {
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ success: false }, { status: 401 });
}