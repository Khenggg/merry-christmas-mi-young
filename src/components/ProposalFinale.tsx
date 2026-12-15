import gsap from 'gsap'
import { useCallback, useEffect, useRef, useState } from 'react'
import { submitQuizResponse } from '../services/responseStore'
import { StoryAtmosphereCanvas } from './StoryAtmosphereCanvas'

interface ProposalFinaleProps {
  initialAccepted?: boolean
  entranceDelaySec?: number
  audioPlaying: boolean
  onToggleAudio: () => void
  onClose: () => void
  onAccepted: (dodgeCount: number) => void
  onDodgeSound?: () => void
  onAcceptSound?: () => void
  onUiTap?: () => void
}

const DODGE_TEASES = [
  'Ơ kìa bấm nhầm rồi Mi Young ơi 😜',
  'Công khai trên TikTok rồi mà còn bấm Không hả =)))',
  'Chửi như tỏ tình mà giờ định chạy hả cậu 😤',
  'Thih đao buồn xỉu bây giờ ó 🥺',
  'Soi gương lại đi, người yêu anh đứng đó mà 🪞✨',
  'Nút Không chạy mất tiêu rồi, bấm Có đi Mi Young 💛',
] as const

const SKY_STARS = [
  { x: -220, y: 74, r: 1.5, o: 0.6 },
  { x: -110, y: 122, r: 1.8, o: 0.72 },
  { x: 26, y: 82, r: 1.6, o: 0.78 },
  { x: 74, y: 152, r: 1.3, o: 0.55 },
  { x: 118, y: 64, r: 2.0, o: 0.85 },
  { x: 174, y: 118, r: 1.4, o: 0.65 },
  { x: 256, y: 68, r: 1.7, o: 0.78 },
  { x: 312, y: 128, r: 2.0, o: 0.86 },
  { x: 368, y: 88, r: 1.5, o: 0.65 },
  { x: 468, y: 112, r: 1.8, o: 0.72 },
  { x: 580, y: 84, r: 1.5, o: 0.58 },
] as const

/**
 * Ornate Vintage Golden Hand Mirror Showcase ("Món quà đầu tiên")
 * Shining softly above Boy & Mi Young with sparkling crystal glass & heart reflection!
 */
function GoldenMirrorShowcase() {
  return (
    <g transform="translate(210 172) scale(0.92)">
      <g className="mirror-showcase">
        <circle className="mirror-aura" cx="0" cy="-8" r="106" fill="url(#p-diamond-aura)" />

        {/* Soft glowing cone beam */}
        <polygon
          points="-32,30 32,30 78,-84 -78,-84"
          fill="url(#p-box-beam)"
          opacity="0.65"
        />

        {/* Vintage Golden Mirror Handle */}
        <path
          d="M-8 44 L8 44 L12 96 C12 105 -12 105 -12 96 Z"
          fill="url(#p-gold-metal)"
          stroke="#593a12"
          strokeWidth="2.4"
        />
        <ellipse cx="0" cy="72" rx="3.4" ry="8.5" fill="#fff5d4" opacity="0.6" />

        {/* Filigree Crown Top Ornament */}
        <path
          d="M-16 -64 Q0 -80 16 -64 Q6 -60 0 -68 Q-6 -60 -16 -64 Z"
          fill="#ffe49c"
          stroke="#593a12"
          strokeWidth="1.8"
        />
        <circle cx="0" cy="-74" r="3.5" fill="#fff9e2" stroke="#593a12" strokeWidth="1.4" />

        {/* Outer Ornate Gold Oval Frame */}
        <ellipse
          cx="0"
          cy="-12"
          rx="48"
          ry="58"
          fill="url(#p-gold-metal)"
          stroke="#593a12"
          strokeWidth="2.6"
        />
        <ellipse
          cx="0"
          cy="-12"
          rx="43"
          ry="53"
          fill="none"
          stroke="#fff4cf"
          strokeWidth="1.1"
          strokeDasharray="3 4"
          opacity="0.82"
        />

        {/* Luminous Crystal Mirror Glass */}
        <ellipse
          cx="0"
          cy="-12"
          rx="38"
          ry="48"
          fill="url(#p-mirror-glass)"
          stroke="#9c6e1f"
          strokeWidth="1.8"
        />

        {/* Diagonal Crystal Glass Sheen */}
        <g className="mirror-glint" opacity="0.72">
          <path d="M-24 -34 L-4 -54" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <path d="M-28 -12 L14 -54" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
          <path d="M-16 20 L26 -22" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
        </g>

        {/* Glowing Heart Reflection inside the Mirror */}
        <path
          className="mirror-heart"
          d="M0 8 C-14 -4 -23 -13 -23 -23 C-23 -31 -16 -37 -9 -37 C-4 -37 0 -33 0 -29 C0 -33 4 -37 9 -37 C16 -37 23 -31 23 -23 C23 -13 14 -4 0 8 Z"
          fill="#ff8da8"
          fillOpacity="0.75"
          stroke="#fff7ea"
          strokeWidth="1.8"
        />

        {/* Floating Sparkle Stars around the Mirror */}
        <g fill="#fff8de">
          <path className="mirror-sparkle" d="M-54 -42 L-51 -34 L-43 -31 L-51 -28 L-54 -20 L-57 -28 L-65 -31 L-57 -34 Z" />
          <path className="mirror-sparkle" d="M56 -24 L58 -18 L64 -16 L58 -14 L56 -8 L54 -14 L48 -16 L54 -18 Z" />
          <path className="mirror-sparkle" d="M46 28 L48 33 L53 35 L48 37 L46 42 L44 37 L39 35 L44 33 Z" />
        </g>
      </g>
    </g>
  )
}

/**
 * Peanuts-style Charlie Boy kneeling on one knee holding up the shiny Golden Hand Mirror!
 */
