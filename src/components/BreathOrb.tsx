// ============================================================================
// intu-rhythm — BreathOrb Component (Canvas-based)
// The central animated orb — the heart of the app
// Driven by engine.ts sine calculation at 60fps via Canvas API
// ============================================================================

import React, { useRef, useEffect } from 'react';
import { useAnimationFrame } from '../hooks/useAnimationFrame';
import { calculateOrbRadius, calculateGlowLayers } from '../core/engine';
import './BreathOrb.css';

interface BreathOrbProps {
  frequencyHz: number;
  amplitude: number;
  isSilence: boolean;
  accentColor: string;     // hex color
  glowColor?: string;       // rgba color (unused but kept for API consistency)
  isRunning: boolean;
  sessionState: string;    // 'IDLE' | 'COUNTDOWN' | 'RUNNING' | 'PAUSED' | 'COMPLETED'
}

const BASE_RADIUS = 100;

const BreathOrb: React.FC<BreathOrbProps> = ({
  frequencyHz,
  amplitude,
  isSilence,
  accentColor,
  isRunning,
  sessionState,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  // Track silence transition for smooth animation
  const silenceTransitionRef = useRef(0); // 0 = active, 1 = fully silent
  const prevSilenceRef = useRef(isSilence);
  const completionAnimRef = useRef(0); // 0-1 for bloom animation

  const shouldAnimate = isRunning || sessionState === 'COUNTDOWN' || sessionState === 'RUNNING';

  useAnimationFrame((elapsed, delta) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle DPI scaling
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const width = rect.width;
    const height = rect.height;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    }

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;

    // Smooth silence transition
    if (isSilence && silenceTransitionRef.current < 1) {
      silenceTransitionRef.current = Math.min(1, silenceTransitionRef.current + delta);
    } else if (!isSilence && silenceTransitionRef.current > 0) {
      silenceTransitionRef.current = Math.max(0, silenceTransitionRef.current - delta * 0.67); // 1.5s return
    }
    prevSilenceRef.current = isSilence;

    const silenceFactor = silenceTransitionRef.current;

    // Completion bloom animation
    if (sessionState === 'COMPLETED') {
      completionAnimRef.current = Math.min(1, completionAnimRef.current + delta * 0.5);
      const bloomScale = 1 + completionAnimRef.current;
      const bloomOpacity = 1 - completionAnimRef.current;

      if (bloomOpacity > 0) {
        ctx.globalAlpha = bloomOpacity;
        ctx.beginPath();
        ctx.arc(centerX, centerY, BASE_RADIUS * bloomScale, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      return;
    }

    // Calculate current orb radius
    const effectiveAmplitude = amplitude * (1 - silenceFactor);
    const effectiveFrequency = frequencyHz * (1 - silenceFactor);
    const radius = calculateOrbRadius(BASE_RADIUS, effectiveAmplitude, effectiveFrequency, elapsed);

    // Apply silence contraction (30% of base)
    const silenceRadius = BASE_RADIUS * 0.3;
    const finalRadius = radius * (1 - silenceFactor) + silenceRadius * silenceFactor;

    // Draw glow layers (3 concentric rings)
    const glowLayers = calculateGlowLayers(elapsed, effectiveFrequency, effectiveAmplitude);
    const glowAlphaMultiplier = 1 - silenceFactor;

    glowLayers.forEach((layer) => {
      if (layer.opacity * glowAlphaMultiplier <= 0) return;

      ctx.save();
      ctx.globalAlpha = layer.opacity * glowAlphaMultiplier;
      ctx.filter = `blur(${layer.blur}px)`;
      ctx.beginPath();
      ctx.arc(centerX, centerY, finalRadius * layer.scale * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = accentColor;
      ctx.fill();
      ctx.restore();
    });

    // Draw main orb with radial gradient
    const gradient = ctx.createRadialGradient(
      centerX, centerY, 0,
      centerX, centerY, finalRadius
    );
    gradient.addColorStop(0, accentColor);
    gradient.addColorStop(0.7, accentColor);
    gradient.addColorStop(1, 'transparent');

    ctx.globalAlpha = 0.3 + 0.7 * (1 - silenceFactor);
    ctx.beginPath();
    ctx.arc(centerX, centerY, finalRadius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Inner bright core
    const coreGradient = ctx.createRadialGradient(
      centerX, centerY, 0,
      centerX, centerY, finalRadius * 0.6
    );
    coreGradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
    coreGradient.addColorStop(0.5, accentColor);
    coreGradient.addColorStop(1, 'transparent');

    ctx.globalAlpha = (0.5 + 0.5 * effectiveAmplitude) * (1 - silenceFactor);
    ctx.beginPath();
    ctx.arc(centerX, centerY, finalRadius * 0.6, 0, Math.PI * 2);
    ctx.fillStyle = coreGradient;
    ctx.fill();

    ctx.globalAlpha = 1;
  }, shouldAnimate);

  // Draw static orb when idle
  useEffect(() => {
    if (sessionState !== 'IDLE') return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx.scale(dpr, dpr);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Static glow
    ctx.save();
    ctx.globalAlpha = 0.15;
    ctx.filter = 'blur(40px)';
    ctx.beginPath();
    ctx.arc(centerX, centerY, BASE_RADIUS * 1.5, 0, Math.PI * 2);
    ctx.fillStyle = accentColor;
    ctx.fill();
    ctx.restore();

    // Static orb
    const gradient = ctx.createRadialGradient(
      centerX, centerY, 0,
      centerX, centerY, BASE_RADIUS
    );
    gradient.addColorStop(0, accentColor);
    gradient.addColorStop(0.7, accentColor);
    gradient.addColorStop(1, 'transparent');

    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.arc(centerX, centerY, BASE_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.globalAlpha = 1;
  }, [sessionState, accentColor]);

  return (
    <div
      ref={containerRef}
      className={`breath-orb-container ${sessionState === 'IDLE' ? 'entrance' : ''}`}
    >
      <canvas
        ref={canvasRef}
        className="breath-orb-canvas"
        role="img"
        aria-label={`Breathing guide pulsing at ${frequencyHz.toFixed(1)} hertz`}
      />
    </div>
  );
};

export default BreathOrb;
