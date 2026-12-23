"use client";
import { useState, useEffect, useRef } from "react";
import { toPng } from 'html-to-image';
import { MdNavigateNext, MdSkipNext, MdVolumeUp, MdVolumeOff, MdShare } from "react-icons/md";
import Image from "next/image";
import { righteous } from '@/app/fonts';
import { genZMaleStory, genZFemaleStory, genAlphaMaleStory, genAlphaFemaleStory } from "@/lib/gameData";

const SHOW_DATA_GIVEAWAY = false;

export default function GameBoard() {
  // 1. GAME SETUP STATE
  const [selectedGen, setSelectedGen] = useState(null); // Step 1: Gen Z or Alpha
  const [demographic, setDemographic] = useState(null); // Step 2: Male or Female
  const [activeStory, setActiveStory] = useState([]);
  
  
  // 2. PLAYER STATS STATE
  const [balance, setBalance] = useState(0);
  const [socialCapital, setSocialCapital] = useState(50);
  const [archetypes, setArchetypes] = useState({ flexer: 0, hustler: 0, stealthSaver: 0, avoider: 0 });
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);

  // 3. SCENE PROGRESSION & ANIMATION STATE
  const [currentSceneId, setCurrentSceneId] = useState("scene_1");
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  
  // Typing Animation State
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const typingTimerRef = useRef(null)

  // --- DERIVED VARIABLES ---
  const currentScene = activeStory.find((s) => s.id === currentSceneId);
  const currentSequenceStep = currentScene?.sequence[currentStepIndex];
  const currentLine = currentSequenceStep?.text[currentLineIndex];
  
  const statName = demographic?.includes("genAlpha") ? "REPUTATION" : "SOCIAL CAPITAL";

  // NEW: Share & Coupon State
  const receiptRef = useRef(null);
  const [isSharing, setIsSharing] = useState(false);

  // Initialize the audio object when the component mounts
  useEffect(() => {
    // We do this in useEffect so it only runs on the client (browser)
    audioRef.current = new Audio('/audio/bg-music.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4; // 40% volume so it doesn't overpower them
  }, []);

  // Handle muting/unmuting when the user clicks the button
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);



  // --- TYPING ANIMATION EFFECT ---
  useEffect(() => {
    if (!currentLine) return;
    
    setIsTyping(true);
    setDisplayedText("");
    let i = 0;
    
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    
    typingTimerRef.current = setInterval(() => {
      i++;
      setDisplayedText(currentLine.slice(0, i));
      if (i >= currentLine.length) {
        setIsTyping(false);
        clearInterval(typingTimerRef.current);
      }
    }, 25); 

    return () => clearInterval(typingTimerRef.current);
  }, [currentLine]);

  // --- HELPER FUNCTIONS ---

  const handleStartGame = (selectedDemographic, storyData, startingBalance) => {
    setDemographic(selectedDemographic);
    setActiveStory(storyData);
    setBalance(startingBalance);
    audioRef.current?.play().catch((err) => console.log("Audio blocked:", err));
  };

  const handleNextAction = () => {
    if (isTyping) {
    navigator;      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      
      setIsTyping(false);
      setDisplayedText(currentLine);
    } else {
      if (currentLineIndex < currentSequenceStep.text.length - 1) {
        setCurrentLineIndex((prev) => prev + 1);
      } else if (currentStepIndex < currentScene.sequence.length - 1) {
        setCurrentStepIndex((prev) => prev + 1);
        setCurrentLineIndex(0);
      }
    }
  };

  const handleOptionClick = (option) => {
    setBalance((prev) => prev + option.balanceChange);
    setSocialCapital((prev) => prev + option.socialCapitalChange);
    
    setArchetypes((prev) => ({
      ...prev,
      [option.archetype]: prev[option.archetype] + 1,
    }));

    setFeedback({
      text: option.feedbackText,
      nextScene: option.nextScene,
      balChange: option.balanceChange,
      socChange: option.socialCapitalChange
    });
  };

  const handleContinueAfterFeedback = () => {
    if (!feedback) return; 
    const next = feedback.nextScene;
    setFeedback(null); 
    setCurrentStepIndex(0); 
    setCurrentLineIndex(0);
    setCurrentSceneId(next); 
  };

  // --- RENDER LOGIC ---

  // STATE 1: BOLD & BEAUTIFUL INTRO SCREEN (Two-Step Selection)
  if (!demographic) {
    return (
      <div className="min-h-[100dvh] w-full bg-neutral-950 text-white flex flex-col items-center justify-center p-6 relative overflow-x-hidden">
        {/* Cinematic ambient background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-green-900/20 z-0" />
        
        <div className="relative z-10 flex flex-col items-center w-full max-w-2xl text-center">
          
          <Image src="/coin-logo.png" width={800} height={800} loading="eager" alt="coin-logo" className="w-40 h-40" /> 
          {/* <div className="w-24 h-24 mb-6 bg-gradient-to-tr from-blue-600 to-green-500 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(37,99,235,0.3)] rotate-3">
             <span className="text-3xl font-black italic">MM</span>
          </div> */}
          
          <h1 className={`${righteous.className} text-5xl md:text-6xl font-black mb-4 tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-600 drop-shadow-[0_0_25px_rgba(250,204,21,0.5)] leading-tight`}>
             Money Map
          </h1>
          <p className="text-md md:text-2xl text-neutral-400 mb-12 font-medium">
            See the patterns behind your money decisions.
          </p>

          {!selectedGen ? (
            // STEP 1: Select Generation
            <div className="w-full animate-fade-in-up">
              <p className="text-sm uppercase tracking-widest text-neutral-500 mb-6 font-semibold">Step 1: Select Your Generation</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                <button 
                  onClick={() => setSelectedGen('genZ')} 
                  className="p-8 bg-neutral-900/80 hover:bg-neutral-800 backdrop-blur-sm rounded-3xl transition-all border border-neutral-800 hover:border-blue-500/50 shadow-xl group"
                >
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">Gen Z</h3>
                  <p className="text-neutral-500">Born 1995 - 2009</p>
                </button>
                <button 
                  onClick={() => setSelectedGen('genAlpha')} 
                  className="p-8 bg-neutral-900/80 hover:bg-neutral-800 backdrop-blur-sm rounded-3xl transition-all border border-neutral-800 hover:border-green-500/50 shadow-xl group"
                >
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-green-400 transition-colors">Gen Alpha</h3>
                  <p className="text-neutral-500">Born 2010 or later</p>
                </button>
              </div>
            </div>
          ) : (
            // STEP 2: Select Avatar/Gender
            <div className="w-full animate-fade-in-up">
              <button onClick={() => setSelectedGen(null)} className="text-sm text-neutral-500 mb-6 hover:text-white transition flex items-center justify-center w-full">
                ← Back to Generations
              </button>
              <p className="text-sm uppercase tracking-widest text-neutral-500 mb-6 font-semibold">Step 2: Select Your Avatar</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                <button 
                  onClick={() => handleStartGame(
                    selectedGen === 'genZ' ? "genZMale" : "genAlphaMale", 
                    selectedGen === 'genZ' ? genZMaleStory : genAlphaMaleStory, 
                    selectedGen === 'genZ' ? 100000 : 10000
                  )} 
                  className="p-8 bg-neutral-900/80 hover:bg-neutral-800 backdrop-blur-sm rounded-3xl transition-all border border-neutral-800 hover:border-neutral-500 shadow-xl"
                >
                  <h3 className="text-2xl font-bold">Male</h3>
                </button>
                <button 
                  onClick={() => handleStartGame(
                    selectedGen === 'genZ' ? "genZFemale" : "genAlphaFemale", 
                    selectedGen === 'genZ' ? genZFemaleStory : genAlphaFemaleStory, 
                    selectedGen === 'genZ' ? 100000 : 10000
                  )} 
                  className="p-8 bg-neutral-900/80 hover:bg-neutral-800 backdrop-blur-sm rounded-3xl transition-all border border-neutral-800 hover:border-neutral-500 shadow-xl"
                >
                  <h3 className="text-2xl font-bold">Female</h3>
                </button>
              </div>
            </div>
          )}

          <div className="flex justify-center items-center -space-x-2">
            <p className="font-mono">From</p>
          <Image src="/logo.png" width={800} height={800} className="w-20 h-20" alt="logo" /> 
          </div>
        </div>
      </div>
    );
  }

