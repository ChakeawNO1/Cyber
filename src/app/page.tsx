'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Home() {
  const [text, setText] = useState('LOADING SECURITY PROTOCOLS...');
  
  // Effect พิมพ์ข้อความทีละตัว (Typewriter Effect)
  useEffect(() => {
    const fullText = "MISSION: SUT REGISTRY RECOVERY (V.2026)";
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-green-500 p-10 font-mono relative overflow-hidden">
      
      {/* Background Matrix Rain (ตกแต่ง) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://media.giphy.com/media/U3qYN8S0j3bpK/giphy.gif')] bg-cover"></div>

      <div className="z-10 max-w-4xl w-full border border-green-800 bg-gray-900/90 p-10 rounded-xl shadow-[0_0_50px_rgba(0,255,0,0.2)] backdrop-blur-sm">
        
        <div className="flex justify-between items-end border-b border-green-900 pb-4 mb-6">
          <h1 className="text-2xl md:text-4xl font-bold glitch-text min-h-[50px]">
            {text}<span className="animate-pulse">_</span>
          </h1>
          <span className="text-xs bg-green-900 text-white px-2 py-1 rounded hidden md:block">
            SECURE CONNECTION
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 space-y-4">
            <p className="text-lg text-white">
              <span className="text-green-400 font-bold">[INCOMING TRANSMISSION]</span><br/>
              ระบบทะเบียน SUT ถูกล็อก! เราตรวจพบอัลกอริทึมการป้องกันแบบสุ่ม (Randomized Security) 
              คุณคือความหวังเดียวที่จะกู้คืนระบบกลับมา
            </p>
            <div className="bg-black/50 p-4 rounded border border-green-900 text-sm text-gray-400 space-y-2">
              <p>OBJECTIVES:</p>
              <ul className="list-disc pl-5 space-y-1 text-green-300">
                <li>Stage 1: Cryptography (Decrypt Random Cipher)</li>
                <li>Stage 2: Entity Auth (Bio/Location/PIN)</li>
                <li>Stage 3: Authorization (Privilege Escalation)</li>
              </ul>
            </div>
          </div>

          <div className="border border-green-800 bg-black p-4 rounded flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-xs text-gray-500 uppercase tracking-widest">System Status</p>
            <p className="text-xl font-bold text-red-500 animate-pulse">COMPROMISED</p>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link 
            href="/stage1" 
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-black transition-all duration-200 bg-green-600 font-lg rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600 hover:bg-green-500 hover:scale-105"
          >
            INITIALIZE HACK SEQUENCE
            <svg className="w-5 h-5 ml-2 -mr-1 transition-transform group-hover:translate-x-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
          </Link>
          <p className="mt-4 text-xs text-gray-600">
            WARNING: Unauthorized access is a crime under Computer Crime Act B.E. 2560
          </p>
        </div>
      </div>
    </main>
  );
}