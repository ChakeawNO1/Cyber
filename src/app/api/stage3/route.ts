import { NextResponse } from 'next/server';
import { cookies, headers } from 'next/headers';
import { QUESTIONS } from '@/lib/questions';

export async function GET() {
  const accessQuestions = QUESTIONS.filter(q => q.category === 'ACCESS');
  const randomQ = accessQuestions[Math.floor(Math.random() * accessQuestions.length)];
  const { answer, ...publicData } = randomQ;
  return NextResponse.json({ question: publicData });
}

export async function POST(request: Request) {
  const { questionId } = await request.json();
  const problem = QUESTIONS.find(q => q.id === questionId);
  const cookieStore = await cookies();
  const headersList = await headers();

  if (!problem) return NextResponse.json({ success: false });

  let passed = false;
  let message = '';

  // ตรวจตามประเภทโจทย์ที่สุ่มได้
  if (problem.subType.includes('Role')) {
    // เช็ค Cookie 'user_role'
    const role = cookieStore.get('user_role')?.value;
    if (role === 'registrar') passed = true;
    else message = `Current role is '${role}'. Requires 'registrar'.`;
  } 
  else if (problem.subType.includes('Attribute')) {
    // เช็ค Cookie หรือ Header 'department'
    const dept = cookieStore.get('department')?.value || headersList.get('department');
    if (dept === 'CPE') passed = true;
    else message = `Department is '${dept}'. Requires 'CPE'.`;
  }
  else if (problem.subType.includes('Time')) {
    // เช็ค Header 'X-System-Time' (จำลอง)
    const time = headersList.get('x-system-time');
    if (time === '00:00') passed = true;
    else message = `Server time is not midnight. (Header x-system-time: ${time})`;
  }

  if (passed) return NextResponse.json({ success: true });
  return NextResponse.json({ success: false, message }, { status: 403 });
}