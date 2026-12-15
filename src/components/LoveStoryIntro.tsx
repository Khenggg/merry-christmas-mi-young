import gsap from 'gsap'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  LOVE_STORY_CHAPTERS,
  REPLY_MOOD_OPTIONS,
  type StoryChapter,
  type StorySceneId,
} from '../data/story'
import type { QuizAnswerItem } from '../services/responseStore'
import { StoryAtmosphereCanvas, type AtmosphereMode } from './StoryAtmosphereCanvas'

interface LoveStoryIntroProps {
  audioPlaying: boolean
  onToggleAudio: () => void
  onStartStoryMusic?: () => void
  onBeginReveal: (result: {
    answers: QuizAnswerItem[]
    note: string
    dodgeCount: number
  }) => void
  onRevealComplete: () => void
  onChapterSound?: (chapterIndex: number) => void
  onUiTap?: () => void
}

type FullMood = StoryChapter['mood'] | 'epilogue'

const SKY_BACKDROPS: Record<FullMood, string> = {
  midnight:
    'radial-gradient(ellipse 90% 65% at 50% 24%, #152142 0%, #090e20 55%, #04050c 100%)',
  rain_cafe:
    'radial-gradient(ellipse 92% 68% at 46% 32%, #24212c 0%, #101524 52%, #06070d 100%)',
  dorm_night:
    'radial-gradient(ellipse 92% 68% at 50% 30%, #111c33 0%, #090f1f 55%, #04060d 100%)',
  saigon:
    'radial-gradient(ellipse 95% 72% at 52% 40%, #302847 0%, #17162b 54%, #060711 100%)',
  gaming:
    'radial-gradient(ellipse 95% 70% at 50% 34%, #2c1e54 0%, #14132d 52%, #060612 100%)',
  dec_sunset:
    'radial-gradient(ellipse 100% 72% at 50% 28%, #6d4626 0%, #2f202a 52%, #090812 100%)',
  dec_sixth:
    'radial-gradient(ellipse 98% 72% at 50% 30%, #5b2c4b 0%, #25152f 52%, #080612 100%)',
  warm_chat:
    'radial-gradient(ellipse 95% 72% at 50% 38%, #652f3d 0%, #2a162b 54%, #0a0612 100%)',
  wrapped_gold:
    'radial-gradient(ellipse 95% 70% at 50% 26%, #4a371c 0%, #171529 54%, #06060f 100%)',
  distance_sky:
    'radial-gradient(ellipse 100% 70% at 50% 26%, #1f2b54 0%, #121734 52%, #05060f 100%)',
  golden:
    'radial-gradient(ellipse 95% 68% at 50% 26%, #493317 0%, #191426 54%, #06060d 100%)',
  epilogue:
    'radial-gradient(ellipse 95% 65% at 50% 22%, #3a2a18 0%, #141222 55%, #05050b 100%)',
}

/** Deterministic star field covering full panoramic bleed (-340..760) */
const SKY_STARS = [
  { x: -240, y: 74, r: 1.4, o: 0.55 },
  { x: -150, y: 148, r: 1.8, o: 0.72 },
  { x: -60, y: 62, r: 1.2, o: 0.48 },
  { x: 24, y: 88, r: 1.7, o: 0.78 },
  { x: 64, y: 168, r: 1.2, o: 0.52 },
  { x: 96, y: 54, r: 2.0, o: 0.85 },
  { x: 142, y: 122, r: 1.3, o: 0.6 },
  { x: 186, y: 74, r: 1.5, o: 0.7 },
  { x: 224, y: 146, r: 1.8, o: 0.8 },
  { x: 268, y: 66, r: 1.4, o: 0.66 },
  { x: 312, y: 118, r: 2.1, o: 0.88 },
  { x: 356, y: 82, r: 1.3, o: 0.58 },
  { x: 392, y: 174, r: 1.6, o: 0.68 },
  { x: 475, y: 92, r: 1.8, o: 0.74 },
  { x: 580, y: 152, r: 1.4, o: 0.55 },
  { x: 680, y: 84, r: 1.9, o: 0.72 },
] as const

/**
 * Articulated Peanuts-style Boy Rig ("thih đao" / "yêu dấu🖇️")
 * Faithfully matches the uploaded reference: round head + forehead curl, red polo with black zigzag, navy shorts, red diamond kite.
 */
function CharlieBoyRig({
  x,
  y,
  scale = 1,
  mood,
  lookRight = false,
  facingUp = false,
  wearingHeadset = false,
  holdingKite = false,
  holdingPhone = false,
}: {
  x: number
  y: number
  scale?: number
  mood: 'lonely' | 'curious' | 'happy' | 'moved'
  lookRight?: boolean
  facingUp?: boolean
  wearingHeadset?: boolean
  holdingKite?: boolean
  holdingPhone?: boolean
}) {
  const eyeShiftX = lookRight ? 2.8 : 0
  const eyeShiftY = facingUp ? -2.2 : 0

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="boy-root">
        {/* Soft ground shadow */}
        <ellipse cx="0" cy="54" rx="25" ry="6" fill="#04050a" opacity="0.42" />

        {/* Legs, white ankle socks & brown lace-up shoes */}
        <g stroke="#2b1e16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-12" y="34" width="7.5" height="12" rx="3" fill="#fde0c8" />
          <rect x="4.5" y="34" width="7.5" height="12" rx="3" fill="#fde0c8" />
          <rect x="-12.5" y="42" width="8.5" height="6" rx="2" fill="#fffaf0" />
          <rect x="4" y="42" width="8.5" height="6" rx="2" fill="#fffaf0" />
          <ellipse cx="-9" cy="51" rx="9" ry="4.5" fill="#7c4f2d" />
          <ellipse cx="9" cy="51" rx="9" ry="4.5" fill="#7c4f2d" />
        </g>

        {/* Torso: Navy shorts + Red polo shirt with iconic black zigzag stripe */}
        <g className="boy-body" stroke="#2b1e16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Navy shorts */}
          <path d="M-16 25 L-18 39 L-2 39 L0 33 L2 39 L18 39 L16 25 Z" fill="#233a5e" />

          {/* Clean outlined cartoon arms (dark outline FIRST, skin fill SECOND so there is never a dark line down the middle!) */}
          {/* Left arm always rests naturally beside his pocket */}
          <path d="M-20 14 Q-24 22 -23 30" fill="none" stroke="#2b1e16" strokeWidth="9.4" />
          <path d="M-20 14 Q-24 22 -23 30" fill="none" stroke="#fde0c8" strokeWidth="5.0" />
          <circle cx="-23" cy="31" r="3.6" fill="#fde0c8" strokeWidth="2.2" />

          {/* Right arm in default standing pose */}
          {!holdingKite && !holdingPhone && (
            <>
              <path d="M20 14 Q24 22 23 30" fill="none" stroke="#2b1e16" strokeWidth="9.4" />
              <path d="M20 14 Q24 22 23 30" fill="none" stroke="#fde0c8" strokeWidth="5.0" />
              <circle cx="23" cy="31" r="3.6" fill="#fde0c8" strokeWidth="2.2" />
            </>
          )}

          {/* Optional Red Diamond Kite held cleanly in right hand (exact from uploaded reference!) */}
          {holdingKite && (
            <g transform="translate(20 15)">
              <g className="boy-kite">
                {/* Kite string trailing gently */}
                <path
                  d="M19 12 Q24 26 14 38"
                  fill="none"
                  stroke="#f5d07a"
                  strokeWidth="1.6"
                  strokeDasharray="3 2"
                />
                {/* Diamond Red Kite */}
                <g transform="translate(20 -6) rotate(-14)">
                  <polygon
                    points="0,-24 15,0 0,24 -15,0"
                    fill="#df503a"
                    stroke="#2b1e16"
                    strokeWidth="2.3"
                  />
                  <line x1="0" y1="-24" x2="0" y2="24" stroke="#5c2818" strokeWidth="1.6" />
                  <line x1="-15" y1="0" x2="15" y2="0" stroke="#5c2818" strokeWidth="1.6" />
                </g>
                {/* Solid outlined right arm & hand gripping the kite */}
                <path d="M0 0 Q7 5 14 2" fill="none" stroke="#2b1e16" strokeWidth="9.4" />
                <path d="M0 0 Q7 5 14 2" fill="none" stroke="#fde0c8" strokeWidth="5.0" />
                <circle cx="14.5" cy="2" r="3.8" fill="#fde0c8" strokeWidth="2.2" />
              </g>
            </g>
          )}

          {/* Optional Glowing Smartphone held neatly in right hand */}
          {holdingPhone && (
            <>
              <path d="M20 15 Q26 19 21 22" fill="none" stroke="#2b1e16" strokeWidth="9.4" />
              <path d="M20 15 Q26 19 21 22" fill="none" stroke="#fde0c8" strokeWidth="5.0" />
              <g transform="translate(24 18)">
                <rect
                  x="-7"
                  y="-6"
                  width="16"
                  height="11"
                  rx="2.6"
                  transform="rotate(-12 1 0)"
                  fill="#161f38"
                  stroke="#f5d07a"
                  strokeWidth="1.7"
                />
                <rect
                  x="-4.8"
                  y="-3.8"
                  width="11.6"
                  height="6.8"
                  rx="1.3"
                  transform="rotate(-12 1 0)"
                  fill="#ffe5a3"
                  opacity="0.86"
                  stroke="none"
                />
              </g>
              <circle cx="20.5" cy="22" r="3.6" fill="#fde0c8" strokeWidth="2.2" />
            </>
          )}

          {/* Left & Right Red Polo Sleeves layered cleanly over arm shoulders */}
          <path d="M-15 3 L-26 14 L-19 20 L-14 13 Z" fill="#d94632" />
          <path d="M15 3 L26 14 L19 20 L14 13 Z" fill="#d94632" />

          {/* Coral-Red Polo Shirt */}
          <path d="M-17 1 L-20 27 L20 27 L17 1 Z" fill="#d94632" />

          {/* Iconic Black Zigzag Stripe */}
          <path
            d="M-18.5 16 L-12 10.5 L-6 18 L0 10.5 L6 18 L12 10.5 L18.5 16"
            fill="none"
            stroke="#1a1412"
            strokeWidth="4.2"
            strokeLinejoin="miter"
          />

          {/* Shirt Collar */}
          <path d="M-9 1 L0 8 L9 1" fill="#d94632" strokeWidth="2.2" />
        </g>

        {/* Iconic Round Peanuts Head */}
        <g className="boy-head" stroke="#2b1e16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Neck */}
          <rect x="-5" y="-5" width="10" height="8" fill="#fde0c8" strokeWidth="2" />
          {/* Left & right round ears */}
          <ellipse cx="-24.5" cy="-21" rx="5.2" ry="6.5" fill="#fde0c8" />
          <ellipse cx="24.5" cy="-21" rx="5.2" ry="6.5" fill="#fde0c8" />
          {/* Main round head */}
          <ellipse cx="0" cy="-24" rx="25" ry="23.5" fill="#fde0c8" />

          {/* Signature Charlie curly hair squiggle on forehead */}
          <path
            d="M-5 -43 C-1 -48 5 -47 3 -42 C1 -38 -3 -40 -1 -43.5 C2 -46.5 7 -44.5 9 -40.5"
            fill="none"
            stroke="#2b1e16"
            strokeWidth="2.2"
          />

          {/* Subtle eyebrows */}
          <path
            d={mood === 'lonely' ? 'M-13 -33 Q-9 -31 -6 -32' : 'M-13 -34 Q-9 -36 -6 -34'}
            fill="none"
            strokeWidth="1.8"
          />
          <path
            d={mood === 'lonely' ? 'M6 -32 Q9 -31 13 -33' : 'M6 -34 Q9 -36 13 -34'}
            fill="none"
            strokeWidth="1.8"
          />

          {/* Eyes (open + blink pair) */}
          <g className="boy-eye-open" stroke="none">
            <circle cx={-8.5 + eyeShiftX} cy={-24 + eyeShiftY} r="2.4" fill="#2b1e16" />
            <circle cx={8.5 + eyeShiftX} cy={-24 + eyeShiftY} r="2.4" fill="#2b1e16" />
            <circle cx={-7.8 + eyeShiftX} cy={-24.8 + eyeShiftY} r="0.8" fill="#fff" />
            <circle cx={9.2 + eyeShiftX} cy={-24.8 + eyeShiftY} r="0.8" fill="#fff" />
          </g>
          <g className="boy-eye-blink" opacity="0">
            <path d="M-11 -24 Q-8.5 -22 -6 -24" fill="none" strokeWidth="2" />
            <path d="M6 -24 Q8.5 -22 11 -24" fill="none" strokeWidth="2" />
          </g>

          {/* Iconic curved C-shaped Peanuts nose */}
          <path d="M0 -23.5 C4.2 -23.5 4.2 -17.5 0 -17.5" fill="none" strokeWidth="2.2" />

          {/* Soft rosy blush */}
          {mood !== 'lonely' && (
            <g stroke="none">
              <ellipse cx="-15" cy="-17" rx="4.5" ry="2.6" fill="#f39d8b" opacity="0.68" />
              <ellipse cx="15" cy="-17" rx="4.5" ry="2.6" fill="#f39d8b" opacity="0.68" />
            </g>
          )}

          {/* Expressive Mouth */}
          {mood === 'lonely' ? (
            <path d="M-4 -10 Q0 -11.5 4 -10" fill="none" strokeWidth="2.1" />
          ) : mood === 'curious' ? (
            <path d="M-6 -12 Q0 -8 6 -12" fill="none" strokeWidth="2.1" />
          ) : (
            <path d="M-11 -13 Q0 -3.5 11 -13" fill="none" strokeWidth="2.3" />
          )}

          {/* Optional Gaming Headset */}
          {wearingHeadset && (
            <g>
              <path
                d="M-25 -22 C-27 -52 27 -52 25 -22"
                fill="none"
                stroke="#353f61"
                strokeWidth="4.2"
              />
              <rect x="-30" y="-29" width="8.5" height="15" rx="4" fill="#232c47" stroke="#7dd3fc" strokeWidth="1.6" />
              <rect x="21.5" y="-29" width="8.5" height="15" rx="4" fill="#232c47" stroke="#7dd3fc" strokeWidth="1.6" />
              <path d="M23 -16 Q16 -8 8 -10" fill="none" stroke="#93c5fd" strokeWidth="2.1" />
              <circle cx="7" cy="-10" r="2.6" fill="#7dd3fc" stroke="none" />
            </g>
          )}
        </g>
      </g>
    </g>
  )
}

