import React, { useEffect, useState } from 'react';

const SpaceBackground = () => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Generate random stars on mount
    const newStars = Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {/* Global Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260217_030345_246c0224-10a4-422c-b324-070b7c0eceda.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Black Overlay 50% for readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Background nebulas */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-indigo-900/20 rounded-full blur-[120px] animate-float"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-purple-900/20 rounded-full blur-[150px] animate-float" style={{ animationDelay: '-5s' }}></div>
      <div className="absolute top-[40%] left-[60%] w-[40vw] h-[40vw] bg-blue-900/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-10s' }}></div>

      {/* Tiny static & twinkling stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            opacity: Math.random() * 0.8 + 0.2,
          }}
        />
      ))}

      {/* Moving Planets / Celestial Bodies */}
      <div className="absolute top-[20%] left-[15%] opacity-40 animate-orbit" style={{ animationDuration: '60s' }}>
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 blur-[2px] shadow-[0_0_30px_rgba(99,102,241,0.5)]"></div>
      </div>
      
      <div className="absolute bottom-[30%] right-[20%] opacity-30 animate-orbit" style={{ animationDuration: '80s', animationDirection: 'reverse' }}>
        <div className="w-24 h-24 rounded-full bg-gradient-to-bl from-cyan-400 to-blue-600 blur-[3px] shadow-[0_0_40px_rgba(56,189,248,0.4)]"></div>
        {/* Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-8 border-2 border-cyan-300/30 rounded-[50%] transform -rotate-12"></div>
      </div>

      <div className="absolute top-[60%] left-[80%] opacity-20 animate-float" style={{ animationDuration: '25s' }}>
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-red-500 blur-[1px] shadow-[0_0_20px_rgba(249,115,22,0.6)]"></div>
      </div>
    </div>
  );
};

export default SpaceBackground;