function KneelingBoyRig({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="boy-propose-root">
        <ellipse cx="4" cy="48" rx="34" ry="7" fill="#04050a" opacity="0.45" />

        {/* Back kneeling leg + shoe */}
        <g stroke="#2b1e16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-10 26 C-22 30 -24 41 -12 44 L0 44 L2 36 L-6 34 Z" fill="#233a5e" />
          <ellipse cx="-16" cy="43" rx="7" ry="4.2" fill="#7c4f2d" />

          {/* Front bent knee (classic one-knee stance) */}
          <path d="M4 24 C17 24 23 28 23 36 L23 44 L13 44 L13 36 C8 36 3 34 1 29 Z" fill="#233a5e" />
          <rect x="13" y="40" width="9" height="5" rx="1.5" fill="#fffaf0" />
          <ellipse cx="20" cy="46" rx="8" ry="4.2" fill="#7c4f2d" />

          {/* Left resting arm by his side */}
          <path d="M-14 10 Q-20 18 -14 25" fill="none" stroke="#2b1e16" strokeWidth="9.0" />
          <path d="M-14 10 Q-20 18 -14 25" fill="none" stroke="#fde0c8" strokeWidth="4.6" />
          <circle cx="-13.5" cy="25.5" r="3.6" fill="#fde0c8" strokeWidth="2.1" />
          <path d="M-13 2 L-22 10 L-16 16 L-11 10 Z" fill="#d94632" />

          {/* Red Polo Shirt with Iconic Black Zigzag */}
          <path d="M-15 0 L-18 26 L16 26 L14 0 Z" fill="#d94632" />
          <path
            d="M-16.5 15 L-10.5 10 L-4.5 17 L1.5 10 L7.5 17 L14.5 12"
            fill="none"
            stroke="#1a1412"
            strokeWidth="4"
            strokeLinejoin="miter"
          />
          <path d="M-8 0 L0 7 L8 0" fill="#d94632" strokeWidth="2" />

          {/* Outstretched Right Arm Offering the Sparkling Miniature Hand Mirror (outline FIRST, skin fill SECOND!) */}
          <g transform="translate(14 10)">
            <g className="boy-mirror-offer">
              {/* Miniature sparkling golden hand mirror seated neatly inside hand */}
              <g transform="translate(26 -14) rotate(12)">
                <circle cx="0" cy="-6" r="18" fill="url(#p-diamond-aura)" opacity="0.72" stroke="none" />
                <rect x="-2.2" y="4" width="4.4" height="14" rx="2" fill="#e5b855" strokeWidth="1.4" />
                <ellipse cx="0" cy="-6" rx="9" ry="11.5" fill="#e8be5f" strokeWidth="1.6" />
                <ellipse cx="0" cy="-6" rx="6.6" ry="8.8" fill="url(#p-mirror-glass)" stroke="#9c6e1f" strokeWidth="1.1" />
              </g>
              {/* Solid outlined arm + rounded hand holding handle */}
              <path d="M2 2 Q12 1 24 -3" fill="none" stroke="#2b1e16" strokeWidth="9.4" />
              <path d="M2 2 Q12 1 24 -3" fill="none" stroke="#fde0c8" strokeWidth="5.0" />
              <circle cx="24.5" cy="-3" r="4.0" fill="#fde0c8" strokeWidth="2.2" />
            </g>
          </g>
          {/* Right Red Polo Sleeve overlapping shoulder seam cleanly */}
          <path d="M10 2 L22 8 L17 16 L9 12 Z" fill="#d94632" />
        </g>

        {/* Hopeful Tilted Round Head */}
        <g transform="translate(2 -8) rotate(-6)">
          <g className="boy-head" stroke="#2b1e16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="-23" cy="-16" rx="4.8" ry="6" fill="#fde0c8" />
            <ellipse cx="23" cy="-16" rx="4.8" ry="6" fill="#fde0c8" />
            <ellipse cx="0" cy="-19" rx="23.5" ry="22" fill="#fde0c8" />
            {/* Forehead curl */}
            <path d="M-5 -37 C-1 -42 5 -41 3 -36 C1 -32 -3 -34 -1 -37.5 C2 -40 7 -38 9 -34.5" fill="none" strokeWidth="2.1" />
            <g className="boy-eye-open" stroke="none">
              <circle cx="-6" cy="-19.5" r="2.4" fill="#2b1e16" />
              <circle cx="10.5" cy="-19.5" r="2.4" fill="#2b1e16" />
              <circle cx="-5.3" cy="-20.3" r="0.85" fill="#fff" />
              <circle cx="11.2" cy="-20.3" r="0.85" fill="#fff" />
            </g>
            <g className="boy-eye-blink" opacity="0">
              <path d="M-8.5 -19.5 Q-6 -17.5 -3.5 -19.5" fill="none" strokeWidth="2" />
              <path d="M8 -19.5 Q10.5 -17.5 13 -19.5" fill="none" strokeWidth="2" />
            </g>
            <path d="M2 -19 C6 -19 6 -13.5 2 -13.5" fill="none" strokeWidth="2.1" />
            <ellipse cx="-13" cy="-12" rx="4.5" ry="2.5" fill="#f39d8b" opacity="0.82" stroke="none" />
            <ellipse cx="16" cy="-12" rx="4.5" ry="2.5" fill="#f39d8b" opacity="0.82" stroke="none" />
            <path d="M-6 -7 Q2 -1 10 -7" fill="none" strokeWidth="2.2" />
          </g>
        </g>
      </g>
    </g>
  )
}

/**
 * Sweetly Surprised & Blushing Sally-style Mi Young watching Boy offer the Mirror!
 */