/**
 * Articulated Peanuts-style Mi Young Rig (Sally Brown reference!)
 * Faithfully matches uploaded image 1: golden-blonde upturned bob + curly top hair puff, blue polka-dot dress with back bow, notebook & daisy.
 */
function MiYoungGirlRig({
  x,
  y,
  scale = 1,
  mood = 'happy',
  lookLeft = false,
  facingUp = false,
  wearingHeadset = false,
  holdingNotebook = false,
  holdingPhone = false,
}: {
  x: number
  y: number
  scale?: number
  mood?: 'happy' | 'curious' | 'moved' | 'cheer'
  lookLeft?: boolean
  facingUp?: boolean
  wearingHeadset?: boolean
  holdingNotebook?: boolean
  holdingPhone?: boolean
}) {
  const eyeShiftX = lookLeft ? -2.6 : 0
  const eyeShiftY = facingUp ? -2.2 : 0

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="mi-root">
        {/* Soft ground shadow */}
        <ellipse cx="0" cy="54" rx="25" ry="6" fill="#04050a" opacity="0.42" />

        {/* Legs, white ankle socks & Mary Jane brown shoes */}
        <g stroke="#2b1e16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-11" y="35" width="7" height="11" rx="3" fill="#fde0c8" />
          <rect x="4" y="35" width="7" height="11" rx="3" fill="#fde0c8" />
          <rect x="-11.5" y="42" width="8" height="6" rx="2" fill="#fffaf0" />
          <rect x="3.5" y="42" width="8" height="6" rx="2" fill="#fffaf0" />
          <ellipse cx="-8.5" cy="51" rx="8.8" ry="4.4" fill="#6f4629" />
          <ellipse cx="8.5" cy="51" rx="8.8" ry="4.4" fill="#6f4629" />
        </g>

        {/* Blue Polka-Dot Puffed-Sleeve Dress with Back Ribbon Bow */}
        <g className="mi-body" stroke="#2b1e16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Cute ribbon bow peeking behind waist */}
          <path d="M16 17 L27 12 L24 22 L17 21 Z" fill="#6f9fc4" />
          <path d="M18 21 L26 26 L21 30 L16 24 Z" fill="#5e8eb5" />

          {/* Clean outlined standing / phone arms angled gently outward so both hands clear her flared skirt! */}
          {!holdingNotebook && !holdingPhone && (
            <>
              <path d="M-19 14 Q-24 22 -25 29" fill="none" stroke="#2b1e16" strokeWidth="9.0" />
              <path d="M-19 14 Q-24 22 -25 29" fill="none" stroke="#fde0c8" strokeWidth="4.6" />
              <circle cx="-25.5" cy="30" r="3.5" fill="#fde0c8" strokeWidth="2.1" />

              <path d="M19 14 Q24 22 25 29" fill="none" stroke="#2b1e16" strokeWidth="9.0" />
              <path d="M19 14 Q24 22 25 29" fill="none" stroke="#fde0c8" strokeWidth="4.6" />
              <circle cx="25.5" cy="30" r="3.5" fill="#fde0c8" strokeWidth="2.1" />
            </>
          )}

          {holdingPhone && !holdingNotebook && (
            <>
              <path d="M19 14 Q24 22 25 29" fill="none" stroke="#2b1e16" strokeWidth="9.0" />
              <path d="M19 14 Q24 22 25 29" fill="none" stroke="#fde0c8" strokeWidth="4.6" />
              <circle cx="25.5" cy="30" r="3.5" fill="#fde0c8" strokeWidth="2.1" />

              <path d="M-19 14 Q-26 19 -21 22" fill="none" stroke="#2b1e16" strokeWidth="9.0" />
              <path d="M-19 14 Q-26 19 -21 22" fill="none" stroke="#fde0c8" strokeWidth="4.6" />
            </>
          )}

          {/* Warm Neck connecting head smoothly to collar */}
          <rect x="-4.5" y="-5" width="9" height="8" fill="#fde0c8" strokeWidth="2" />

          {/* Puffed Sleeves */}
          <circle cx="-18" cy="11" r="7.5" fill="#6f9fc4" />
          <circle cx="18" cy="11" r="7.5" fill="#6f9fc4" />

          {/* Flared Polka-Dot Dress */}
          <path d="M-15 2 L-25 36 Q0 41 25 36 L15 2 Z" fill="#6f9fc4" />

          {/* Polka Dots Pattern */}
          <g fill="#3a6b92" stroke="none">
            <circle cx="-8" cy="13" r="2.2" />
            <circle cx="6" cy="11" r="2.2" />
            <circle cx="-2" cy="21" r="2.2" />
            <circle cx="-14" cy="26" r="2.2" />
            <circle cx="11" cy="24" r="2.2" />
            <circle cx="-6" cy="32" r="2.2" />
            <circle cx="4" cy="31" r="2.2" />
            <circle cx="16" cy="32" r="2.1" />
          </g>

          {/* Rounded Peter Pan Collar */}
          <path d="M-9 2 Q-4 9 0 5 Q4 9 9 2" fill="#7cadcf" strokeWidth="2.1" />

          {/* Waist seam */}
          <path d="M-16 19 Q0 22 16 19" fill="none" strokeWidth="2" />

          {/* Optional Spiral Notebook with Daisy Flower & Forearms clasping it cleanly (exact from image 1!) */}
          {holdingNotebook && (
            <g>
              <path d="M-18 15 Q-19 24 -9 24" fill="none" stroke="#2b1e16" strokeWidth="8.8" />
              <path d="M-18 15 Q-19 24 -9 24" fill="none" stroke="#fde0c8" strokeWidth="4.6" />
              <path d="M18 15 Q19 24 9 24" fill="none" stroke="#2b1e16" strokeWidth="8.8" />
              <path d="M18 15 Q19 24 9 24" fill="none" stroke="#fde0c8" strokeWidth="4.6" />

              <g transform="translate(0 18)">
                {/* Little Cream Spiral Notebook */}
                <rect x="-9" y="-5" width="18" height="21" rx="2" fill="#fffaf0" strokeWidth="2" />
                <line x1="-6" y1="-6" x2="-6" y2="-3" strokeWidth="1.6" />
                <line x1="-2" y1="-6" x2="-2" y2="-3" strokeWidth="1.6" />
                <line x1="2" y1="-6" x2="2" y2="-3" strokeWidth="1.6" />
                <line x1="6" y1="-6" x2="6" y2="-3" strokeWidth="1.6" />
                {/* Cute White Daisy Flower tucked into the notebook */}
                <g transform="translate(10 -7)">
                  <circle cx="0" cy="-4.5" r="2.6" fill="#fff" strokeWidth="1.3" />
                  <circle cx="4.2" cy="-1.2" r="2.6" fill="#fff" strokeWidth="1.3" />
                  <circle cx="2.6" cy="3.8" r="2.6" fill="#fff" strokeWidth="1.3" />
                  <circle cx="-2.6" cy="3.8" r="2.6" fill="#fff" strokeWidth="1.3" />
                  <circle cx="-4.2" cy="-1.2" r="2.6" fill="#fff" strokeWidth="1.3" />
                  <circle cx="0" cy="0" r="2.5" fill="#f7cf54" strokeWidth="1.2" />
                </g>
                {/* Little Hands clasping notebook */}
                <circle cx="-8.5" cy="6" r="4.0" fill="#fde0c8" strokeWidth="2.1" />
                <circle cx="8.5" cy="6" r="4.0" fill="#fde0c8" strokeWidth="2.1" />
              </g>
            </g>
          )}

          {/* Optional Glowing Smartphone in left hand */}
          {holdingPhone && !holdingNotebook && (
            <>
              <g transform="translate(-24 18)">
                <rect
                  x="-9"
                  y="-6"
                  width="16"
                  height="11"
                  rx="2.6"
                  transform="rotate(12 -1 0)"
                  fill="#161f38"
                  stroke="#ffadbd"
                  strokeWidth="1.7"
                />
                <rect
                  x="-6.8"
                  y="-3.8"
                  width="11.6"
                  height="6.8"
                  rx="1.3"
                  transform="rotate(12 -1 0)"
                  fill="#ffd2dc"
                  opacity="0.88"
                  stroke="none"
                />
              </g>
              <circle cx="-19.5" cy="22" r="3.5" fill="#fde0c8" strokeWidth="2.1" />
            </>
          )}
        </g>

        {/* Iconic Golden-Blonde Sally Head & Hair */}
        <g className="mi-head" stroke="#2b1e16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Iconic Winged Golden-Blonde Bob (flared upturned tips!) */}
          <path
            d="M-28 -42 C-34 -26 -35 -6 -19 -2 L19 -2 C35 -6 34 -26 28 -42 C20 -46 -20 -46 -28 -42 Z"
            fill="#f7d86c"
          />

          {/* Ears peeking gently */}
          <ellipse cx="-22" cy="-21" rx="4.5" ry="5.5" fill="#fde0c8" />
          <ellipse cx="22" cy="-21" rx="4.5" ry="5.5" fill="#fde0c8" />

          {/* Main Face */}
          <ellipse cx="0" cy="-23" rx="22.5" ry="21.5" fill="#fde0c8" />

          {/* Front Blonde Bangs / Hairline */}
          <path
            d="M-22 -31 C-15 -44 15 -44 22 -31 C13 -39 -13 -39 -22 -31 Z"
            fill="#f7d86c"
          />

          {/* Signature Curly Top Hair Puff/Spiral (exact from reference!) */}
          <g transform="translate(0 -46)">
            <g className="mi-hair-puff">
              <circle cx="0" cy="0" r="10.5" fill="#f7d86c" strokeWidth="2.3" />
              <path
                d="M-6 -2 C-3 -8 4 -8 6 -2 C8 4 1 7 -4 3 C-7 0 -2 -5 3 -2"
                fill="none"
                stroke="#2b1e16"
                strokeWidth="1.9"
              />
            </g>
          </g>

          {/* Subtle eyebrows */}
          <path d="M-11 -32 Q-8 -34 -5 -32" fill="none" strokeWidth="1.7" />
          <path d="M5 -32 Q8 -34 11 -32" fill="none" strokeWidth="1.7" />

          {/* Eyes (open with sweet eyelashes or joyful laughing arcs) */}
          {mood === 'cheer' ? (
            <g>
              <path d="M-12 -23 Q-8 -28 -4 -23" fill="none" strokeWidth="2.2" />
              <path d="M4 -23 Q8 -28 12 -23" fill="none" strokeWidth="2.2" />
            </g>
          ) : (
            <>
              <g className="mi-eye-open">
                <circle cx={-8 + eyeShiftX} cy={-23 + eyeShiftY} r="2.3" fill="#2b1e16" stroke="none" />
                <circle cx={8 + eyeShiftX} cy={-23 + eyeShiftY} r="2.3" fill="#2b1e16" stroke="none" />
                <circle cx={-7.3 + eyeShiftX} cy={-23.8 + eyeShiftY} r="0.75" fill="#fff" stroke="none" />
                <circle cx={8.7 + eyeShiftX} cy={-23.8 + eyeShiftY} r="0.75" fill="#fff" stroke="none" />
                {/* Cute outer eyelashes */}
                <path d="M-11 -24.5 L-13.2 -26" strokeWidth="1.5" />
                <path d="M11 -24.5 L13.2 -26" strokeWidth="1.5" />
              </g>
              <g className="mi-eye-blink" opacity="0">
                <path d="M-10.5 -23 Q-8 -21 -5.5 -23" fill="none" strokeWidth="2" />
                <path d="M5.5 -23 Q8 -21 10.5 -23" fill="none" strokeWidth="2" />
              </g>
            </>
          )}

          {/* Tiny curved Peanuts nose */}
          <path d="M0 -22.5 C3.8 -22.5 3.8 -17 0 -17" fill="none" strokeWidth="2.1" />

          {/* Rosy cheeks */}
          <g stroke="none">
            <ellipse cx="-14" cy="-16" rx="4.6" ry="2.6" fill="#f49a8b" opacity="0.76" />
            <ellipse cx="14" cy="-16" rx="4.6" ry="2.6" fill="#f49a8b" opacity="0.76" />
          </g>

          {/* Radiant Smile */}
          <path
            d={mood === 'curious' ? 'M-6 -11.5 Q0 -7.5 6 -11.5' : 'M-10.5 -12.5 Q0 -3.5 10.5 -12.5'}
            fill="none"
            strokeWidth="2.2"
          />

          {/* Optional Rose-Gold Gaming Headset */}
          {wearingHeadset && (
            <g>
              <path
                d="M-24 -22 C-26 -50 26 -50 24 -22"
                fill="none"
                stroke="#6b2f4d"
                strokeWidth="4"
              />
              <rect x="-29" y="-29" width="8" height="15" rx="4" fill="#462038" stroke="#ffadbd" strokeWidth="1.6" />
              <rect x="21" y="-29" width="8" height="15" rx="4" fill="#462038" stroke="#ffadbd" strokeWidth="1.6" />
              <path d="M-22 -16 Q-15 -8 -7 -10" fill="none" stroke="#ffadbd" strokeWidth="2.1" />
              <circle cx="-6" cy="-10" r="2.6" fill="#ffadbd" stroke="none" />
            </g>
          )}
        </g>
      </g>
    </g>
  )
}

