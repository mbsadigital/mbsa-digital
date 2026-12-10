"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { RefreshCw, Volume2 } from "lucide-react";

const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";

export function generateCaptchaCode(length = 4): string {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += CAPTCHA_CHARS.charAt(Math.floor(Math.random() * CAPTCHA_CHARS.length));
  }
  return result;
}

interface VisualCaptchaProps {
  code: string;
  value: string;
  onChange: (value: string) => void;
  onRefresh: () => void;
  error?: string | null;
}

export default function VisualCaptcha({
  code,
  value,
  onChange,
  onRefresh,
  error,
}: VisualCaptchaProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const drawCaptcha = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !code) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Light grey textured background matching reference captcha
    ctx.fillStyle = "#E5E7EB";
    ctx.fillRect(0, 0, w, h);

    // Random noise dots
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(17, 24, 39, 0.35)" : "rgba(107, 114, 128, 0.45)";
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.3 + 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crossing lines
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = i % 2 === 0 ? "rgba(17, 24, 39, 0.45)" : "rgba(75, 85, 99, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.random() * 25, Math.random() * h);
      ctx.lineTo(w - Math.random() * 25, Math.random() * h);
      ctx.stroke();
    }

    // Draw characters with subtle rotation & jitter
    const charSpace = (w - 24) / code.length;
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";

    for (let i = 0; i < code.length; i++) {
      const ch = code[i];
      const x = 18 + i * charSpace + charSpace * 0.35;
      const y = h / 2 + (Math.random() * 6 - 3);
      const angle = Math.random() * 0.42 - 0.21;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.font = "600 22px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
      ctx.fillStyle = "#111827";
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    }
  }, [code]);

  useEffect(() => {
    drawCaptcha();
  }, [drawCaptcha]);

  const handleSpeak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !code) return;
    try {
      window.speechSynthesis.cancel();
      const spoken = code
        .split("")
        .map((c) => (c >= "A" && c <= "Z" ? `capital ${c}` : c))
        .join(", ");
      const utterance = new SpeechSynthesisUtterance(spoken);
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Speech synthesis unavailable
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        {/* Distorted Captcha Canvas */}
        <canvas
          ref={canvasRef}
          width={148}
          height={44}
          aria-label="Security captcha image"
          className="rounded-lg border border-stone-300 dark:border-white/20 shrink-0 select-none"
        />

        {/* Refresh & Audio Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onRefresh}
            aria-label="Refresh captcha"
            title="Refresh captcha"
            className="p-2 rounded-lg text-rose-800 dark:text-rose-400 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleSpeak}
            aria-label="Play audio captcha"
            title="Listen to captcha"
            className="p-2 rounded-lg text-rose-800 dark:text-rose-400 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        {/* Captcha Text Input */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter captcha"
          autoComplete="off"
          spellCheck={false}
          aria-label="Enter captcha"
          required
          className="flex-1 min-w-[140px] h-11 px-3.5 rounded-lg bg-white dark:bg-[#0B1220]/90 border border-stone-200 dark:border-white/15 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 outline-none transition-all"
        />
      </div>

      {error && (
        <p className="text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
