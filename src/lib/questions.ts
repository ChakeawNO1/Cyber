// รวมโจทย์ทั้งหมดไว้ที่นี่ เพื่อให้เรียกใช้ได้ง่าย
export type QuestionType = 'CRYPTO' | 'AUTH' | 'ACCESS';

export interface Question {
  id: string;
  category: QuestionType;
  subType: string; // เช่น 'Caesar', 'Hash', 'PIN', 'Location'
  title: string;
  description: string;
  hint: string;
  answer: string | string[]; // รองรับคำตอบหลายแบบ
  meta?: any; // ข้อมูลเสริม เช่น พิกัด GPS หรือ Link รูปภาพ
}

export const QUESTIONS: Question[] = [
  // --- STAGE 1: CRYPTOGRAPHY (สุ่ม 3 แบบ) ---
  {
    id: 'c1',
    category: 'CRYPTO',
    subType: 'Symmetric (Caesar Cipher)',
    title: 'ปริศนาแห่งลานย่าโม',
    description: 'ข้อความนี้ถูกเข้ารหัสโดยการเลื่อนตัวอักษร ตามจำนวน "ประตู" ของเมืองโคราช (Shift = 4): "WXY_Pwmv"',
    hint: 'ลองเลื่อนตัวอักษรกลับหลังดูสิ (SUT_xxxx)',
    answer: 'SUT_Larn'
  },
  {
    id: 'c2',
    category: 'CRYPTO',
    subType: 'Hash Function (MD5)',
    title: 'รหัสลับหอพัก',
    description: 'จงหาชื่อหอพักชาย (เก่า) ที่ตรงกับ MD5 Hash นี้: "6c9d092c42261058204b6b6378411a7c" (ตอบเป็นภาษาอังกฤษตัวพิมพ์เล็ก)',
    hint: 'หอพักที่ชื่อขึ้นต้นด้วย S และลงท้ายด้วย 15 (suranives15)',
    answer: 'suranives15'
  },
  {
    id: 'c3',
    category: 'CRYPTO',
    subType: 'Encoding (Base64)',
    title: 'ความลับใน Source Code',
    description: 'ข้อความนี้ซ่อนอยู่ใน Comment ของเว็บทะเบียน: "U1VUX0VzdGFibGlzaGVkXzI1MzM="',
    hint: 'ถอดรหัส Base64 จะได้ปีที่ก่อตั้ง มทส.',
    answer: 'SUT_Established_2533'
  },

  // --- STAGE 2: AUTHENTICATION (สุ่ม 3 แบบ) ---
  {
    id: 'a1',
    category: 'AUTH',
    subType: 'Knowledge-based (PIN)',
    title: 'รหัสผ่านคือประวัติศาสตร์',
    description: 'กรุณากรอก PIN 4 หลัก: ปี พ.ศ. ที่สมเด็จพระเทพฯ เสด็จฯ มาวางศิลาฤกษ์ มทส.',
    hint: 'พ.ศ. 2533',
    answer: '2533'
  },
  {
    id: 'a2',
    category: 'AUTH',
    subType: 'Location-based (GPS)',
    title: 'ยืนยันตัวตนด้วยตำแหน่ง',
    description: 'ระบบจะปลดล็อกเมื่อคุณยืนยันพิกัด Latitude, Longitude ของ "อาคารเรียนรวม 1 (Classroom Building 1)" เท่านั้น',
    hint: 'ประมาณ 14.8xxx, 102.0xxx (หาใน Google Maps)',
    answer: '14.87', // เช็คแค่ทศนิยม 2 ตำแหน่งพอ
    meta: { lat: 14.87, lng: 102.01 } 
  },
  {
    id: 'a3',
    category: 'AUTH',
    subType: 'Multifactor (OTP)',
    title: 'รหัสลับรถเมล์ไฟฟ้า',
    description: 'OTP คือหมายเลขข้างรถเมล์ไฟฟ้า EV สีส้มคันแรกที่คุณเห็นในมหาลัย (สมมติ: 111)',
    hint: 'เลขตองหนึ่ง',
    answer: '111'
  },

  // --- STAGE 3: AUTHORIZATION (สุ่ม 3 แบบ) ---
  {
    id: 'z1',
    category: 'ACCESS',
    subType: 'Role-Based (RBAC)',
    title: 'เลื่อนขั้นเป็นผู้ดูแล',
    description: 'คุณกำลังเข้าสู่ระบบในฐานะ "Student" จงเปลี่ยนสถานะตัวเองเป็น "Registrar" เพื่อเข้าถึงข้อมูลเกรด',
    hint: 'แก้ไข Cookie: user_role',
    answer: 'registrar'
  },
  {
    id: 'z2',
    category: 'ACCESS',
    subType: 'Attribute-Based (ABAC)',
    title: 'สิทธิ์เฉพาะสาขาวิชา',
    description: 'ระบบอนุญาตให้เฉพาะนักสาขา "CPE" เข้าใช้งานได้เท่านั้น',
    hint: 'ต้องเพิ่ม Custom Header หรือ Cookie: department=CPE',
    answer: 'CPE'
  },
  {
    id: 'z3',
    category: 'ACCESS',
    subType: 'Time-Based (Rule)',
    title: 'เวลาทำการ',
    description: 'ระบบ Admin เปิดให้เข้าใช้งานได้เฉพาะเวลา "Midnight" (00:00) เท่านั้น',
    hint: 'หลอก Server ว่าตอนนี้เที่ยงคืน โดยส่ง Header "X-System-Time: 00:00"',
    answer: '00:00'
  }
];