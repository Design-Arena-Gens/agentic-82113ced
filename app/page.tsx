'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    let startTime: number | null = null;
    const duration = 15000; // 15 seconds

    const texts = [
      { start: 0, end: 5, text: 'Kumbang adalah serangga dengan tubuh keras\nyang disebut elytra.' },
      { start: 5, end: 10, text: 'Elytra berfungsi melindungi\nsayap di bawahnya.' },
      { start: 10, end: 15, text: 'Ada lebih dari 350.000 spesies kumbang\ndi dunia!' },
    ];

    const drawBeetle = (x: number, y: number, wingOpen: number) => {
      ctx.save();
      ctx.translate(x, y);

      // Body (elytra - hard shell)
      ctx.fillStyle = '#2d5016';
      ctx.strokeStyle = '#1a3010';
      ctx.lineWidth = 2;

      // Left elytra
      ctx.beginPath();
      ctx.ellipse(-8, 0, 20, 35, -0.1 - wingOpen * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Right elytra
      ctx.beginPath();
      ctx.ellipse(8, 0, 20, 35, 0.1 + wingOpen * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Wings underneath (visible when elytra slightly open)
      if (wingOpen > 0) {
        ctx.fillStyle = 'rgba(200, 220, 255, 0.6)';
        ctx.beginPath();
        ctx.ellipse(-15, 0, 18, 32, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(15, 0, 18, 32, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Head
      ctx.fillStyle = '#1a3010';
      ctx.beginPath();
      ctx.arc(0, -40, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eyes
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(-8, -42, 4, 0, Math.PI * 2);
      ctx.arc(8, -42, 4, 0, Math.PI * 2);
      ctx.fill();

      // Antennae
      ctx.strokeStyle = '#1a3010';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';

      // Left antenna
      ctx.beginPath();
      ctx.moveTo(-10, -52);
      ctx.quadraticCurveTo(-20, -65, -25, -75);
      ctx.stroke();

      // Right antenna
      ctx.beginPath();
      ctx.moveTo(10, -52);
      ctx.quadraticCurveTo(20, -65, 25, -75);
      ctx.stroke();

      // Antenna tips
      ctx.fillStyle = '#1a3010';
      ctx.beginPath();
      ctx.arc(-25, -75, 4, 0, Math.PI * 2);
      ctx.arc(25, -75, 4, 0, Math.PI * 2);
      ctx.fill();

      // Legs (3 pairs)
      ctx.strokeStyle = '#1a3010';
      ctx.lineWidth = 4;

      // Front legs
      ctx.beginPath();
      ctx.moveTo(-15, -10);
      ctx.lineTo(-35, -15);
      ctx.lineTo(-40, -5);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(15, -10);
      ctx.lineTo(35, -15);
      ctx.lineTo(40, -5);
      ctx.stroke();

      // Middle legs
      ctx.beginPath();
      ctx.moveTo(-18, 10);
      ctx.lineTo(-40, 12);
      ctx.lineTo(-45, 22);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(18, 10);
      ctx.lineTo(40, 12);
      ctx.lineTo(45, 22);
      ctx.stroke();

      // Back legs
      ctx.beginPath();
      ctx.moveTo(-15, 30);
      ctx.lineTo(-35, 38);
      ctx.lineTo(-38, 48);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(15, 30);
      ctx.lineTo(35, 38);
      ctx.lineTo(38, 48);
      ctx.stroke();

      // Shell details
      ctx.strokeStyle = '#3d6020';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -30);
      ctx.lineTo(0, 30);
      ctx.stroke();

      ctx.restore();
    };

    const drawBackground = () => {
      // Sky gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#87CEEB');
      gradient.addColorStop(1, '#98D8C8');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Sun
      ctx.fillStyle = '#FFD700';
      ctx.beginPath();
      ctx.arc(width - 100, 80, 40, 0, Math.PI * 2);
      ctx.fill();

      // Ground
      ctx.fillStyle = '#90EE90';
      ctx.fillRect(0, height - 150, width, 150);

      // Grass blades
      ctx.strokeStyle = '#228B22';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';

      for (let i = 0; i < 30; i++) {
        const x = (i * width) / 30;
        const h = 20 + Math.random() * 30;
        ctx.beginPath();
        ctx.moveTo(x, height - 150);
        ctx.lineTo(x + Math.random() * 10 - 5, height - 150 - h);
        ctx.stroke();
      }

      // Flowers
      for (let i = 0; i < 8; i++) {
        const x = (i * width) / 8 + 40;
        const y = height - 150 + Math.random() * 40;

        // Stem
        ctx.strokeStyle = '#228B22';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y - 25);
        ctx.stroke();

        // Petals
        ctx.fillStyle = i % 2 === 0 ? '#FFD700' : '#FF69B4';
        for (let j = 0; j < 6; j++) {
          const angle = (j * Math.PI) / 3;
          const px = x + Math.cos(angle) * 8;
          const py = y - 25 + Math.sin(angle) * 8;
          ctx.beginPath();
          ctx.arc(px, py, 5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Center
        ctx.fillStyle = '#FF8C00';
        ctx.beginPath();
        ctx.arc(x, y - 25, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawText = (text: string, opacity: number) => {
      ctx.save();
      ctx.globalAlpha = opacity;

      // Background for text
      const lines = text.split('\n');
      const lineHeight = 50;
      const padding = 30;
      const totalHeight = lines.length * lineHeight + padding * 2;
      const boxWidth = width * 0.8;
      const boxX = (width - boxWidth) / 2;
      const boxY = height - totalHeight - 50;

      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 3;
      ctx.roundRect(boxX, boxY, boxWidth, totalHeight, 15);
      ctx.fill();
      ctx.stroke();

      // Text
      ctx.fillStyle = '#000';
      ctx.font = 'bold 32px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      lines.forEach((line, i) => {
        const y = boxY + padding + (i + 0.5) * lineHeight;
        ctx.fillText(line, width / 2, y);
      });

      ctx.restore();
    };

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Draw background
      drawBackground();

      // Calculate beetle position (left to right)
      const beetleX = 100 + (width - 200) * progress;
      const beetleY = height / 2;

      // Wing animation (subtle opening and closing)
      const wingOpen = Math.sin(elapsed / 200) * 0.2 + 0.2;

      // Draw beetle
      drawBeetle(beetleX, beetleY, wingOpen);

      // Draw text with fade transitions
      const currentTime = elapsed / 1000;
      texts.forEach((textObj) => {
        const fadeTime = 0.5;
        let opacity = 0;

        if (currentTime >= textObj.start && currentTime <= textObj.end) {
          if (currentTime < textObj.start + fadeTime) {
            opacity = (currentTime - textObj.start) / fadeTime;
          } else if (currentTime > textObj.end - fadeTime) {
            opacity = (textObj.end - currentTime) / fadeTime;
          } else {
            opacity = 1;
          }
          drawText(textObj.text, opacity);
        }
      });

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setIsPlaying(false);
      }
    };

    if (isPlaying) {
      startTime = null;
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  const handlePlay = () => {
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  const handleReplay = () => {
    setIsPlaying(false);
    setTimeout(() => {
      setIsPlaying(true);
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    }, 100);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#f0f0f0',
      padding: '20px'
    }}>
      <h1 style={{ marginBottom: '20px', color: '#2d5016' }}>Belajar Tentang Kumbang</h1>

      <canvas
        ref={canvasRef}
        width={1200}
        height={675}
        style={{
          maxWidth: '100%',
          height: 'auto',
          border: '3px solid #2d5016',
          borderRadius: '10px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}
      />

      <audio ref={audioRef} loop>
        <source src="/forest-ambient.mp3" type="audio/mpeg" />
      </audio>

      <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
        {!isPlaying ? (
          <button
            onClick={handlePlay}
            style={{
              padding: '15px 30px',
              fontSize: '18px',
              backgroundColor: '#2d5016',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Mulai Animasi
          </button>
        ) : (
          <button
            onClick={handleReplay}
            style={{
              padding: '15px 30px',
              fontSize: '18px',
              backgroundColor: '#228B22',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Ulangi
          </button>
        )}
      </div>

      <p style={{ marginTop: '20px', color: '#666', textAlign: 'center', maxWidth: '600px' }}>
        Video animasi edukatif tentang kumbang dan fakta menarik tentang mereka.
      </p>
    </div>
  );
}