function SurprisedMiYoungRig({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="mi-propose-root">
        <ellipse cx="0" cy="48" rx="24" ry="6" fill="#04050a" opacity="0.42" />

        {/* Legs, socks & shoes */}
        <g stroke="#2b1e16" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-10" y="31" width="6.8" height="11" rx="3" fill="#fde0c8" />
          <rect x="3.2" y="31" width="6.8" height="11" rx="3" fill="#fde0c8" />
          <rect x="-10.5" y="38" width="7.8" height="5.5" rx="2" fill="#fffaf0" />
          <rect x="2.7" y="38" width="7.8" height="5.5" rx="2" fill="#fffaf0" />
          <ellipse cx="-8" cy="46" rx="8.2" ry="4" fill="#6f4629" />
          <ellipse cx="8" cy="46" rx="8.2" ry="4" fill="#6f4629" />

          {/* Blue Polka-Dot Dress */}
          <path d="M15 15 L25 10 L23 20 L16 19 Z" fill="#6f9fc4" />
          <path d="M-14 0 L-23 33 Q0 38 23 33 L14 0 Z" fill="#6f9fc4" />
          <g fill="#3a6b92" stroke="none">
            <circle cx="-7" cy="11" r="2" />
            <circle cx="6" cy="9" r="2" />
            <circle cx="-2" cy="19" r="2" />
            <circle cx="-12" cy="24" r="2" />
            <circle cx="10" cy="23" r="2" />
            <circle cx="2" cy="29" r="2" />
          </g>

          {/* Hands lifted sweetly near cheeks in happy surprise (emerge cleanly out of puffed sleeves!) */}
          <path d="M-18 11 Q-25 4 -15 -2" fill="none" stroke="#2b1e16" strokeWidth="8.8" />
          <path d="M-18 11 Q-25 4 -15 -2" fill="none" stroke="#fde0c8" strokeWidth="4.6" />
          <path d="M18 11 Q25 4 15 -2" fill="none" stroke="#2b1e16" strokeWidth="8.8" />
          <path d="M18 11 Q25 4 15 -2" fill="none" stroke="#fde0c8" strokeWidth="4.6" />
          <circle cx="-17" cy="9" r="7" fill="#6f9fc4" />
          <circle cx="17" cy="9" r="7" fill="#6f9fc4" />
          <circle cx="-14.5" cy="-2.5" r="3.7" fill="#fde0c8" strokeWidth="2.1" />
          <circle cx="14.5" cy="-2.5" r="3.7" fill="#fde0c8" strokeWidth="2.1" />
        </g>

        {/* Golden-Blonde Sally Head */}
        <g transform="translate(0 -4) rotate(5)">
          <g className="mi-head" stroke="#2b1e16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M-26 -40 C-32 -24 -33 -5 -18 -2 L18 -2 C33 -5 32 -24 26 -40 C19 -44 -19 -44 -26 -40 Z"
              fill="#f7d86c"
            />
            <ellipse cx="0" cy="-21" rx="21.5" ry="20.5" fill="#fde0c8" />
            <path d="M-21 -29 C-14 -42 14 -42 21 -29 C12 -37 -12 -37 -21 -29 Z" fill="#f7d86c" />
            <g className="mi-hair-puff" transform="translate(0 -44)">
              <circle cx="0" cy="0" r="9.8" fill="#f7d86c" strokeWidth="2.2" />
              <path d="M-5 -2 C-2 -7 3 -7 5 -2 C7 3 1 6 -3 2" fill="none" strokeWidth="1.8" />
            </g>
            {/* Sparkling touched eyes looking down-left at Boy */}
            <g stroke="none">
              <circle cx="-9" cy="-20.5" r="2.4" fill="#2b1e16" />
              <circle cx="6.5" cy="-20.5" r="2.4" fill="#2b1e16" />
              <circle cx="-8.3" cy="-21.4" r="0.9" fill="#fff" />
              <circle cx="7.2" cy="-21.4" r="0.9" fill="#fff" />
              <ellipse cx="-14" cy="-13.5" rx="5" ry="2.8" fill="#f48e8c" opacity="0.88" />
              <ellipse cx="12" cy="-13.5" rx="5" ry="2.8" fill="#f48e8c" opacity="0.88" />
            </g>
            <path d="M-2 -20 C1.6 -20 1.6 -15 -2 -15" fill="none" strokeWidth="2" />
            <path d="M-7 -9.5 Q-1 -4 5 -9.5" fill="none" strokeWidth="2.1" />
          </g>
        </g>
      </g>
    </g>
  )
}

/**
 * Joyful Warm Hug between Charlie Boy & Mi Young once she accepts!
 */
