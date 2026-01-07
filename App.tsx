
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { GameType, MathQuestion } from './types';
import { VIETNAMESE_ALPHABET, MATH_QUESTIONS, SPELLING_LEVELS } from './constants';
import { speak, stopSpeaking } from './services/geminiService';
import { saveUserProgress, getUserProgress, getLeaderboard } from './services/firebaseService';

const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const generateRandomMath = (id: number): MathQuestion => {
  const types: ('addition' | 'comparison' | 'logic')[] = ['addition', 'comparison', 'logic'];
  const type = types[Math.floor(Math.random() * types.length)];
  const a = Math.floor(Math.random() * 6);
  const b = Math.floor(Math.random() * 5);
  
  if (type === 'addition') {
    const isPlus = Math.random() > 0.3;
    const finalAnswer = isPlus ? a + b : a - Math.min(a, b);
    const content = isPlus ? `${a} cộng ${b} bằng mấy?` : `${a} trừ ${Math.min(a, b)} bằng mấy?`;
    return {
      id: `dyn-${id}`,
      type: 'addition',
      content,
      options: shuffleArray(Array.from(new Set([finalAnswer, finalAnswer + 1, finalAnswer + 2, Math.max(0, finalAnswer - 1)])).slice(0, 4)),
      answer: finalAnswer,
      explanation: `Đúng rồi, kết quả là ${finalAnswer}!`
    };
  } else if (type === 'comparison') {
    const isGreater = Math.random() > 0.5;
    const content = isGreater ? `Số nào LỚN hơn: ${a} hay ${b}?` : `Số nào BÉ hơn: ${a} hay ${b}?`;
    const answer = isGreater ? Math.max(a, b) : Math.min(a, b);
    return {
      id: `dyn-${id}`,
      type: 'comparison',
      content,
      options: shuffleArray([a, b, a + 1, b + 1]).slice(0, 2),
      answer,
      explanation: `Chính xác, số ${answer} là câu trả lời đúng!`
    };
  } else {
    const num = Math.floor(Math.random() * 8) + 1;
    return {
      id: `dyn-${id}`,
      type: 'logic',
      content: `Số nào đứng ngay sau số ${num}?`,
      options: [num - 1, num + 1, num + 2, 0].filter(n => n >= 0).slice(0, 4),
      answer: num + 1,
      explanation: `Giỏi quá, số ${num + 1} đứng sau số ${num}!`
    };
  }
};

const MathIcon = () => <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v20M2 12h20"/><circle cx="12" cy="12" r="10"/></svg>;
const AbcIcon = () => <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 20h4L12 4M20 20h-4L12 4M12 4v16M8 12h8"/></svg>;
const PuzzleIcon = () => <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11.75 3.5c1.4-1.4 3.7-1.4 5.1 0 1.4 1.4 1.4 3.7 0 5.1M11.75 3.5l-3.2 3.2M11.75 3.5c-1.4 1.4-3.7 1.4-5.1 0-1.4-1.4-1.4-3.7 0-5.1M3.5 11.75c-1.4-1.4-1.4-3.7 0-5.1 1.4-1.4 3.7-1.4 5.1 0l3.2 3.2M3.5 11.75l3.2 3.2M3.5 11.75c1.4 1.4 1.4 3.7 0 5.1-1.4 1.4-3.7 1.4-5.1 0M20.5 11.75c1.4 1.4 1.4 3.7 0 5.1-1.4 1.4-3.7 1.4-5.1 0l-3.2-3.2M20.5 11.75l-3.2-3.2M20.5 11.75c-1.4-1.4-1.4-3.7 0-5.1 1.4-1.4 3.7-1.4 5.1 0"/></svg>;
const HomeIcon = () => <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const SpeakerIcon = () => <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>;