// STATE 2: GAME OVER / RESULTS SCREEN
  if (currentSceneId === "results") {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const winningArchetype = Object.keys(archetypes).reduce((a, b) => 
      archetypes[a] > archetypes[b] ? a : b
    );
    const formattedWinner = winningArchetype.replace(/([A-Z])/g, ' $1').trim().toUpperCase();

    const handleShare = async () => {
      setIsSharing(true);
      
      // Wait 150ms for React to make the hidden watermark visible before capturing
      await new Promise(resolve => setTimeout(resolve, 150));

      try {
        const dataUrl = await toPng(receiptRef.current, { 
          backgroundColor: '#171717', 
          pixelRatio: 2, 
          cacheBust: true 
        });
        
        const res = await fetch(dataUrl);
        const blob = await res.blob();
        const file = new File([blob], 'money-map-identity.png', { type: 'image/png' });
        
        // Auto-generates the text with the tag and link for them
        const shareText = `I just survived the month on Money Map and my financial identity is: ${formattedWinner}! 💸 Think you can beat my score? Try yours at https://theyoungmillionaire.org\n\n@TheYoungMillionaire`;

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'My Money Map Result',
            text: shareText,
            files: [file]
          });
        } else {
          const link = document.createElement('a');
          link.download = 'money-map-identity.png';
          link.href = dataUrl;
          link.click();
          alert("Graphic downloaded! Share it on your WhatsApp status or IG story and tag @TheYoungMillionaire to win your 5GB data.");
        }
      } catch (err) {
        console.error("Error sharing graphic:", err);
      }
      setIsSharing(false);
    };

    return (
      <div className="min-h-[100dvh] w-full bg-neutral-900 text-white flex flex-col items-center justify-center p-6 text-center relative overflow-x-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-neutral-900 z-0" />
        
        <div className="relative z-10 flex flex-col items-center w-full max-w-md py-12">
          
          {/* CAPTURE WRAPPER - Locked to 4:5 Aspect Ratio for perfect social sharing */}
          <div 
            ref={receiptRef} 
            className={`w-full ${SHOW_DATA_GIVEAWAY ? "aspect-[4/5]" : ""} flex flex-col items-center justify-center bg-neutral-950 rounded-3xl p-6 relative overflow-hidden mb-6`}
          >
            {/* Cinematic ambient glow just for the graphic */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-transparent to-amber-600/10 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col items-center w-full h-full justify-between py-2">
              
              {/* Top Section (Favicon Coin Logo) */}
              <div className="flex flex-col items-center w-full">
                <Image src="/coin-logo.png" width={100} height={100} alt="coin-logo" className="w-16 h-16 md:w-20 md:h-20 mb-4 opacity-90 drop-shadow-xl" />
                <p className="text-xs md:text-sm text-neutral-400 tracking-[0.3em] uppercase mb-2 md:mb-4 font-semibold text-center">Simulation Complete</p>
                <h2 className="text-lg md:text-xl font-medium mb-1 text-neutral-300 text-center">Your Financial Identity:</h2>
              </div>
              
              {/* Middle Section */}
              <div className="flex flex-col items-center w-full my-auto">
                <h1 className="text-5xl md:text-6xl font-black mb-6 md:mb-10 text-blue-400 tracking-tight drop-shadow-[0_0_15px_rgba(96,165,250,0.4)] leading-tight text-center">
                  {formattedWinner}
                </h1>
                
                <div className="bg-neutral-800/80 backdrop-blur-md px-1 py-5 sm:p-6 rounded-3xl border border-neutral-700 w-full sm:max-w-[90%] shadow-2xl grid grid-cols-[1fr_1px_1fr] items-center">
                  <div className="text-center">
                    <p className="text-[10px] md:text-xs mb-1 text-neutral-400 uppercase whitespace-nowrap tracking-wide sm:tracking-widest">Final Balance</p>
                    <p className="text-base min-[380px]:text-xl md:text-2xl font-mono font-bold text-white">₦{balance.toLocaleString()}</p>
                  </div>
                  <div className="w-px h-10 md:h-12 bg-neutral-700" />
                  <div className="text-center">
                    <p className="text-[10px] md:text-xs mb-1 text-neutral-400 uppercase whitespace-nowrap tracking-wide sm:tracking-widest">{statName}</p>
                    <p className="text-base min-[380px]:text-xl md:text-2xl font-mono font-bold text-white">{socialCapital}%</p>
                  </div>
                </div>
              </div>

              {SHOW_DATA_GIVEAWAY && (
                <div className={`flex flex-col items-center mt-4 transition-opacity duration-200 ${isSharing ? 'opacity-100' : 'opacity-0'}`}>
                   <p className="text-neutral-500 text-[10px] md:text-xs tracking-widest uppercase font-semibold">Try yours at theyoungmillionaire.org</p>
                   <div className="flex justify-center items-center -space-x-2 mt-2">
                      <p className="font-mono text-neutral-400 text-xs mr-2">From</p>
                      {/* The Full TYM Logo */}
                      <Image src="/logo.png" width={100} height={100} className="w-14 h-14" alt="TYM logo" />
                   </div>
                </div>
  
              )}
            </div>
          </div>

          {SHOW_DATA_GIVEAWAY && (
            <>
              <div className="w-full bg-blue-900/20 border border-blue-500/30 rounded-2xl p-4 mb-6 text-center shadow-lg">
                <p className="text-blue-400 text-xs uppercase tracking-widest mb-2 font-bold">🎁 Win 5GB Weekend Data</p>
                <p className="text-sm text-neutral-300">
                  Share to your WhatsApp Status, IG Story, or Tiktok and tag <b>@TheYoungMillionaireTYM</b> to stand a chance to win 5GB weekend data!
                </p>
              </div>

              <button
                onClick={handleShare}
                disabled={isSharing}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-[#128C7E] hover:bg-[#25D366] text-white font-bold rounded-full text-md transition-all shadow-[0_0_20px_rgba(37,211,102,0.3)] mb-8 w-full active:scale-95"
              >
                <MdShare className="w-5 h-5" />
                {isSharing ? "Generating Graphic..." : "Share Result to Win 5GB Data"}
              </button>
            </>
          )}

          <p className="text-md md:text-md text-neutral-200 mb-4 font-medium px-4">
            Good score. Now let’s turn that into real-life money skills.
          </p>

          <a 
            href="https://millionr.theyoungmillionaire.org" 
            target="_blank"
            rel="noopener noreferrer"
            className={`${righteous.className} flex items-center justify-center px-8 py-4 bg-amber-600 hover:bg-green-500 text-white font-bold rounded-full text-lg md:text-xl transition shadow-[0_0_30px_rgba(34,197,94,0.3)] mb-6 w-full`}
          >
            Unlock Next Level
          </a>

          <button onClick={() => window.location.reload()} className="text-neutral-500 hover:text-white transition uppercase text-sm tracking-widest mt-2 flex items-center justify-center">
            Play Again
          </button>
        </div>
      </div>
    );
  }


  // STATE 3: FEEDBACK INTERSTITIAL SCREEN
  if (feedback) {
    const isPositiveBal = feedback.balChange >= 0;
    const isPositiveSoc = feedback.socChange >= 0;
    const isFinalScene = feedback.nextScene === "results";

    return (
      <div className="min-h-[100dvh] w-full bg-neutral-900 text-white flex flex-col items-center justify-center p-6 relative overflow-x-hidden">
        <div className="relative z-10 max-w-xl text-center w-full py-12">
          
          <h2 className="text-2xl md:text-3xl font-medium mb-12 italic text-neutral-200 leading-relaxed px-4">"{feedback.text}"</h2>
          
          {!isFinalScene && (
            <div className="flex flex-row items-center justify-center gap-4 md:gap-8 mb-12">
              <div className={`flex-1 p-4 md:p-6 rounded-2xl border ${isPositiveBal ? 'border-green-500/30 bg-green-500/10' : 'border-red-500/30 bg-red-500/10'}`}>
                <p className={`text-xs uppercase tracking-widest mb-2 ${isPositiveBal ? 'text-green-300' : 'text-red-300'}`}>Balance</p>
                <p className={`text-xl md:text-3xl font-bold font-mono ${isPositiveBal ? 'text-green-400' : 'text-red-400'}`}>
                  {isPositiveBal ? '+' : '-'}₦{Math.abs(feedback.balChange).toLocaleString()}
                </p>
              </div>

              <div className={`flex-1 p-4 md:p-6 rounded-2xl border ${isPositiveSoc ? 'border-blue-500/30 bg-blue-500/10' : 'border-orange-500/30 bg-orange-500/10'}`}>
                <p className={`text-xs uppercase tracking-widest mb-2 ${isPositiveSoc ? 'text-blue-300' : 'text-orange-300'}`}>{statName}</p>
                <p className={`text-xl md:text-3xl font-bold font-mono ${isPositiveSoc ? 'text-blue-400' : 'text-orange-400'}`}>
                  {isPositiveSoc ? '+' : ''}{feedback.socChange}%
                </p>
              </div>
            </div>
          )}

          <button 
            onClick={handleContinueAfterFeedback} 
            className="flex items-center justify-center mx-auto px-10 pl-10 py-2 md:py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition text-lg w-full md:w-auto shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            {isFinalScene ? "See Final Results" : "Continue"}
            <MdNavigateNext className="ml-1 w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }



  // STATE 4: THE MAIN GAME BOARD
  if (!currentScene) return <div className="min-h-[100dvh] w-full bg-black flex items-center justify-center text-white">Loading...</div>;

  const isDecisionTime = 
    currentStepIndex === currentScene.sequence.length - 1 &&
    currentLineIndex === currentSequenceStep.text.length - 1 &&
    !isTyping;

  return (
    <div className="relative min-h-[100dvh] w-full bg-black text-white font-sans flex flex-col select-none overflow-x-hidden">
      
      {/* 1. CINEMATIC BACKGROUND IMAGE & STRESS FX */}
      <div className="fixed inset-0 z-0 bg-black overflow-hidden">
        
        {/* Mobile Background with slow zoom (animate-pulse or custom scale) */}
        <Image 
          src={currentSequenceStep.image || currentSequenceStep.desktopImage} 
          alt="Mobile Background" 
          fill
          sizes="(max-width: 768px) 100vw, 0vw"          
          priority
          className="block md:hidden object-cover opacity-70 scale-110 transition-transform duration-[15000ms] ease-out"
          style={{ transform: isTyping ? 'scale(1.15)' : 'scale(1.1)' }} 
        />

        {/* Desktop Background with slow zoom */}
        <Image 
          src={currentSequenceStep.desktopImage || currentSequenceStep.image} 
          alt="Desktop Background" 
          fill
          sizes="(max-width: 768px) 0vw, 100vw"
          priority
          className="hidden md:block object-cover opacity-70 scale-110 transition-transform duration-[15000ms] ease-out"
          style={{ transform: isTyping ? 'scale(1.15)' : 'scale(1.1)' }}
        />
        
        {/* Dynamic Financial Stress Vignette */}
        <div 
          className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${
            balance < (demographic?.includes("genAlpha") ? 2000 : 20000) 
              ? 'opacity-100' 
              : 'opacity-0'
          }`}
          style={{
            background: 'radial-gradient(circle, transparent 40%, rgba(153, 27, 27, 0.4) 100%)'
          }}
        />

        {/* Standard Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black/95" />
      </div>





      {/* 2. FOREGROUND CONTENT */}
      <div className="relative z-10 flex-1 flex flex-col w-full max-w-4xl mx-auto p-4 md:p-8 min-h-[100dvh]">
        
        {/* Floating Mute Button */}
      <button 
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-4 left-4 md:bottom-8 md:left-8 z-50 p-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 transition text-white"
      >
        {isMuted ? <MdVolumeOff size={24} /> : <MdVolumeUp size={24} />}
      </button>

        {/* Top Header: Live Stats */}
        <header className="flex justify-between items-center bg-black/40 backdrop-blur-md p-4 md:p-5 rounded-2xl border border-white/10 shadow-lg mt-2 md:mt-0">
          <div className="font-mono">
            <span className="text-white/50 text-xs md:text-sm tracking-widest block mb-1">BALANCE</span>
            <span className="text-xl md:text-2xl font-bold">₦{balance.toLocaleString()}</span>
          </div>
          <div className="font-mono text-right">
            <span className="text-white/50 text-xs md:text-sm tracking-widest block mb-1">{statName}</span>
            <span className="text-xl md:text-2xl font-bold">{socialCapital}%</span>
          </div>
        </header>

       {/* Flexible spacer pushes the dialog box to the bottom. */}
        <div className="flex-1 min-h-[2rem]" />

        {/* Bottom Dialogue Box: Background dynamically vanishes during decision time! */}
        <div 
          className={`shrink-0 flex flex-col justify-end mb-4 md:mb-0  ${
            isDecisionTime 
              ? "p-2 md:p-4" /* Removes the dark box, lets the background image shine */
              : "bg-black/60 backdrop-blur-xl border border-white/10 p-5 md:p-8 rounded-3xl shadow-2xl"
          }`}
        >
          
          {currentStepIndex === 0 && currentLineIndex === 0 && (
            <p className={`text-blue-400 text-xs md:text-sm uppercase tracking-widest mb-3 font-semibold`}>
              {currentScene.title}
            </p>
          )}

          {/* The Animated Text Area */}
          <div 
            className="mb-5 cursor-pointer" 
            onClick={!isDecisionTime ? handleNextAction : undefined} 
          >
            {/* Added a drop-shadow that only appears when the dark box is gone to keep text readable */}
            <p className={`text-lg md:text-xl leading-relaxed text-neutral-100 min-h-[60px] transition-all ${isDecisionTime ? 'drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] font-medium' : ''}`}>
              {displayedText}
            </p>
          </div>

          {/* The Controls Area */}
          <div className="flex flex-col gap-3 justify-end">
            {!isDecisionTime ? (
              <button 
                onClick={handleNextAction} 
                className="self-end flex items-center justify-center px-7 pl-10 py-2 md:py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition text-md md:text-lg active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                {isTyping ? (
                  <>Skip <MdSkipNext className="ml-1 w-6 h-6" /></>
                ) : (
                  <>Next <MdNavigateNext className="ml-1 w-6 h-6" /></>
                )}
              </button>
            ) : (
              <div className="flex flex-col gap-3 animate-fade-in-up">
                {currentScene.options.map((option, index) => (
                  <button 
                    key={index} 
                    onClick={() => handleOptionClick(option)}
                    className="w-full text-left p-4 bg-black/60 hover:bg-white hover:text-black border border-white/20 rounded-2xl transition-all text-sm md:text-md font-medium shadow-xl backdrop-blur-md leading-relaxed"
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            )}
          </div> 
          
        </div>
          
      </div>
    </div>
  );
}