function HuggingCoupleRig() {
  return (
    <g transform="translate(210 248) scale(1.04)">
      <g className="hug-couple">
        <circle className="hug-aura" cx="0" cy="-10" r="102" fill="url(#p-hug-aura)" />
        <ellipse cx="0" cy="52" rx="46" ry="8" fill="#04050a" opacity="0.44" />

        {/* Little Sparkling Vintage Mirror resting proudly on the ground beside them */}
        <g transform="translate(56 26) rotate(18) scale(0.85)" stroke="#593a12" strokeWidth="1.8">
          <rect x="-2.4" y="8" width="4.8" height="16" rx="2.2" fill="#e5b855" />
          <ellipse cx="0" cy="-4" rx="11" ry="14" fill="#e8be5f" />
          <ellipse cx="0" cy="-4" rx="8" ry="11" fill="url(#p-mirror-glass)" stroke="#9c6e1f" strokeWidth="1.2" />
        </g>

        {/* Left: Charlie Boy leaning in happily */}
        <g transform="translate(-17 0) rotate(5)" stroke="#2b1e16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-12" y="34" width="7" height="10" rx="3" fill="#fde0c8" />
          <rect x="2" y="34" width="7" height="10" rx="3" fill="#fde0c8" />
          <ellipse cx="-9" cy="46" rx="8" ry="4" fill="#7c4f2d" />
          <ellipse cx="6" cy="46" rx="8" ry="4" fill="#7c4f2d" />
          <path d="M-15 24 L-16 37 L14 37 L13 24 Z" fill="#233a5e" />
          <path d="M-16 1 L-18 26 L16 26 L14 1 Z" fill="#d94632" />
          <path d="M-17 15 L-10 10 L-4 17 L2 10 L8 17 L15 12" fill="none" stroke="#1a1412" strokeWidth="3.8" />

          {/* Boy Head with blissful laughing eyes */}
          <g transform="translate(0 -6)">
            <ellipse cx="-22" cy="-16" rx="4.5" ry="5.6" fill="#fde0c8" />
            <ellipse cx="0" cy="-19" rx="23" ry="21.5" fill="#fde0c8" />
            <path d="M-5 -37 C-1 -42 5 -41 3 -36 C1 -32 -3 -34 -1 -37.5 C2 -40 7 -38 9 -34.5" fill="none" strokeWidth="2" />
            <path d="M-11 -20 Q-7 -25 -3 -20" fill="none" strokeWidth="2.2" />
            <path d="M4 -20 Q8 -25 12 -20" fill="none" strokeWidth="2.2" />
            <ellipse cx="-12" cy="-13" rx="4.6" ry="2.6" fill="#f39d8b" opacity="0.82" stroke="none" />
            <ellipse cx="13" cy="-13" rx="4.6" ry="2.6" fill="#f39d8b" opacity="0.82" stroke="none" />
            <path d="M-6 -8 Q1 -2 8 -8" fill="none" strokeWidth="2.2" />
          </g>
        </g>

        {/* Right: Mi Young hugging tightly */}
        <g transform="translate(17 0) rotate(-5)" stroke="#2b1e16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-9" y="34" width="6.8" height="10" rx="3" fill="#fde0c8" />
          <rect x="4" y="34" width="6.8" height="10" rx="3" fill="#fde0c8" />
          <ellipse cx="-6" cy="46" rx="8" ry="4" fill="#6f4629" />
          <ellipse cx="8" cy="46" rx="8" ry="4" fill="#6f4629" />
          <path d="M-14 2 L-22 35 Q0 39 22 35 L14 2 Z" fill="#6f9fc4" />
          <g fill="#3a6b92" stroke="none">
            <circle cx="-6" cy="14" r="2" />
            <circle cx="8" cy="12" r="2" />
            <circle cx="0" cy="24" r="2" />
            <circle cx="12" cy="28" r="2" />
            <circle cx="-10" cy="28" r="2" />
          </g>

          {/* Mi Young Head with joyous closed laughing eyes */}
          <g transform="translate(0 -6)">
            <path
              d="M-25 -39 C-31 -23 -31 -5 -16 -2 L17 -2 C32 -5 31 -23 25 -39 C18 -43 -18 -43 -25 -39 Z"
              fill="#f7d86c"
            />
            <ellipse cx="0" cy="-20" rx="21" ry="20" fill="#fde0c8" />
            <path d="M-20 -28 C-13 -40 13 -40 20 -28 C12 -36 -12 -36 -20 -28 Z" fill="#f7d86c" />
            <g transform="translate(0 -43)">
              <circle cx="0" cy="0" r="9.5" fill="#f7d86c" strokeWidth="2.1" />
              <path d="M-5 -2 C-2 -7 3 -7 5 -2 C7 3 1 6 -3 2" fill="none" strokeWidth="1.7" />
            </g>
            <path d="M-11 -20 Q-7 -25 -3 -20" fill="none" strokeWidth="2.2" />
            <path d="M3 -20 Q7 -25 11 -20" fill="none" strokeWidth="2.2" />
            <ellipse cx="-12" cy="-13" rx="4.8" ry="2.7" fill="#f48e8c" opacity="0.88" stroke="none" />
            <ellipse cx="12" cy="-13" rx="4.8" ry="2.7" fill="#f48e8c" opacity="0.88" stroke="none" />
            <path d="M-7 -8 Q0 -2 7 -8" fill="none" strokeWidth="2.2" />
          </g>
        </g>

        {/* Warm Wrapping Hug Arms with Matching Sleeves (outline FIRST, skin fill SECOND!) */}
        <g stroke="#2b1e16" strokeLinecap="round" strokeLinejoin="round">
          {/* Mi Young's right arm wrapping tenderly around Boy */}
          <path d="M29 14 Q14 21 0 15" fill="none" stroke="#2b1e16" strokeWidth="9.0" />
          <path d="M29 14 Q14 21 0 15" fill="none" stroke="#fde0c8" strokeWidth="4.6" />
          <circle cx="-0.5" cy="15" r="3.5" fill="#fde0c8" strokeWidth="2.1" />
          <circle cx="30" cy="11" r="6.8" fill="#6f9fc4" strokeWidth="2.3" />

          {/* Boy's left arm wrapping warmly around Mi Young */}
          <path d="M-29 15 Q-6 26 18 18" fill="none" stroke="#2b1e16" strokeWidth="9.4" />
          <path d="M-29 15 Q-6 26 18 18" fill="none" stroke="#fde0c8" strokeWidth="5.0" />
          <circle cx="19" cy="17.5" r="3.8" fill="#fde0c8" strokeWidth="2.2" />
          <path d="M-29 3 L-37 14 L-29 20 L-23 12 Z" fill="#d94632" strokeWidth="2.3" />
        </g>

        {/* Floating Hearts Bursting Above the Embrace */}
        <g className="hug-hearts">
          <path
            className="hug-heart-1"
            d="M0 -64 C-9 -73 -17 -79 -17 -86 C-17 -92 -12 -96 -6 -96 C-2 -96 0 -93 0 -90 C0 -93 2 -96 6 -96 C12 -96 17 -92 17 -86 C17 -79 9 -73 0 -64 Z"
            fill="#ff84a1"
            stroke="#fff5df"
            strokeWidth="1.4"
          />
          <path
            className="hug-heart-2"
            d="M-38 -52 C-44 -58 -49 -62 -49 -67 C-49 -71 -46 -74 -42 -74 C-40 -74 -38 -72 -38 -70 C-38 -72 -36 -74 -34 -74 C-30 -74 -27 -71 -27 -67 C-27 -62 -32 -58 -38 -52 Z"
            fill="#ffd97d"
            opacity="0.92"
          />
          <path
            className="hug-heart-3"
            d="M40 -54 C35 -59 30 -63 30 -68 C30 -72 33 -74 36 -74 C38 -74 40 -72 40 -70 C40 -72 42 -74 44 -74 C47 -74 50 -72 50 -68 C50 -63 45 -59 40 -54 Z"
            fill="#ff9eb5"
            opacity="0.92"
          />
        </g>
      </g>
    </g>
  )
}