const App: React.FC = () => {
  const [userName, setUserName] = useState<string>(localStorage.getItem('kidu_name') || '');
  const [stars, setStars] = useState(0);
  const [currentPage, setCurrentPage] = useState<GameType>(GameType.HOME);
  const [currentMathIndex, setCurrentMathIndex] = useState(0);
  const [currentSpellingIndex, setCurrentSpellingIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [mathSessionQuestions, setMathSessionQuestions] = useState<MathQuestion[]>(MATH_QUESTIONS);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showNameInput, setShowNameInput] = useState(!userName);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  // Tải dữ liệu từ Firebase khi khởi động
  useEffect(() => {
    if (userName) {
      getUserProgress(userName).then(s => setStars(s));
      getLeaderboard().then(l => setLeaderboard(l));
    }
  }, [userName]);

  // Tự động lưu mỗi khi tăng sao
  useEffect(() => {
    if (userName && stars > 0) {
      saveUserProgress(userName, stars);
    }
  }, [stars, userName]);

  const triggerSpeak = useCallback(async (text: string) => await speak(text), []);

  useEffect(() => {
    if (isTransitioning || showNameInput) return;
    if (currentPage === GameType.MATH) triggerSpeak(mathSessionQuestions[currentMathIndex].content);
    else if (currentPage === GameType.SPELLING) triggerSpeak("Bé ơi, nhìn hình và chọn chữ cái còn thiếu nhé!");
    else if (currentPage === GameType.HOME) stopSpeaking();
  }, [currentMathIndex, currentSpellingIndex, currentPage, mathSessionQuestions, triggerSpeak, isTransitioning, showNameInput]);

  const mathOptions = useMemo(() => currentPage === GameType.MATH ? shuffleArray(mathSessionQuestions[currentMathIndex].options) : [], [currentMathIndex, currentPage, mathSessionQuestions]);
  const spellingOptions = useMemo(() => currentPage === GameType.SPELLING ? shuffleArray(SPELLING_LEVELS[currentSpellingIndex].options) : [], [currentSpellingIndex, currentPage]);

  const handleCorrect = async (msg: string) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setStars(prev => prev + 10);
    setFeedback("Tuyệt vời! Bé giỏi quá! 🌟");
    await triggerSpeak(msg);
    setFeedback(null);
    if (currentPage === GameType.MATH) {
      if (currentMathIndex === mathSessionQuestions.length - 1) {
          setMathSessionQuestions(prev => [...prev, generateRandomMath(mathSessionQuestions.length)]);
      }
      setCurrentMathIndex(prev => prev + 1);
    } else if (currentPage === GameType.SPELLING) {
      setCurrentSpellingIndex(prev => (prev + 1) % SPELLING_LEVELS.length);
    }
    setIsTransitioning(false);
  };

  const handleIncorrect = async () => {
    if (isTransitioning) return;
    setFeedback("Thử lại nhé bé yêu! 🌈");
    await triggerSpeak("Bé thử lại một lần nữa xem nào!");
    setFeedback(null);
  };

  if (showNameInput) {
    return (
      <div className="fixed inset-0 bg-yellow-400 flex items-center justify-center p-6 z-[100]">
        <div className="bg-white p-8 rounded-[40px] shadow-2xl w-full max-w-md text-center space-y-6">
          <h2 className="text-4xl font-black text-pink-600">Chào bé yêu! 🌈</h2>
          <p className="text-blue-800 font-bold">Bé tên là gì nhỉ?</p>
          <input 
            type="text" 
            placeholder="Nhập tên bé..." 
            className="w-full p-5 text-2xl rounded-3xl border-4 border-yellow-100 focus:border-pink-300 outline-none text-center font-black"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const val = (e.target as HTMLInputElement).value.trim();
                if (val) {
                  setUserName(val);
                  localStorage.setItem('kidu_name', val);
                  setShowNameInput(false);
                  triggerSpeak(`Chào mừng ${val} đến với Kí Đu!`);
                }
              }
            }}
          />
          <button 
            onClick={() => {
              const input = document.querySelector('input') as HTMLInputElement;
              if (input.value.trim()) {
                setUserName(input.value.trim());
                localStorage.setItem('kidu_name', input.value.trim());
                setShowNameInput(false);
                triggerSpeak(`Chào mừng ${input.value.trim()} đến với Kí Đu!`);
              }
            }}
            className="w-full bg-pink-500 text-white p-5 rounded-3xl text-2xl font-black shadow-lg hover:bg-pink-600 transition-all active:scale-95"
          >
            BẮT ĐẦU HỌC 🚀
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-28 bg-[#FFFBEB]">
      {/* HUD: Điểm và Tên */}
      <div className="fixed top-4 left-4 right-4 flex justify-between items-center z-50">
        <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-2xl shadow-md border-2 border-pink-100 flex items-center space-x-2">
           <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center text-lg">👶</div>
           <span className="font-black text-pink-600 truncate max-w-[100px]">{userName}</span>
        </div>
        <div className="bg-amber-400 px-4 py-2 rounded-2xl shadow-md border-b-4 border-amber-600 flex items-center space-x-2">
           <span className="text-lg">⭐</span>
           <span className="font-black text-white">{stars}</span>
        </div>
      </div>

      <main className="relative z-10 pt-20">
        {currentPage === GameType.HOME && (
          <div className="flex flex-col items-center justify-center px-4 space-y-6 animate-in fade-in duration-500 pb-10">
            <h1 className="text-6xl font-black text-pink-600 drop-shadow-lg tracking-tight">KIDU 🌈</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-lg">
              <button onClick={() => setCurrentPage(GameType.MATH)} className="bg-white p-6 rounded-[35px] shadow-[0_8px_0_0_#fed7aa] border-2 border-orange-50 flex flex-col items-center space-y-2 active:translate-y-1 active:shadow-none">
                <div className="bg-orange-100 p-4 rounded-full text-orange-600"><MathIcon /></div>
                <span className="text-xl font-black text-orange-700">Toán Tư Duy</span>
              </button>
              <button onClick={() => { setCurrentPage(GameType.VIETNAMESE); triggerSpeak("Học chữ cái thôi nào!"); }} className="bg-white p-6 rounded-[35px] shadow-[0_8px_0_0_#bfdbfe] border-2 border-blue-50 flex flex-col items-center space-y-2 active:translate-y-1 active:shadow-none">
                <div className="bg-blue-100 p-4 rounded-full text-blue-600"><AbcIcon /></div>
                <span className="text-xl font-black text-blue-700">Chữ Cái</span>
              </button>
              <button onClick={() => setCurrentPage(GameType.SPELLING)} className="bg-white p-6 rounded-[35px] shadow-[0_8px_0_0_#bbf7d0] border-2 border-green-50 flex flex-col items-center space-y-2 active:translate-y-1 active:shadow-none sm:col-span-2">
                <div className="bg-green-100 p-4 rounded-full text-green-600"><PuzzleIcon /></div>
                <span className="text-xl font-black text-green-700">Trò Chơi Ghép Chữ</span>
              </button>
            </div>
            
            {/* Leaderboard */}
            <div className="w-full max-w-md bg-white/50 p-6 rounded-[40px] border-2 border-white/80">
               <h3 className="text-center font-black text-blue-800 mb-4 flex items-center justify-center space-x-2">
                 <span>🏆</span> <span>BẢNG VÀNG CỦA BÉ</span>
               </h3>
               <div className="space-y-2">
                  {leaderboard.length > 0 ? leaderboard.map((player, i) => (
                    <div key={i} className="flex justify-between items-center bg-white p-3 rounded-2xl shadow-sm">
                      <div className="flex items-center space-x-3">
                        <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-black text-white ${i === 0 ? 'bg-yellow-500' : 'bg-slate-300'}`}>{i+1}</span>
                        <span className="font-bold text-slate-700">{player.name}</span>
                      </div>
                      <span className="font-black text-amber-500">{player.stars} ⭐</span>
                    </div>
                  )) : <p className="text-center text-slate-400 text-sm font-bold">Bé hãy bắt đầu học để có tên trên bảng vàng nhé!</p>}
               </div>
            </div>
          </div>
        )}

        {currentPage === GameType.MATH && (
          <div className="p-4 max-w-lg mx-auto space-y-4">
             <div className="bg-white p-8 rounded-[45px] shadow-2xl border-b-[12px] border-orange-100 text-center space-y-6 relative">
                <button onClick={() => triggerSpeak(mathSessionQuestions[currentMathIndex].content)} className="absolute top-4 right-4 p-3 bg-orange-50 text-orange-600 rounded-full active:scale-90"><SpeakerIcon /></button>
                <h2 className="text-2xl font-extrabold text-slate-800 pt-4 leading-tight">{mathSessionQuestions[currentMathIndex].content}</h2>
                <div className="text-6xl py-6 bg-orange-50 rounded-[35px] h-32 flex items-center justify-center">{mathSessionQuestions[currentMathIndex].image || '🔢'}</div>
                <div className="grid grid-cols-2 gap-4">
                  {mathOptions.map((opt, i) => (
                    <button key={i} onClick={() => opt === mathSessionQuestions[currentMathIndex].answer ? handleCorrect(mathSessionQuestions[currentMathIndex].explanation) : handleIncorrect()} className="py-5 text-4xl font-black bg-slate-50 rounded-3xl border-4 border-slate-100 text-slate-700 hover:bg-orange-500 hover:text-white transition-all active:translate-y-1">{opt}</button>
                  ))}
                </div>
             </div>
          </div>
        )}

        {currentPage === GameType.VIETNAMESE && (
          <div className="p-4 max-w-lg mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4 h-[70vh] overflow-y-auto scrollbar-hide pb-10">
            {VIETNAMESE_ALPHABET.map((item, idx) => (
              <button key={idx} onClick={() => { triggerSpeak(item.audioText); setStars(s => s + 5); }} className="bg-white p-4 rounded-[30px] shadow-lg border-b-4 border-blue-100 flex flex-col items-center space-y-2 active:scale-95">
                <span className="text-5xl font-black text-blue-600">{item.char}</span>
                <img src={item.image} className="w-16 h-16 rounded-xl object-cover border" />
                <span className="text-sm font-bold text-slate-600">{item.word}</span>
              </button>
            ))}
          </div>
        )}

        {currentPage === GameType.SPELLING && (
          <div className="p-4 max-w-lg mx-auto">
             <div className="bg-white p-8 rounded-[45px] shadow-2xl border-b-[12px] border-green-100 text-center space-y-6 relative">
                <button onClick={() => triggerSpeak(`Ghép vần bé ơi!`)} className="absolute top-4 right-4 p-3 bg-green-50 text-green-600 rounded-full"><SpeakerIcon /></button>
                <div className="w-32 h-32 mx-auto rounded-[30px] overflow-hidden border-4 border-green-50"><img src={SPELLING_LEVELS[currentSpellingIndex].image} className="w-full h-full object-cover" /></div>
                <div className="flex justify-center space-x-3">
                  {SPELLING_LEVELS[currentSpellingIndex].word.split('').map((char, idx) => (
                    <div key={idx} className={`w-12 h-16 rounded-2xl flex items-center justify-center text-3xl font-black border-2 ${SPELLING_LEVELS[currentSpellingIndex].missingIndices.includes(idx) ? 'bg-green-50 border-dashed border-green-300' : 'bg-white border-slate-100'}`}>
                      {SPELLING_LEVELS[currentSpellingIndex].missingIndices.includes(idx) ? '?' : char}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {spellingOptions.map((opt, i) => (
                    <button key={i} onClick={() => opt === SPELLING_LEVELS[currentSpellingIndex].word[SPELLING_LEVELS[currentSpellingIndex].missingIndices[0]] ? handleCorrect(`Đúng rồi!`) : handleIncorrect()} className="py-5 text-4xl font-black bg-white rounded-3xl border-4 border-green-100 text-green-600 hover:bg-green-600 hover:text-white transition-all">{opt}</button>
                  ))}
                </div>
             </div>
          </div>
        )}
      </main>

      {feedback && (
        <div className="fixed inset-0 flex items-center justify-center z-[110] pointer-events-none p-4">
          <div className="bg-white px-8 py-5 rounded-[40px] shadow-2xl border-4 border-pink-400 bounce-in">
            <span className="text-2xl font-black text-pink-600 text-center block">{feedback}</span>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t-2 border-pink-50 px-6 py-4 flex justify-around items-center z-[90] rounded-t-[40px] shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <button onClick={() => setCurrentPage(GameType.HOME)} className={`flex flex-col items-center space-y-1 transition-all ${currentPage === GameType.HOME ? 'text-pink-600 scale-110' : 'text-slate-400 opacity-60'}`}>
          <HomeIcon /><span className="text-[10px] font-black uppercase">Trang chủ</span>
        </button>
        <button onClick={() => setCurrentPage(GameType.MATH)} className={`flex flex-col items-center space-y-1 transition-all ${currentPage === GameType.MATH ? 'text-orange-600 scale-110' : 'text-slate-400 opacity-60'}`}>
          <MathIcon /><span className="text-[10px] font-black uppercase">Toán học</span>
        </button>
        <button onClick={() => setCurrentPage(GameType.VIETNAMESE)} className={`flex flex-col items-center space-y-1 transition-all ${currentPage === GameType.VIETNAMESE ? 'text-blue-600 scale-110' : 'text-slate-400 opacity-60'}`}>
          <AbcIcon /><span className="text-[10px] font-black uppercase">Chữ cái</span>
        </button>
        <button onClick={() => setCurrentPage(GameType.SPELLING)} className={`flex flex-col items-center space-y-1 transition-all ${currentPage === GameType.SPELLING ? 'text-green-600 scale-110' : 'text-slate-400 opacity-60'}`}>
          <PuzzleIcon /><span className="text-[10px] font-black uppercase">Ghép vần</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
