import Link from 'next/link';

export default function Success() {
  return (
    <main className="min-h-screen bg-black text-green-400 font-mono flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Matrix Effect (Fake) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      <div className="z-10 max-w-3xl w-full border-2 border-green-500 bg-gray-900/95 p-10 rounded-xl shadow-[0_0_50px_rgba(0,255,0,0.4)] text-center">
        
        {/* Success Icon */}
        <div className="mb-8 flex justify-center">
          <div className="h-28 w-28 rounded-full border-4 border-green-500 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,0,0.5)]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h1 className="text-5xl font-bold mb-4 tracking-wider text-white drop-shadow-[0_0_10px_rgba(0,255,0,0.8)]">
          MISSION ACCOMPLISHED
        </h1>
        
        <p className="text-xl text-green-300 mb-10">
          Root access obtained. SUT database restored.
        </p>

        {/* The Flag */}
        <div className="bg-black border-2 border-green-600 p-6 rounded-lg mb-10 mx-auto max-w-xl transform hover:scale-105 transition-transform duration-300">
          <p className="text-gray-400 text-xs mb-2 uppercase tracking-[0.3em]">Capture The Flag Reward</p>
          <code className="text-3xl font-bold text-white select-all cursor-pointer">
            CPE{"{"}SUT_SECURED_2026{"}"}
          </code>
        </div>

        {/* Credits */}
        <div className="border-t border-gray-700 pt-6">
          <p className="mb-4 font-bold text-white text-lg">OPERATIVES (GROUP MEMBERS)</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left px-10">
            {/* อย่าลืมแก้ชื่อเพื่อนตรงนี้ !! */}
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>1. นาย ก. (65xxxxxxxx) - Cryptography</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>2. นาย ข. (65xxxxxxxx) - Authentication</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>3. นาย ค. (65xxxxxxxx) - Authorization</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>4. นาย ง. (65xxxxxxxx) - System Architect</span>
            </div>
          </div>
        </div>

        <Link 
          href="/" 
          className="mt-12 inline-block px-10 py-4 bg-green-700 text-black font-bold text-lg rounded hover:bg-green-600 transition-all shadow-[0_0_15px_rgba(0,255,0,0.3)]"
        >
          RETURN TO HOME
        </Link>
      </div>
    </main>
  );
}