/**
 * Full-Viewport Animated SVG Short Film Stage across ALL 10 Mi Young chapters & Epilogue!
 */
function AnimatedVectorStage({
  sceneId,
  isEpilogue,
  stageRef,
}: {
  sceneId: StorySceneId
  isEpilogue: boolean
  stageRef: React.RefObject<SVGSVGElement | null>
}) {
  return (
    <svg
      ref={stageRef}
      viewBox="0 0 420 760"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="s-moon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6d4" stopOpacity="0.88" />
          <stop offset="35%" stopColor="#f5d07a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#f5d07a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s-sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff7d4" stopOpacity="0.96" />
          <stop offset="38%" stopColor="#ffba66" stopOpacity="0.54" />
          <stop offset="72%" stopColor="#e87a5e" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#e87a5e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s-warm-lamp" cx="50%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffdfa0" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#ffdfa0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s-hill-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b2640" />
          <stop offset="45%" stopColor="#0f1526" />
          <stop offset="100%" stopColor="#05060c" />
        </linearGradient>
        <linearGradient id="s-hill-warm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#35252b" />
          <stop offset="45%" stopColor="#1b131d" />
          <stop offset="100%" stopColor="#07060d" />
        </linearGradient>
        <linearGradient id="s-aurora" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#278c6a" stopOpacity="0" />
          <stop offset="32%" stopColor="#32a880" stopOpacity="0.26" />
          <stop offset="68%" stopColor="#f5d07a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#f5d07a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="s-bridge-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8fbaff" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#ffe59e" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffadc0" stopOpacity="0.24" />
        </linearGradient>
      </defs>

      <g className="scene-camera">
        {/* Universal Twinkling Night Sky Stars */}
        <g>
          {SKY_STARS.map((s, idx) => (
            <circle
              key={idx}
              className="twinkle-star"
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="#fff3cf"
              opacity={s.o}
            />
          ))}
        </g>

        {/* ========== MỞ ĐẦU: Starry Winter Sky — Boy with Kite thinking of Mi Young for 2+ Years ========== */}
        {!isEpilogue && sceneId === 'prologue' && (
          <g>
            {/* Glowing crescent moon & warm memory halo */}
            <circle cx="315" cy="146" r="102" fill="url(#s-moon-glow)" opacity="0.65" />
            <path d="M308 118 A28 28 0 1 0 336 156 A21 21 0 1 1 308 118 Z" fill="#fff3c8" />

            {/* Subtle golden dream bubble of Mi Young right in the starry sky (outer translate + inner GSAP float!) */}
            <g transform="translate(298 228)">
              <g className="dream-miyoung" opacity="0.94">
                <circle cx="0" cy="0" r="46" fill="#231c38" fillOpacity="0.66" stroke="#f5d07a" strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="4 4" />
                <g transform="translate(0 6) scale(0.68)">
                  <MiYoungGirlRig x={0} y={0} mood="happy" holdingNotebook />
                </g>
              </g>
            </g>

            {/* Distant winter pine trees */}
            <g fill="#0c1324" opacity="0.72">
              {[
                { x: -160, y: 378, s: 1.1 },
                { x: -45, y: 372, s: 1.2 },
                { x: 48, y: 376, s: 0.9 },
                { x: 378, y: 374, s: 1.0 },
                { x: 488, y: 378, s: 1.15 },
              ].map((t, i) => (
                <g key={i} transform={`translate(${t.x} ${t.y}) scale(${t.s})`}>
                  <polygon points="0,-108 -24,-46 24,-46" />
                  <polygon points="0,-78 -32,-14 32,-14" />
                  <polygon points="0,-46 -40,26 40,26" />
                </g>
              ))}
            </g>

            {/* Snowy hill */}
            <path d="M-360 364 Q-40 324 210 336 T780 364 L780 860 L-360 860 Z" fill="url(#s-hill-dark)" />

            {/* Charlie-style Boy standing on hill holding his red kite, gazing warmly up-right */}
            <CharlieBoyRig x={138} y={288} scale={1.04} mood="curious" lookRight facingUp holdingKite />
          </g>
        )}

        {/* ========== CHƯƠNG I: Walking Alone in Rainy Winter Dusk ========== */}
        {!isEpilogue && sceneId === 'winter_alone' && (
          <g>
            {/* Glowing vintage streetlamp */}
            <g transform="translate(324 114)">
              <circle cx="0" cy="24" r="105" fill="url(#s-warm-lamp)" className="street-lamp-glow" />
              <line x1="0" y1="26" x2="0" y2="250" stroke="#28344f" strokeWidth="5" />
              <path d="M-16 26 L16 26 L10 6 L-10 6 Z" fill="#ffe7a8" opacity="0.9" stroke="#2b1e16" strokeWidth="2" />
            </g>

            {/* Empty winter park bench */}
            <g transform="translate(105 318)" opacity="0.62">
              <rect x="-42" y="-12" width="84" height="7" rx="3" fill="#3a2f3d" />
              <rect x="-42" y="-2" width="84" height="7" rx="3" fill="#3a2f3d" />
              <rect x="-36" y="5" width="5" height="22" fill="#231c29" />
              <rect x="31" y="5" width="5" height="22" fill="#231c29" />
            </g>

            {/* Wet wintry footpath */}
            <path d="M-360 356 Q-40 328 210 338 T780 356 L780 860 L-360 860 Z" fill="url(#s-hill-dark)" />
            <ellipse cx="210" cy="364" rx="140" ry="12" fill="#ffe5a3" opacity="0.08" />

            {/* Boy walking quietly alone with kite */}
            <CharlieBoyRig x={210} y={292} scale={1.06} mood="lonely" holdingKite />
          </g>
        )}

        {/* ========== CHƯƠNG II: Late-Night Room, 4/12 Courage to Message ========== */}
        {!isEpilogue && sceneId === 'night_owl_dec4' && (
          <g>
            {/* Bedroom night window */}
            <g transform="translate(210 182)">
              <rect x="-118" y="-82" width="236" height="148" rx="12" fill="#0b1329" stroke="#2b3a5e" strokeWidth="3.5" />
              <line x1="0" y1="-82" x2="0" y2="66" stroke="#2b3a5e" strokeWidth="2.8" />
              <line x1="-118" y1="-8" x2="118" y2="-8" stroke="#2b3a5e" strokeWidth="2.8" />
              <path d="M62 -56 A18 18 0 1 0 82 -32 A14 14 0 1 1 62 -56 Z" fill="#fff2c4" opacity="0.88" />
              <circle cx="-68" cy="-50" r="2" fill="#fff4cf" />
              <circle cx="-34" cy="-28" r="1.6" fill="#fff4cf" />
            </g>

            {/* Warm floor & desk surface */}
            <path d="M-360 358 L780 358 L780 860 L-360 860 Z" fill="#0d1324" />
            <circle cx="230" cy="296" r="95" fill="url(#s-moon-glow)" className="dorm-phone-glow" opacity="0.46" />

            {/* Floating glowing first message bubble "Thời đỉnh cao" (outer translate + inner GSAP!) */}
            <g transform="translate(268 222)">
              <g className="first-msg-bubble">
                <rect x="-78" y="-20" width="156" height="40" rx="20" fill="#182240" stroke="#ffd97d" strokeWidth="1.8" />
                <text x="0" y="4" textAnchor="middle" fill="#fff3d2" fontSize="13.5" fontWeight="600">
                  “Thời đỉnh cao” ✨
                </text>
              </g>
            </g>

            {/* Boy holding glowing phone late at night */}
            <CharlieBoyRig x={156} y={292} scale={1.04} mood="curious" lookRight holdingPhone />
          </g>
        )}

        {/* ========== CHƯƠNG III: Morning Sunlight — Mi Young Brings Warmth ========== */}
        {!isEpilogue && sceneId === 'morning_sunlight' && (
          <g>
            {/* Radiant golden sunrise breaking through winter clouds */}
            <circle cx="210" cy="192" r="168" fill="url(#s-sun-glow)" className="sunset-glow" />
            <circle cx="210" cy="192" r="46" fill="#fff4cb" opacity="0.9" />

            {/* Parting winter clouds */}
            <g className="cloud-part-l" fill="#2b2135" opacity="0.72">
              <ellipse cx="78" cy="198" rx="84" ry="26" />
              <ellipse cx="122" cy="210" rx="54" ry="20" />
            </g>
            <g className="cloud-part-r" fill="#2b2135" opacity="0.72">
              <ellipse cx="342" cy="194" rx="86" ry="26" />
              <ellipse cx="298" cy="208" rx="54" ry="20" />
            </g>

            {/* Warm golden meadow hill */}
            <path d="M-360 360 Q-40 326 210 336 T780 360 L780 860 L-360 860 Z" fill="url(#s-hill-warm)" />

            {/* Boy smiling brightly as Mi Young steps in with her daisy notebook */}
            <CharlieBoyRig x={144} y={294} scale={1.02} mood="happy" lookRight />
            <g className="mi-enter">
              <MiYoungGirlRig x={274} y={292} scale={1.02} mood="happy" lookLeft holdingNotebook />
            </g>
          </g>
        )}

        {/* ========== CHƯƠNG IV: Liên Quân Night & "Alo ông ơi game nè ông" ========== */}
        {!isEpilogue && sceneId === 'game_night' && (
          <g>
            {/* Neon Arcade Ring Glow */}
            <circle cx="210" cy="228" r="142" fill="#7c3aed" opacity="0.14" />

            {/* Floating Voice Call & Nickname Pills (outer translate + inner GSAP!) */}
            <g transform="translate(210 140)">
              <g className="sss-badge">
                <rect x="-132" y="-20" width="264" height="40" rx="20" fill="#1b1436" stroke="#ffd97d" strokeWidth="1.8" />
                <text x="0" y="5" textAnchor="middle" fill="#ffe7a8" fontSize="13.5" fontWeight="600">
                  📞 “Alo ông ơi game nè ông”
                </text>
              </g>
            </g>

            {/* 4:18 · 10/12 Nickname Pill */}
            <g transform="translate(210 186)">
              <g className="chat-lantern-1">
                <rect x="-112" y="-14" width="224" height="28" rx="14" fill="#2c1738" stroke="#ffadbd" strokeWidth="1.4" />
                <text x="0" y="4" textAnchor="middle" fill="#ffd8e2" fontSize="11.5" fontWeight="600">
                  04:18 · 10/12 • Biệt danh: “thih đao”
                </text>
              </g>
            </g>

            {/* Live Audio Equalizer Bars between them */}
            <g transform="translate(210 236)">
              {[-28, -18, -8, 2, 12, 22].map((bx, i) => (
                <rect
                  key={i}
                  className="mic-eq-bar"
                  x={bx}
                  y={-16}
                  width="5"
                  height="32"
                  rx="2.5"
                  fill={i % 2 === 0 ? '#7dd3fc' : '#ffadbd'}
                />
              ))}
            </g>

            {/* Ground */}
            <path d="M-360 364 Q-40 334 210 342 T780 364 L780 860 L-360 860 Z" fill="#121126" />

            {/* Boy & Mi Young wearing gaming headsets! */}
            <CharlieBoyRig x={118} y={292} scale={1.0} mood="happy" lookRight wearingHeadset />
            <MiYoungGirlRig x={302} y={290} scale={1.0} mood="cheer" lookLeft wearingHeadset />
          </g>
        )}

        {/* ========== CHƯƠNG V: 4:18 · 12/12 Late-Night Confession ========== */}
        {!isEpilogue && sceneId === 'dec12_confession' && (
          <g>
            {/* Glowing romantic rose-gold halo */}
            <circle cx="210" cy="256" r="142" fill="url(#s-sun-glow)" className="sixth-halo" opacity="0.46" />

            {/* Floating beating heart between them (outer translate + inner GSAP!) */}
            <g transform="translate(210 264)">
              <g className="sixth-heart">
                <path
                  d="M0 16 C-16 2 -28 -8 -28 -20 C-28 -30 -20 -36 -11 -36 C-5 -36 0 -31 0 -26 C0 -31 5 -36 11 -36 C20 -36 28 -30 28 -20 C28 -8 16 2 0 16 Z"
                  fill="#ff8fa8"
                  stroke="#fff2cf"
                  strokeWidth="2.2"
                />
              </g>
            </g>

            <path d="M-360 374 Q-40 344 210 352 T780 374 L780 860 L-360 860 Z" fill="url(#s-hill-warm)" />

            <CharlieBoyRig x={136} y={306} scale={1.0} mood="moved" lookRight holdingPhone />
            <MiYoungGirlRig x={286} y={304} scale={1.0} mood="happy" lookLeft holdingPhone />
          </g>
        )}

        {/* ========== CHƯƠNG VI: 13/12 "yêu dấu🖇️" & Public on TikTok ========== */}
        {!isEpilogue && sceneId === 'dec13_public' && (
          <g>
            {/* Warm String Fairy Lights */}
            <path d="M-20 198 Q210 232 440 198" fill="none" stroke="#f5d07a" strokeOpacity="0.45" strokeWidth="1.6" />
            {[46, 108, 174, 246, 312, 374].map((bx, i) => (
              <circle
                key={i}
                className="fairy-bulb"
                cx={bx}
                cy={210 + Math.sin((i / 5) * Math.PI) * 14}
                r="4.5"
                fill={i % 2 === 0 ? '#ffe79e' : '#ffadbd'}
              />
            ))}

            {/* Floating real memories (outer translate + inner GSAP!) */}
            <g transform="translate(114 238)">
              <g className="chat-lantern-1">
                <rect x="-78" y="-15" width="156" height="30" rx="15" fill="#26142a" stroke="#ffd97d" strokeWidth="1.4" />
                <text x="0" y="4" textAnchor="middle" fill="#ffe7a8" fontSize="11.5" fontWeight="600">
                  13/12 • “yêu dấu🖇️”
                </text>
              </g>
            </g>
            <g transform="translate(304 238)">
              <g className="chat-lantern-2">
                <rect x="-82" y="-15" width="164" height="30" rx="15" fill="#26142a" stroke="#ffadbd" strokeWidth="1.4" />
                <text x="0" y="4" textAnchor="middle" fill="#ffd8e2" fontSize="11.5" fontWeight="600">
                  Công khai TikTok ✨
                </text>
              </g>
            </g>

            <path d="M-360 374 Q-40 344 210 352 T780 374 L780 860 L-360 860 Z" fill="url(#s-hill-warm)" />

            <CharlieBoyRig x={156} y={308} scale={1.02} mood="happy" lookRight />
            <MiYoungGirlRig x={264} y={306} scale={1.02} mood="cheer" lookLeft />
          </g>
        )}

        {/* ========== CHƯƠNG VII: 11 Nights & 6:00 AM Record (Stats Showcase — zero overlap!) ========== */}
        {!isEpilogue && sceneId === 'our_records' && (
          <g>
            {/* Rotating Celestial Golden Rings behind stats */}
            <g transform="translate(210 218)" opacity="0.32">
              <circle className="wrapped-ring-1" cx="0" cy="0" r="142" fill="none" stroke="#ffd97d" strokeWidth="1.5" strokeDasharray="8 10" />
              <circle className="wrapped-ring-2" cx="0" cy="0" r="106" fill="none" stroke="#ffadbd" strokeWidth="1.2" />
            </g>

            <path d="M-360 404 Q-40 376 210 384 T780 404 L780 860 L-360 860 Z" fill="url(#s-hill-warm)" />

            {/* Cleanly positioned below the compact 2x2 stats HUD so BOTH faces are 100% clear! */}
            <CharlieBoyRig x={156} y={366} scale={0.78} mood="happy" lookRight />
            <MiYoungGirlRig x={264} y={364} scale={0.78} mood="cheer" lookLeft />
          </g>
        )}

        {/* ========== CHƯƠNG VIII: Đại Ngãi — Thủ Dầu Một Starlight Bridge ========== */}
        {!isEpilogue && sceneId === 'distance_food' && (
          <g>
            {/* Luminous Starlight Arch Bridge connecting Đại Ngãi <-> Thủ Dầu Một */}
            <path
              d="M96 318 Q210 198 324 318"
              fill="none"
              stroke="url(#s-bridge-gold)"
              strokeWidth="3.2"
              strokeDasharray="6 6"
            />

            {/* Gliding Paper Airplane carrying sweet wishes */}
            <g className="paper-plane">
              <polygon points="-14,6 16,0 -10,-9 -6,0" fill="#fff5d6" stroke="#d49d3e" strokeWidth="1.4" />
            </g>

            {/* Twin Hills (Đại Ngãi left & Thủ Dầu Một right) */}
            <path d="M-360 370 Q40 330 172 368 L172 860 L-360 860 Z" fill="url(#s-hill-dark)" />
            <path d="M248 368 Q380 330 780 370 L780 860 L248 860 Z" fill="url(#s-hill-warm)" />
            <path d="M-360 378 L780 378 L780 860 L-360 860 Z" fill="#070812" />

            <CharlieBoyRig x={110} y={304} scale={0.98} mood="happy" lookRight facingUp />
            <MiYoungGirlRig x={310} y={302} scale={0.98} mood="happy" lookLeft facingUp holdingNotebook />
          </g>
        )}

        {/* ========== CHƯƠNG IX & EPILOGUE: Christmas Aurora & Shining Golden Star ========== */}
        {(isEpilogue || sceneId === 'christmas_wish') && (
          <g>
            {/* Drifting Northern Aurora Ribbon */}
            <g className="aurora-band">
              <path
                d="M-320 124 Q-40 66 210 118 T760 90 L760 206 Q420 158 210 196 T-320 220 Z"
                fill="url(#s-aurora)"
              />
            </g>

            {/* Radiant 5-Pointed Christmas Star (outer translate + inner GSAP!) */}
            <g transform={`translate(210 ${isEpilogue ? 138 : 156})`}>
              <g className="hero-star">
                <circle className="star-halo-pulse" cx="0" cy="0" r="64" fill="url(#s-moon-glow)" opacity="0.8" />
                <polygon
                  points="0,-24 6.5,-8.5 23,-7 10.5,4.2 14.5,21 0,12 -14.5,21 -10.5,4.2 -23,-7 -6.5,-8.5"
                  fill="#ffeca8"
                  stroke="#fffbf0"
                  strokeWidth="1.3"
                />
              </g>
            </g>

            {/* Distant Snow-Dusted Pine Trees */}
            <g fill="#12182b" opacity="0.72">
              {[
                { x: -160, y: 374, s: 1.1 },
                { x: -42, y: 370, s: 1.2 },
                { x: 46, y: 372, s: 0.9 },
                { x: 374, y: 370, s: 1.0 },
                { x: 472, y: 374, s: 1.15 },
              ].map((t, i) => (
                <g key={i} transform={`translate(${t.x} ${t.y}) scale(${t.s})`}>
                  <polygon points="0,-108 -24,-46 24,-46" />
                  <polygon points="0,-78 -32,-14 32,-14" />
                  <polygon points="0,-46 -40,26 40,26" />
                </g>
              ))}
            </g>

            {/* Snowy Hilltop */}
            <path
              d={
                isEpilogue
                  ? 'M-360 352 Q-40 314 210 324 T780 352 L780 860 L-360 860 Z'
                  : 'M-360 364 Q-40 328 210 338 T780 364 L780 860 L-360 860 Z'
              }
              fill="url(#s-hill-warm)"
            />

            {/* Boy & Mi Young standing happily together under the Christmas Star! */}
            <CharlieBoyRig
              x={168}
              y={isEpilogue ? 264 : 294}
              scale={isEpilogue ? 0.94 : 1.02}
              mood="happy"
              lookRight
            />
            <MiYoungGirlRig
              x={252}
              y={isEpilogue ? 262 : 292}
              scale={isEpilogue ? 0.94 : 1.02}
              mood="cheer"
              lookLeft
            />
          </g>
        )}
      </g>
    </svg>
  )
}