export function ProposalFinale({
  initialAccepted = false,
  entranceDelaySec = 0,
  audioPlaying,
  onToggleAudio,
  onClose,
  onAccepted,
  onDodgeSound,
  onAcceptSound,
  onUiTap,
}: ProposalFinaleProps) {
  const [phase, setPhase] = useState<'proposing' | 'accepted'>(
    initialAccepted ? 'accepted' : 'proposing',
  )
  const [dodgeCount, setDodgeCount] = useState(0)
  const [noPos, setNoPos] = useState<{ x: number; y: number; rot: number } | null>(null)
  const [celebrationNote, setCelebrationNote] = useState('')
  const [noteSent, setNoteSent] = useState(false)
  const [sendingNote, setSendingNote] = useState(false)

  const stageRef = useRef<SVGSVGElement | null>(null)
  const noBtnRef = useRef<HTMLButtonElement | null>(null)
  const yesBtnRef = useRef<HTMLButtonElement | null>(null)
  const lastDodgeAtRef = useRef(0)
  const acceptGuardUntilRef = useRef(0)

  // Runaway "Không" button physics (ghost-click-proof on mobile touchscreens!)
  const dodgeNoButton = useCallback(
    (e?: React.SyntheticEvent) => {
      if (e) {
        e.preventDefault()
        e.stopPropagation()
      }
      const now = performance.now()
      // Guard against synthetic pointer/click double-fire from the same touch + guard "Có" against ghost clicks!
      acceptGuardUntilRef.current = now + 480
      if (now - lastDodgeAtRef.current < 160) return
      lastDodgeAtRef.current = now

      onDodgeSound?.()
      setDodgeCount((c) => c + 1)

      const vw = window.innerWidth
      const vh = window.innerHeight
      const btnW = Math.max(noBtnRef.current?.offsetWidth ?? 112, 108)
      const btnH = Math.max(noBtnRef.current?.offsetHeight ?? 44, 44)
      const padX = 16
      const minY = Math.max(76, vh * 0.14)
      const maxY = Math.max(minY + 40, vh - btnH - 22)
      const maxX = Math.max(padX + 20, vw - btnW - padX)

      const yesRect = yesBtnRef.current?.getBoundingClientRect()
      const prevX = noPos?.x ?? vw * 0.65
      const prevY = noPos?.y ?? vh * 0.8

      let bestX = padX + Math.random() * (maxX - padX)
      let bestY = minY + Math.random() * (maxY - minY)

      for (let attempt = 0; attempt < 28; attempt++) {
        const cx = padX + Math.random() * (maxX - padX)
        const cy = minY + Math.random() * (maxY - minY)
        const distPrev = Math.hypot(cx - prevX, cy - prevY)
        const overlapsYes =
          yesRect &&
          cx + btnW + 14 > yesRect.left &&
          cx - 14 < yesRect.right &&
          cy + btnH + 14 > yesRect.top &&
          cy - 14 < yesRect.bottom
        if (!overlapsYes && distPrev > 105) {
          bestX = cx
          bestY = cy
          break
        }
      }

      const rot = (Math.random() - 0.5) * 20
      setNoPos({ x: bestX, y: bestY, rot })
    },
    [noPos, onDodgeSound],
  )

  const handleAccept = useCallback(() => {
    if (performance.now() < acceptGuardUntilRef.current) return
    onAcceptSound?.()
    setPhase('accepted')
    onAccepted(dodgeCount)
    void submitQuizResponse({
      answers: [
        {
          questionId: 'mirror-proposal',
          question: 'Người trong gương đồng ý làm người yêu anh nhé?',
          answer: 'Có, em đồng ý! 🪞💛',
        },
      ],
      note: '',
      dodgeCount,
    })
  }, [dodgeCount, onAcceptSound, onAccepted])

  const handleSendCelebrationNote = useCallback(async () => {
    const trimmed = celebrationNote.trim()
    if (!trimmed || sendingNote) return
    onUiTap?.()
    setSendingNote(true)
    await submitQuizResponse({
      answers: [
        {
          questionId: 'mirror-proposal-note',
          question: 'Lời nhắn của Mi Young sau khi đồng ý',
          answer: 'Có, em đồng ý! 🪞💛',
        },
      ],
      note: trimmed,
      dodgeCount,
    })
    setSendingNote(false)
    setNoteSent(true)
  }, [celebrationNote, dodgeCount, onUiTap, sendingNote])

  // GSAP Showcase & Character Choreography
  useEffect(() => {
    const svg = stageRef.current
    if (!svg) return
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        svg.querySelectorAll('.twinkle-star').forEach((star, i) => {
          gsap.to(star, {
            opacity: 0.2 + (i % 3) * 0.14,
            duration: 1.5 + (i % 5) * 0.4,
            repeat: -1,
            yoyo: true,
            delay: (i % 6) * 0.25,
            ease: 'sine.inOut',
          })
        })

        const aurora = svg.querySelector('.proposal-aurora')
        if (aurora) {
          gsap.to(aurora, { x: 24, y: -8, duration: 5.2, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }

        if (phase === 'proposing') {
          const showcase = svg.querySelector('.mirror-showcase')
          const aura = svg.querySelector('.mirror-aura')
          const heart = svg.querySelector('.mirror-heart')
          const boyRoot = svg.querySelector('.boy-propose-root')
          const miRoot = svg.querySelector('.mi-propose-root')
          const offer = svg.querySelector('.boy-mirror-offer')

          if (showcase) {
            gsap.fromTo(
              showcase,
              { scale: 0.65, y: 18, opacity: 0, transformOrigin: '50% 50%' },
              { scale: 1, y: 0, opacity: 1, duration: 0.95, delay: entranceDelaySec, ease: 'back.out(1.4)' },
            )
            gsap.to(showcase, { y: -5, duration: 2.6, delay: entranceDelaySec + 0.95, repeat: -1, yoyo: true, ease: 'sine.inOut' })
          }
          if (aura) {
            gsap.to(aura, { scale: 1.12, opacity: 0.88, transformOrigin: '50% 50%', duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut' })
          }
          if (heart) {
            gsap.to(heart, { scale: 1.1, transformOrigin: '50% 50%', duration: 1.35, repeat: -1, yoyo: true, ease: 'sine.inOut' })
          }
          svg.querySelectorAll('.mirror-sparkle').forEach((sp, i) => {
            gsap.to(sp, { scale: 1.4, opacity: 0.3, transformOrigin: '50% 50%', duration: 1.1 + i * 0.25, repeat: -1, yoyo: true, delay: i * 0.3, ease: 'sine.inOut' })
          })
          if (boyRoot) {
            gsap.fromTo(boyRoot, { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.85, delay: entranceDelaySec + 0.1, ease: 'power2.out' })
          }
          if (miRoot) {
            gsap.fromTo(miRoot, { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.85, delay: entranceDelaySec + 0.15, ease: 'power2.out' })
            gsap.to(miRoot, { y: -3, duration: 2.1, delay: entranceDelaySec + 1.0, repeat: -1, yoyo: true, ease: 'sine.inOut' })
          }
          if (offer) {
            gsap.to(offer, { y: -2.5, rotation: -3, transformOrigin: '0% 50%', duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
          }
        } else {
          const couple = svg.querySelector('.hug-couple')
          const aura = svg.querySelector('.hug-aura')
          if (couple) {
            gsap.fromTo(couple, { scale: 0.78, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.4)' })
            gsap.to(couple, { y: -4, duration: 2.1, delay: 0.85, repeat: -1, yoyo: true, ease: 'sine.inOut' })
          }
          if (aura) {
            gsap.to(aura, { scale: 1.14, opacity: 0.85, transformOrigin: '50% 50%', duration: 2.0, repeat: -1, yoyo: true, ease: 'sine.inOut' })
          }
          ;['.hug-heart-1', '.hug-heart-2', '.hug-heart-3'].forEach((sel, i) => {
            const el = svg.querySelector(sel)
            if (!el) return
            gsap.to(el, { y: -12 - i * 3, scale: 1.12, transformOrigin: '50% 50%', duration: 1.6 + i * 0.25, repeat: -1, yoyo: true, delay: i * 0.22, ease: 'sine.inOut' })
          })
        }
      }
    }, svg)

    return () => ctx.revert()
  }, [entranceDelaySec, phase])

  const teaseText =
    dodgeCount > 0 ? DODGE_TEASES[(dodgeCount - 1) % DODGE_TEASES.length] : null
  const yesScale = Math.min(1.16, 1 + dodgeCount * 0.032)

  return (
    <div className="fixed inset-0 z-55 h-dvh w-screen overflow-hidden bg-[#05060e]">
      {/* 1. Sky Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-1000"
        style={{
          background:
            phase === 'accepted'
              ? 'radial-gradient(ellipse 96% 72% at 50% 28%, #5e2c43 0%, #211226 52%, #07050c 100%)'
              : 'radial-gradient(ellipse 96% 72% at 50% 24%, #263259 0%, #11162b 52%, #05060e 100%)',
        }}
      />

      {/* 2. Animated Proposal / Joyful Hug Vector Stage */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <svg
          ref={stageRef}
          viewBox="0 0 420 760"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="p-diamond-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff9de" stopOpacity="0.88" />
              <stop offset="40%" stopColor="#f5d07a" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#f5d07a" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="p-hug-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffcbd6" stopOpacity="0.62" />
              <stop offset="45%" stopColor="#ffd97d" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#ffd97d" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="p-box-beam" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#fff4cf" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#fff4cf" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="p-gold-metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff1bf" />
              <stop offset="48%" stopColor="#e6b752" />
              <stop offset="100%" stopColor="#b07c22" />
            </linearGradient>
            <linearGradient id="p-mirror-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="32%" stopColor="#d8ecff" />
              <stop offset="68%" stopColor="#a7ccf2" />
              <stop offset="100%" stopColor="#fae7cc" />
            </linearGradient>
            <linearGradient id="p-aurora-1" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#278c6a" stopOpacity="0" />
              <stop offset="36%" stopColor="#35a87e" stopOpacity="0.22" />
              <stop offset="68%" stopColor="#f5d07a" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#f5d07a" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="p-aurora-rose" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#ff8da8" stopOpacity="0" />
              <stop offset="42%" stopColor="#ff9eb0" stopOpacity="0.26" />
              <stop offset="72%" stopColor="#ffd97d" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#ffd97d" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="p-ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={phase === 'accepted' ? '#2c1c2c' : '#1b2638'} />
              <stop offset="44%" stopColor={phase === 'accepted' ? '#160f1c' : '#101422'} />
              <stop offset="100%" stopColor="#05050a" />
            </linearGradient>
          </defs>

          <g className="proposal-camera">
            <g>
              {SKY_STARS.map((s, idx) => (
                <circle
                  key={idx}
                  className="twinkle-star"
                  cx={s.x}
                  cy={s.y}
                  r={s.r}
                  fill="#fff2cf"
                  opacity={s.o}
                />
              ))}
            </g>

            <g className="proposal-aurora">
              <path
                d="M-320 132 Q-40 72 210 124 T760 96 L760 212 Q420 164 210 202 T-320 226 Z"
                fill={phase === 'accepted' ? 'url(#p-aurora-rose)' : 'url(#p-aurora-1)'}
              />
            </g>

            {/* Distant Snow-Dusted Pine Forest */}
            <g fill={phase === 'accepted' ? '#1b1121' : '#0f1728'} opacity="0.72">
              {[
                { x: -190, y: 438, s: 1.15 },
                { x: -90, y: 432, s: 1.25 },
                { x: 18, y: 436, s: 0.92 },
                { x: 392, y: 432, s: 1.05 },
                { x: 488, y: 436, s: 1.22 },
                { x: 590, y: 438, s: 1.0 },
              ].map((t, i) => (
                <g key={i} transform={`translate(${t.x} ${t.y}) scale(${t.s})`}>
                  <polygon points="0,-116 -26,-52 26,-52" />
                  <polygon points="0,-84 -34,-18 34,-18" />
                  <polygon points="0,-50 -42,24 42,24" />
                </g>
              ))}
            </g>

            {/* Panoramic Snowy Hilltop */}
            <path
              d={
                phase === 'accepted'
                  ? 'M-360 326 Q-40 288 210 298 T780 326 L780 940 L-360 940 Z'
                  : 'M-360 404 Q-40 366 210 376 T780 404 L780 940 L-360 940 Z'
              }
              fill="url(#p-ground)"
            />

            {phase === 'proposing' ? (
              <g key="act-propose">
                <GoldenMirrorShowcase />
                <KneelingBoyRig x={132} y={348} scale={0.95} />
                <SurprisedMiYoungRig x={292} y={346} scale={0.95} />
              </g>
            ) : (
              <g key="act-hug">
                <g transform="translate(210 92) scale(0.76)">
                  <circle cx="0" cy="0" r="56" fill="url(#p-hug-aura)" opacity="0.72" />
                  <polygon
                    points="0,-20 5.5,-7 19.5,-5.8 8.8,3.6 12.2,17.5 0,10 -12.2,17.5 -8.8,3.6 -19.5,-5.8 -5.5,-7"
                    fill="#ffeca8"
                    stroke="#fffbf0"
                    strokeWidth="1.2"
                  />
                </g>
                <HuggingCoupleRig />
              </g>
            )}
          </g>
        </svg>
      </div>

      {/* 3. Live 60fps Canvas Snowfall -> Warm Floating Hearts */}
      <StoryAtmosphereCanvas mode={phase === 'accepted' ? 'cozy_hearts' : 'snow_stars'} />

      {/* 4. Top & Bottom Cinematic Gradient Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-25 h-24 bg-gradient-to-b from-[#04050c]/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-[48%] bg-gradient-to-t from-[#04050b] via-[#05060f]/92 to-transparent"
      />

      {/* 5. Top Bar Controls */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-[calc(env(safe-area-inset-top,0px)+0.95rem)] sm:px-6 sm:pt-6">
        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={audioPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
          aria-pressed={audioPlaying}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f5d07a]/28 bg-[#0b0a14]/65 text-[#f5d07a] backdrop-blur-md transition hover:border-[#f5d07a]/60 active:scale-95"
        >
          {audioPlaying ? (
            <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
              <span className="animate-eq-1 h-full w-[2px] origin-bottom rounded-full bg-[#ffd97d]" />
              <span className="animate-eq-2 h-full w-[2px] origin-bottom rounded-full bg-[#ffd97d]" />
              <span className="animate-eq-3 h-full w-[2px] origin-bottom rounded-full bg-[#ffd97d]" />
            </span>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[18px] w-[18px] opacity-85"
              aria-hidden="true"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            onUiTap?.()
            onClose()
          }}
          className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#f5d07a]/26 bg-[#0b0a14]/65 px-3.5 text-xs font-medium text-[#f5e7c6]/85 backdrop-blur-md transition hover:border-[#f5d07a]/55 active:scale-95"
        >
          <span>Cây thông 3D</span>
          <span aria-hidden="true">✕</span>
        </button>
      </header>

      {/* 6. Lower-Third Interactive Proposal / Hug Celebration Card */}
      <main className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[60dvh] w-full max-w-[440px] overflow-y-auto px-4 pb-[calc(env(safe-area-inset-bottom,0px)+0.95rem)] touch-pan-y sm:pb-7">
        {phase === 'proposing' ? (
          <div className="animate-card-reveal rounded-[24px] border border-[#f5d07a]/45 bg-[#0c0b16]/88 p-4 text-center shadow-[0_0_50px_rgba(245,208,122,0.18),0_20px_60px_rgba(0,0,0,0.82)] backdrop-blur-xl sm:p-5">
            <p className="font-story-serif text-[11px] font-semibold tracking-[0.22em] text-[#f5d07a]/90 uppercase">
              MÓN QUÀ ĐẦU TIÊN • GIÁNG SINH NÀY
            </p>
            <h1 className="font-story-serif gold-title-glow mt-1 text-[1.36rem] leading-[1.22] font-semibold sm:text-[1.72rem]">
              “Người trong gương đồng ý
              <br className="sm:hidden" /> làm người yêu anh nhé?”
            </h1>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#f8ecd2]/88 sm:text-[13px]">
              Từ tin nhắn “thời đỉnh cao” 4/12, 11 đêm thức tới 6h sáng, cho tới chiếc gương nhỏ này — Đại Ngãi đến Thủ Dầu Một, anh yêu Mi Young mất rồi ✨
            </p>

            {teaseText && (
              <p
                key={dodgeCount}
                className="animate-card-reveal mt-2 inline-block rounded-full border border-[#f5d07a]/35 bg-[#f5d07a]/12 px-3 py-0.5 text-[11px] font-medium text-[#ffe8ad]"
              >
                {teaseText}
              </p>
            )}

            <div className="mt-3 flex items-center justify-center gap-2.5 sm:mt-4 sm:gap-3">
              <button
                ref={yesBtnRef}
                type="button"
                onClick={handleAccept}
                style={{ transform: `scale(${yesScale})` }}
                className="min-w-[164px] flex-1 cursor-pointer rounded-full border border-[#ffeab0]/90 bg-gradient-to-r from-[#d49d3e] via-[#f5d07a] to-[#d9a446] px-4 py-2.5 text-[13.5px] font-semibold tracking-wide text-[#171005] shadow-[0_0_32px_rgba(245,208,122,0.48)] transition-transform duration-300 hover:brightness-105 active:scale-95 sm:px-5 sm:py-3 sm:text-[14px]"
              >
                Có, em đồng ý! 🪞💛
              </button>

              {!noPos ? (
                <button
                  ref={noBtnRef}
                  type="button"
                  onTouchStart={dodgeNoButton}
                  onPointerDown={dodgeNoButton}
                  onClick={dodgeNoButton}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') dodgeNoButton(e)
                  }}
                  className="min-w-[98px] cursor-pointer touch-none rounded-full border border-white/20 bg-[#171526]/90 px-4 py-2.5 text-[13px] font-medium text-[#f5e7c6]/82 transition hover:border-[#f5d07a]/40 select-none sm:min-w-[104px] sm:px-5 sm:py-3 sm:text-[13.5px]"
                >
                  Không
                </button>
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none min-w-[98px] shrink-0 sm:min-w-[104px]"
                />
              )}
            </div>
          </div>
        ) : (
          <div className="animate-card-reveal rounded-[24px] border border-[#ffbbbd]/45 bg-[#120d1a]/88 p-3.5 text-center shadow-[0_0_55px_rgba(255,168,176,0.22),0_20px_60px_rgba(0,0,0,0.84)] backdrop-blur-xl sm:p-5">
            <p className="font-story-serif text-[10.5px] font-semibold tracking-[0.2em] text-[#ffd97d]/92 uppercase">
              GIÁNG SINH ĐẦU TIÊN • CHỐT ĐƠN NHA MI YOUNG 🪞
            </p>
            <h1 className="font-story-serif gold-title-glow mt-0.5 text-[1.28rem] leading-[1.2] font-semibold sm:text-[1.7rem]">
              Anh yêu Mi Young nhiều lắm! 💛
            </h1>
            <p className="mt-1 text-[12px] leading-snug text-[#faeede]/90 sm:text-[13px]">
              Từ nay hết “chưa là gì của nhau” rồi nha — đợi anh tranh thủ từ Đại Ngãi lên Thủ Dầu Một dẫn em đi ăn đủ món và đón mùa Nô-ên thật ấm áp bên nhau ✨
            </p>

            <div className="mt-1.5 inline-block rounded-full border border-[#ffd97d]/35 bg-[#f5d07a]/12 px-2.5 py-0.5 text-[10.5px] text-[#ffe9b5]">
              {dodgeCount > 0
                ? `😜 Bắt quả tang Mi Young cố bấm nút Không ${dodgeCount} lần nha =)))`
                : '🥰 Bấm Có liền không do dự luôn, thương Mi Young quá trời 💛'}
            </div>

            {!noteSent ? (
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="text"
                  maxLength={220}
                  value={celebrationNote}
                  onChange={(e) => setCelebrationNote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      void handleSendCelebrationNote()
                    }
                  }}
                  placeholder="Nhắn 1 câu cho yêu dấu🖇️ nò..."
                  className="flex-1 rounded-full border border-[#f5d07a]/28 bg-[#181426]/90 px-3 py-1.5 text-xs text-[#fff5dc] placeholder-[#f5e7c6]/45 outline-none focus:border-[#f5d07a]/75 select-text"
                />
                <button
                  type="button"
                  disabled={!celebrationNote.trim() || sendingNote}
                  onClick={() => void handleSendCelebrationNote()}
                  className="cursor-pointer rounded-full border border-[#f5d07a]/55 bg-[#f5d07a]/20 px-3.5 py-1.5 text-xs font-semibold text-[#fff0c6] transition hover:bg-[#f5d07a]/32 active:scale-95 disabled:opacity-40"
                >
                  {sendingNote ? '...' : 'Gửi 💌'}
                </button>
              </div>
            ) : (
              <p className="mt-1.5 text-xs font-medium text-[#b8f7d9]">
                💌 Anh nhận được rồi nha Mi Young ✓
              </p>
            )}

            <button
              type="button"
              onClick={() => {
                onUiTap?.()
                onClose()
              }}
              className="mt-2.5 w-full cursor-pointer rounded-full border border-[#ffeab0]/85 bg-gradient-to-r from-[#d49d3e] via-[#f5d07a] to-[#d9a446] px-5 py-2 text-[12.5px] font-semibold text-[#171005] shadow-[0_0_28px_rgba(245,208,122,0.38)] transition hover:brightness-105 active:scale-[0.98] sm:py-3 sm:text-[13.5px]"
            >
              Quay lại ngắm cây thông 3D 🎄
            </button>
          </div>
        )}
      </main>

      {/* 7. Runaway Fixed-Position "Không" Button */}
      {phase === 'proposing' && noPos && (
        <button
          ref={noBtnRef}
          type="button"
          onTouchStart={dodgeNoButton}
          onPointerDown={dodgeNoButton}
          onClick={dodgeNoButton}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') dodgeNoButton(e)
          }}
          style={{
            left: `${noPos.x}px`,
            top: `${noPos.y}px`,
            transform: `rotate(${noPos.rot.toFixed(1)}deg)`,
            transition:
              'left 240ms cubic-bezier(0.34, 1.56, 0.64, 1), top 240ms cubic-bezier(0.34, 1.56, 0.64, 1), transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
          className="fixed z-70 min-w-[104px] cursor-pointer touch-none rounded-full border border-[#f5d07a]/40 bg-[#171526]/92 px-5 py-2.5 text-[13.5px] font-medium text-[#f5e7c6]/90 shadow-[0_10px_30px_rgba(0,0,0,0.68)] backdrop-blur-md select-none"
        >
          Không 😜
        </button>
      )}
    </div>
  )
}