export function LoveStoryIntro({
  audioPlaying,
  onToggleAudio,
  onStartStoryMusic,
  onBeginReveal,
  onRevealComplete,
  onChapterSound,
  onUiTap,
}: LoveStoryIntroProps) {
  const [step, setStep] = useState(0)
  const [autoPlay, setAutoPlay] = useState(false)
  const [selectedMood, setSelectedMood] = useState<string>(REPLY_MOOD_OPTIONS[0].value)
  const [note, setNote] = useState('')
  const [revealing, setRevealing] = useState(false)

  const containerRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<SVGSVGElement | null>(null)
  const subtitleRef = useRef<HTMLDivElement | null>(null)
  const overlayRef = useRef<HTMLDivElement | null>(null)

  const totalSteps = LOVE_STORY_CHAPTERS.length + 1
  const isEpilogue = step >= LOVE_STORY_CHAPTERS.length
  const currentChapter = !isEpilogue ? LOVE_STORY_CHAPTERS[step] : null
  const activeMood: FullMood = currentChapter ? currentChapter.mood : 'epilogue'
  const activeSceneId: StorySceneId = currentChapter ? currentChapter.id : 'christmas_wish'
  const activeAtmosphere: AtmosphereMode = currentChapter
    ? currentChapter.atmosphere
    : 'snow_stars'

  // Optional YouTube-style Auto-Play cinema pacing
  useEffect(() => {
    if (!autoPlay || isEpilogue || revealing || !currentChapter) return
    const timer = window.setTimeout(() => {
      const nextStep = Math.min(step + 1, totalSteps - 1)
      onChapterSound?.(nextStep)
      setStep(nextStep)
    }, currentChapter.autoPlayMs)
    return () => window.clearTimeout(timer)
  }, [autoPlay, currentChapter, isEpilogue, onChapterSound, revealing, step, totalSteps])

  // Contextual HUD overlay stagger pop-in
  useEffect(() => {
    const el = overlayRef.current
    if (!el) return
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.hud-pop')
      if (items.length === 0) return
      if (reducedMotion) {
        gsap.set(items, { opacity: 1, y: 0, scale: 1 })
        return
      }
      gsap.fromTo(
        items,
        { opacity: 0, y: 12, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.16,
          delay: 0.14,
          ease: 'power2.out',
        },
      )
    }, el)

    return () => ctx.revert()
  }, [step])

  // GSAP Character & Scene Choreography
  useEffect(() => {
    const svg = stageRef.current
    if (!svg) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const cam = svg.querySelector('.scene-camera')
      if (cam && !reducedMotion) {
        gsap.fromTo(
          cam,
          { scale: 1.045, y: 8, transformOrigin: '210px 300px' },
          { scale: 1, y: 0, duration: 7.5, ease: 'power1.out' },
        )
      }

      if (!reducedMotion) {
        svg.querySelectorAll('.twinkle-star').forEach((star, i) => {
          gsap.to(star, {
            opacity: 0.18 + (i % 3) * 0.14,
            duration: 1.4 + (i % 5) * 0.45,
            repeat: -1,
            yoyo: true,
            delay: (i % 7) * 0.28,
            ease: 'sine.inOut',
          })
        })
      }

      // Character breathing & natural blink
      const boyRoot = svg.querySelector('.boy-root')
      const boyHead = svg.querySelector('.boy-head')
      const boyKite = svg.querySelector('.boy-kite')
      const miRoot = svg.querySelector('.mi-root')
      const miHead = svg.querySelector('.mi-head')
      const miHairPuff = svg.querySelector('.mi-hair-puff')

      if (!reducedMotion) {
        if (boyRoot) {
          gsap.to(boyRoot, { y: -3, duration: 2.3, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }
        if (miRoot) {
          gsap.to(miRoot, { y: -3.2, duration: 2.1, delay: 0.35, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }
        if (boyHead) {
          gsap.to(boyHead, { rotation: 2.2, transformOrigin: '50% 88%', duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }
        if (miHead) {
          gsap.to(miHead, { rotation: -2.4, transformOrigin: '50% 88%', duration: 2.6, delay: 0.25, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }
        if (miHairPuff) {
          gsap.to(miHairPuff, { rotation: 4, transformOrigin: '50% 85%', duration: 2.0, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }
        if (boyKite) {
          gsap.to(boyKite, { rotation: 4.5, y: -3, transformOrigin: '10% 80%', duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }

        // Natural blink loops
        const setupBlink = (openSel: string, blinkSel: string, initialDelay: number) => {
          const open = svg.querySelector(openSel)
          const closed = svg.querySelector(blinkSel)
          if (!open || !closed) return
          const tl = gsap.timeline({ repeat: -1, repeatDelay: 3.1 + initialDelay, delay: initialDelay })
          tl.set(open, { opacity: 0 }).set(closed, { opacity: 1 })
          tl.to({}, { duration: 0.13 })
          tl.set(open, { opacity: 1 }).set(closed, { opacity: 0 })
        }
        setupBlink('.boy-eye-open', '.boy-eye-blink', 0.9)
        setupBlink('.mi-eye-open', '.mi-eye-blink', 1.7)
      }

      // Scene-specific motion
      if (activeSceneId === 'prologue' && !reducedMotion) {
        const dream = svg.querySelector('.dream-miyoung')
        if (dream) {
          gsap.to(dream, { y: -7, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }
      }

      if (activeSceneId === 'night_owl_dec4' && !reducedMotion) {
        const glow = svg.querySelector('.dorm-phone-glow')
        const msg = svg.querySelector('.first-msg-bubble')
        if (glow) gsap.to(glow, { opacity: 0.72, scale: 1.08, transformOrigin: '50% 50%', duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        if (msg) {
          gsap.fromTo(msg, { y: 12, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.85, delay: 0.45, ease: 'back.out(1.4)' })
        }
      }

      if (activeSceneId === 'morning_sunlight' && !reducedMotion) {
        const cloudL = svg.querySelector('.cloud-part-l')
        const cloudR = svg.querySelector('.cloud-part-r')
        const sun = svg.querySelector('.sunset-glow')
        const miEnter = svg.querySelector('.mi-enter')
        if (cloudL) gsap.to(cloudL, { x: -52, opacity: 0.28, duration: 2.8, ease: 'power2.out' })
        if (cloudR) gsap.to(cloudR, { x: 52, opacity: 0.28, duration: 2.8, ease: 'power2.out' })
        if (sun) gsap.fromTo(sun, { scale: 0.82, opacity: 0.65, transformOrigin: '50% 50%' }, { scale: 1.08, opacity: 1, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        if (miEnter) gsap.fromTo(miEnter, { x: 42, opacity: 0 }, { x: 0, opacity: 1, duration: 1.15, ease: 'power2.out' })
      }

      if (activeSceneId === 'game_night' && !reducedMotion) {
        const badge = svg.querySelector('.sss-badge')
        if (badge) gsap.fromTo(badge, { scale: 0.78, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.5)' })
        svg.querySelectorAll('.mic-eq-bar').forEach((bar, i) => {
          gsap.fromTo(
            bar,
            { scaleY: 0.28, transformOrigin: '50% 50%' },
            { scaleY: 1.0, duration: 0.34 + (i % 3) * 0.1, repeat: -1, yoyo: true, delay: i * 0.08, ease: 'sine.inOut' },
          )
        })
      }

      if (activeSceneId === 'dec12_confession' && !reducedMotion) {
        const heart = svg.querySelector('.sixth-heart')
        if (heart) {
          gsap.fromTo(heart, { scale: 0.45, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.8, delay: 0.35, ease: 'back.out(1.6)' })
          gsap.to(heart, { scale: 1.14, y: -5, duration: 1.4, delay: 1.15, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }
      }

      if (activeSceneId === 'dec13_public' && !reducedMotion) {
        gsap.fromTo(svg.querySelectorAll('.fairy-bulb'), { scale: 0, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.08, delay: 0.25, ease: 'power2.out' })
        ;['.chat-lantern-1', '.chat-lantern-2'].forEach((sel, i) => {
          const el = svg.querySelector(sel)
          if (!el) return
          gsap.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.65, delay: 0.25 + i * 0.3, ease: 'power2.out' })
          gsap.to(el, { y: -5, duration: 2.3 + i * 0.3, delay: 0.9 + i * 0.3, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        })
      }

      if (activeSceneId === 'our_records' && !reducedMotion) {
        const r1 = svg.querySelector('.wrapped-ring-1')
        const r2 = svg.querySelector('.wrapped-ring-2')
        if (r1) gsap.to(r1, { rotation: 360, transformOrigin: '50% 50%', duration: 36, repeat: -1, ease: 'none' })
        if (r2) gsap.to(r2, { scale: 1.06, opacity: 0.24, transformOrigin: '50% 50%', duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      }

      if (activeSceneId === 'distance_food' && !reducedMotion) {
        const plane = svg.querySelector('.paper-plane')
        if (plane) {
          gsap.fromTo(
            plane,
            { x: 108, y: 318, rotation: -32, opacity: 0 },
            {
              keyframes: [
                { x: 162, y: 264, rotation: -16, opacity: 1, duration: 1.05, ease: 'sine.out' },
                { x: 214, y: 248, rotation: 2, opacity: 1, duration: 1.05, ease: 'sine.inOut' },
                { x: 274, y: 274, rotation: 24, opacity: 1, duration: 1.05, ease: 'sine.in' },
                { x: 312, y: 316, rotation: 34, opacity: 0, duration: 0.7, ease: 'power1.in' },
              ],
              repeat: -1,
              repeatDelay: 0.6,
            },
          )
        }
      }

      if ((activeSceneId === 'christmas_wish' || isEpilogue) && !reducedMotion) {
        const heroStar = svg.querySelector('.hero-star')
        if (heroStar && !isEpilogue) {
          gsap.fromTo(heroStar, { y: 32, scale: 0.55, opacity: 0, transformOrigin: '50% 50%' }, { y: 0, scale: 1, opacity: 1, duration: 1.35, ease: 'power3.out' })
        }
        const halo = svg.querySelector('.star-halo-pulse')
        if (halo) gsap.to(halo, { scale: 1.14, opacity: 0.72, transformOrigin: '50% 50%', duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        const aurora = svg.querySelector('.aurora-band')
        if (aurora) gsap.to(aurora, { x: 24, y: -8, duration: 5.5, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      }
    }, svg)

    return () => ctx.revert()
  }, [activeSceneId, isEpilogue])

  // Lyrical YouTube-style subtitle beat reveal
  useEffect(() => {
    const el = subtitleRef.current
    if (!el) return
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.story-beat')
      if (items.length === 0) return
      if (reducedMotion) {
        gsap.set(items, { opacity: 1, y: 0 })
        return
      }
      gsap.fromTo(
        items,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.36,
          delay: 0.14,
          ease: 'power2.out',
        },
      )
    }, el)

    return () => ctx.revert()
  }, [step])

  const handleNext = useCallback(() => {
    if (revealing) return
    if (step === 0) {
      onStartStoryMusic?.()
    }
    const nextStep = Math.min(step + 1, totalSteps - 1)
    onChapterSound?.(nextStep)
    setStep(nextStep)
  }, [onChapterSound, onStartStoryMusic, revealing, step, totalSteps])

  const handlePrev = useCallback(() => {
    if (revealing || step <= 0) return
    onUiTap?.()
    setStep((s) => Math.max(0, s - 1))
  }, [onUiTap, revealing, step])

  const handleToggleAutoPlay = useCallback(() => {
    onUiTap?.()
    if (!autoPlay) {
      onStartStoryMusic?.()
    }
    setAutoPlay((prev) => !prev)
  }, [autoPlay, onStartStoryMusic, onUiTap])

  const handleUnlockTree = useCallback(() => {
    if (revealing) return
    setAutoPlay(false)
    setRevealing(true)

    onBeginReveal({
      answers: [
        {
          questionId: 'story-mood',
          question: 'Cảm xúc của Mi Young sau khi xem câu chuyện của hai đứa',
          answer: selectedMood,
        },
      ],
      note,
      dodgeCount: 0,
    })

    const root = containerRef.current
    if (root) {
      gsap.to(root, {
        opacity: 0,
        scale: 1.04,
        duration: 1.15,
        delay: 0.25,
        ease: 'power2.inOut',
        onComplete: onRevealComplete,
      })
    } else {
      window.setTimeout(onRevealComplete, 950)
    }
  }, [note, onBeginReveal, onRevealComplete, revealing, selectedMood])

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-40 h-dvh w-screen overflow-hidden bg-[#04050c] ${
        revealing ? 'pointer-events-none' : ''
      }`}
    >
      {/* 1. Full-Screen Atmospheric Sky Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-1000 ease-out"
        style={{ background: SKY_BACKDROPS[activeMood] }}
      />

      {/* 2. Unified Full-Viewport Animated Peanuts-Style SVG Short Film Stage */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <AnimatedVectorStage
          key={activeSceneId}
          sceneId={activeSceneId}
          isEpilogue={isEpilogue}
          stageRef={stageRef}
        />
      </div>

      {/* 3. Live 60 FPS Atmospheric Cinema FX Canvas */}
      <StoryAtmosphereCanvas mode={activeAtmosphere} />

      {/* 4. Top & Bottom Cinematic Gradient Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-25 h-28 bg-gradient-to-b from-[#04050c]/88 via-[#04050c]/32 to-transparent"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-25 bg-gradient-to-t from-[#04050b] via-[#05060f]/90 to-transparent transition-all duration-700 ${
          isEpilogue ? 'h-[60%]' : 'h-[48%]'
        }`}
      />

      {/* 5. Contextual Live Cinematic HUD Overlays */}
      <div
        ref={overlayRef}
        key={`hud-${step}`}
        className={`pointer-events-none fixed inset-x-0 z-30 mx-auto w-full max-w-[440px] px-4 ${
          activeSceneId === 'our_records'
            ? 'top-[calc(env(safe-area-inset-top,0px)+3.85rem)]'
            : 'top-[calc(env(safe-area-inset-top,0px)+4.5rem)]'
        }`}
      >
        {activeSceneId === 'night_owl_dec4' && (
          <div className="hud-pop inline-flex items-center gap-2 rounded-full border border-[#9cb9e8]/32 bg-[#070b18]/78 px-3.5 py-1 text-xs font-medium tracking-[0.12em] text-[#cfe0ff] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8fb9ff] shadow-[0_0_8px_#8fb9ff]" />
            04/12 • SAU HƠN 2 NĂM
          </div>
        )}

        {activeSceneId === 'dec12_confession' && (
          <div className="mx-auto flex max-w-[344px] flex-col gap-1.5">
            <div className="hud-pop self-center rounded-full border border-[#ffadbd]/48 bg-[#241224]/84 px-3 py-0.5 text-[10.5px] font-medium tracking-[0.14em] text-[#ffd4de] backdrop-blur-md">
              04:18 · 12/12 • MI YOUNG
            </div>
            <div className="hud-pop rounded-2xl border border-[#f5d07a]/42 bg-[#1a1021]/86 px-3.5 py-2 text-center text-[12px] leading-relaxed text-[#fff5df] shadow-[0_12px_30px_rgba(0,0,0,0.5)] backdrop-blur-md">
              “Bỗng dưng cậu nói thích tớ giữa đêm khuya —{' '}
              <span className="font-semibold text-[#ffe399]">làm tớ mất ngủ cả đêm luôn á!</span>”
            </div>
          </div>
        )}

        {activeSceneId === 'dec13_public' && (
          <div className="mx-auto flex max-w-[344px] flex-col gap-1.5">
            <div className="hud-pop self-center rounded-full border border-[#ffd97d]/45 bg-[#231425]/84 px-3 py-0.5 text-[10.5px] font-medium tracking-[0.14em] text-[#ffe399] backdrop-blur-md">
              13/12 – 14/12 • BIỆT DANH &amp; CÔNG KHAI
            </div>
            <div className="hud-pop flex flex-wrap justify-center gap-1.5">
              <span className="rounded-full border border-[#ffd97d]/42 bg-[#2a1726]/86 px-2.5 py-0.5 text-[10.5px] text-[#ffe9b3] backdrop-blur-md">
                13/12 • “yêu dấu🖇️”
              </span>
              <span className="rounded-full border border-[#ffadbd]/45 bg-[#2d1727]/88 px-2.5 py-0.5 text-[10.5px] font-medium text-[#ffdfe6] backdrop-blur-md">
                3:12 · 14/12 • “ăm chã húi 😘”
              </span>
            </div>
          </div>
        )}

        {activeSceneId === 'our_records' && (
          <div className="mx-auto flex max-w-[336px] flex-col gap-1.5">
            <div className="hud-pop self-center rounded-full border border-[#ffd97d]/45 bg-[#1b1520]/84 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.13em] text-[#ffe399] backdrop-blur-md">
              04/12 – 15/12 • KỶ LỤC CỦA HAI ĐỨA
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="hud-pop rounded-xl border border-[#f5d07a]/32 bg-[#131120]/84 px-2.5 py-1.5 text-center backdrop-blur-md">
                <div className="font-story-serif gold-title-glow text-[1.12rem] leading-none font-bold">
                  11 đêm
                </div>
                <div className="mt-0.5 text-[10px] leading-tight text-[#f5e7c6]/82">
                  thức khuya bên nhau
                </div>
              </div>
              <div className="hud-pop rounded-xl border border-[#f5d07a]/32 bg-[#131120]/84 px-2.5 py-1.5 text-center backdrop-blur-md">
                <div className="font-story-serif gold-title-glow text-[1.12rem] leading-none font-bold">
                  06:00 AM
                </div>
                <div className="mt-0.5 text-[10px] leading-tight text-[#f5e7c6]/82">
                  kỷ lục thức xuyên đêm
                </div>
              </div>
              <div className="hud-pop rounded-xl border border-[#f5d07a]/32 bg-[#131120]/84 px-2.5 py-1.5 text-center backdrop-blur-md">
                <div className="font-story-serif gold-title-glow text-[1.12rem] leading-none font-bold">
                  2+ năm
                </div>
                <div className="mt-0.5 text-[10px] leading-tight text-[#f5e7c6]/82">
                  cất cậu trong tim
                </div>
              </div>
              <div className="hud-pop rounded-xl border border-[#f5d07a]/32 bg-[#131120]/84 px-2.5 py-1.5 text-center backdrop-blur-md">
                <div className="font-story-serif gold-title-glow text-[1.12rem] leading-none font-bold">
                  04:18 AM
                </div>
                <div className="mt-0.5 text-[10px] leading-tight text-[#f5e7c6]/82">
                  giờ linh 10/12 &amp; 12/12
                </div>
              </div>
            </div>
            <div className="hud-pop self-center rounded-full border border-[#f5d07a]/36 bg-[#171324]/86 px-3 py-0.5 text-center text-[10px] text-[#ffe9b3] backdrop-blur-md">
              thih đao <span className="text-[#f5d07a]">→</span> yêu dấu🖇️{' '}
              <span className="text-[#f5d07a]">→</span> ăm chã húi 😘
            </div>
          </div>
        )}

        {activeSceneId === 'distance_food' && (
          <div className="hud-pop mx-auto flex w-fit items-center gap-2 rounded-full border border-[#f5d07a]/38 bg-[#0b1024]/78 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#fff1cf] shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-md">
            <span>Đại Ngãi</span>
            <span className="text-[#f5d07a]">✦ ─── ✦</span>
            <span>Thủ Dầu Một</span>
          </div>
        )}
      </div>

      {/* 6. Top Story Progress Bar + Chapter Tag + Auto-Play + Music Toggle */}
      <header className="fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-[540px] px-4 pt-[calc(env(safe-area-inset-top,0px)+0.85rem)] sm:px-6">
        <div
          className="flex items-center gap-1"
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
          aria-label={`Lớp nội dung ${step + 1} trên ${totalSteps}`}
        >
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <div key={idx} className="h-[2.5px] flex-1 overflow-hidden rounded-full bg-white/16">
              <div
                className={`h-full rounded-full transition-all duration-700 ease-out ${
                  idx <= step
                    ? 'w-full bg-gradient-to-r from-[#d49d3e] via-[#f8db92] to-[#fff5d6]'
                    : 'w-0 bg-[#f5d07a]'
                }`}
              />
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-story-serif text-[13px] font-semibold tracking-[0.22em] text-[#f5d07a]/92 uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
            {currentChapter ? currentChapter.chapterLabel : 'CHƯƠNG CUỐI'}
          </span>

          <div className="flex items-center gap-2">
            {!isEpilogue && (
              <button
                type="button"
                onClick={handleToggleAutoPlay}
                aria-pressed={autoPlay}
                className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[11.5px] font-medium tracking-wide backdrop-blur-md transition duration-300 active:scale-95 ${
                  autoPlay
                    ? 'border-[#ffd97d]/70 bg-[#f5d07a]/22 text-[#fff4d4]'
                    : 'border-[#f5d07a]/28 bg-[#070812]/50 text-[#f5e7c6]/85 hover:border-[#f5d07a]/55'
                }`}
              >
                <span aria-hidden="true">{autoPlay ? '⏸' : '▶'}</span>
                <span>{autoPlay ? 'Đang phát' : 'Tự phát'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleAudio}
              aria-label={audioPlaying ? 'Tắt nhạc piano nền' : 'Bật nhạc piano nền'}
              aria-pressed={audioPlaying}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f5d07a]/28 bg-[#070812]/50 text-[#f5d07a] backdrop-blur-md transition duration-300 hover:border-[#f5d07a]/60 active:scale-95"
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
                  className="h-4 w-4 opacity-90"
                  aria-hidden="true"
                >
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 7. Lower-Third Cinematic Narration & Interactive Layer Controls */}
      <main className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[65dvh] w-full max-w-[460px] overflow-y-auto px-4 pb-[calc(env(safe-area-inset-bottom,0px)+1rem)] touch-pan-y sm:px-6 sm:pb-7">
        <div ref={subtitleRef} key={step}>
          {!isEpilogue && currentChapter ? (
            <div className="text-center">
              <h1 className="story-beat font-story-serif gold-title-glow text-[1.46rem] leading-[1.18] font-semibold tracking-[0.02em] sm:text-[1.86rem]">
                {currentChapter.title}
              </h1>

              <div className="mt-2.5 space-y-1.5 text-[13px] leading-[1.58] text-[#fbf1d9]/94 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:mt-3 sm:space-y-2 sm:text-[14.8px]">
                {currentChapter.lines.map((line, i) => (
                  <p key={i} className="story-beat">
                    {line}
                  </p>
                ))}
              </div>

              <div className="story-beat mt-4 flex items-center justify-center gap-3 sm:mt-5">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Quay lại lớp trước"
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#0b0d19]/65 text-base text-[#f5e7c6]/82 backdrop-blur-md transition hover:border-[#f5d07a]/55 active:scale-95 sm:h-12 sm:w-12"
                  >
                    ←
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className={`flex-1 max-w-[310px] cursor-pointer rounded-full border px-5 py-3 text-center text-[13.5px] font-semibold tracking-wide backdrop-blur-md transition duration-300 active:scale-[0.98] sm:py-3.5 sm:text-[14px] ${
                    currentChapter.mood === 'golden'
                      ? 'border-[#ffeab0]/85 bg-gradient-to-r from-[#d49d3e] via-[#f5d07a] to-[#d9a446] text-[#171005] shadow-[0_0_32px_rgba(245,208,122,0.42)] hover:brightness-105'
                      : 'border-[#f5d07a]/45 bg-[#0c0a16]/62 text-[#fff4d9] shadow-[0_0_24px_rgba(245,208,122,0.16)] hover:border-[#f5d07a]/75 hover:bg-[#f5d07a]/22'
                  }`}
                >
                  {currentChapter.buttonLabel}
                </button>
              </div>
            </div>
          ) : (
            <div className="pt-1">
              <div className="story-beat text-center">
                <p className="font-story-serif text-[11px] font-semibold tracking-[0.22em] text-[#f5d07a]/90 uppercase">
                  NHẮN RIÊNG CHO YÊU DẤU🖇️
                </p>
                <h2 className="font-story-serif mt-1 text-[1.18rem] leading-snug font-semibold text-[#fff5dc] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-[1.4rem]">
                  Đọc xong Mi Young thấy sao nè? 💌
                </h2>
                <p className="mt-0.5 text-[11.5px] text-[#f5e7c6]/70">
                  Cậu cứ ghi thoải mái nha, chỉ có mình tớ đọc thui :3
                </p>
              </div>

              <div className="story-beat mt-2.5 grid grid-cols-2 gap-2 sm:mt-3.5 sm:gap-2.5">
                {REPLY_MOOD_OPTIONS.map((opt) => {
                  const active = selectedMood === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        onUiTap?.()
                        setSelectedMood(opt.value)
                      }}
                      className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-2 text-left text-[11.5px] font-medium backdrop-blur-md transition active:scale-[0.98] sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-xs ${
                        active
                          ? 'border-[#ffd97d] bg-[#f5d07a]/24 text-[#fff9ea] shadow-[0_0_20px_rgba(245,208,122,0.24)]'
                          : 'border-white/15 bg-[#0c0d19]/58 text-[#f5e7c6]/86 hover:border-[#f5d07a]/48'
                      }`}
                    >
                      <span className="text-sm leading-none sm:text-base" aria-hidden="true">
                        {opt.emoji}
                      </span>
                      <span className="leading-tight">{opt.label}</span>
                    </button>
                  )
                })}
              </div>

              <div className="story-beat mt-2.5 sm:mt-3">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  maxLength={320}
                  placeholder="Nhắn cho thih đao đôi dòng nha (hoặc muốn đi ăn món gì thêm cứ ghi hết vào đây)..."
                  className="w-full resize-none rounded-2xl border border-[#f5d07a]/30 bg-[#090914]/65 px-3.5 py-2.5 text-[13px] text-[#fff5dc] placeholder-[#f5e7c6]/42 backdrop-blur-md outline-none transition focus:border-[#f5d07a]/80 focus:shadow-[0_0_24px_rgba(245,208,122,0.18)] select-text sm:px-4 sm:py-3 sm:text-sm"
                />
              </div>

              <div className="story-beat mt-3 flex items-center gap-2.5 sm:mt-4 sm:gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Quay lại chương trước"
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#0b0d19]/65 text-base text-[#f5e7c6]/82 backdrop-blur-md transition hover:border-[#f5d07a]/55 active:scale-95 sm:h-12 sm:w-12"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={handleUnlockTree}
                  disabled={revealing}
                  className="flex-1 cursor-pointer rounded-full border border-[#ffeab0]/90 bg-gradient-to-r from-[#d49d3e] via-[#f5d07a] to-[#d9a446] px-5 py-3 text-center text-[13.5px] font-semibold tracking-wide text-[#171005] shadow-[0_0_36px_rgba(245,208,122,0.48)] transition duration-200 hover:brightness-105 active:scale-[0.98] disabled:opacity-75 sm:py-3.5 sm:text-[14px]"
                >
                  Mở quà Giáng Sinh nò 🎄
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* 8. Luminous Golden Stardust Veil during transition into 3D Christmas Tree */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-50 bg-[radial-gradient(circle_at_center,rgba(255,232,168,0.52)_0%,rgba(245,208,122,0.18)_45%,rgba(4,4,8,0.25)_100%)] transition-opacity duration-500 ${
          revealing ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
