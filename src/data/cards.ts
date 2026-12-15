export interface PhotoCardData {
  id: string
  imageUrl: string
  caption: string
}

function svgToDataUrl(svg: string): string {
  const cleaned = svg.replace(/\s+/g, ' ').trim()
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cleaned)}`
}

// Reusable mini Peanuts-style Boy & Mi Young portraits for crisp bespoke SVG Polaroid cards
const MINI_BOY = `
  <g stroke="#2b1e16" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-28 24 L-32 64 L32 64 L28 24 Z" fill="#d94632" stroke-width="4"/>
    <path d="M-30 44 L-20 35 L-10 47 L0 35 L10 47 L20 35 L30 44" fill="none" stroke="#1c1512" stroke-width="5.5"/>
    <path d="M-12 24 L0 33 L12 24" fill="#d94632" stroke-width="3.5"/>
    <ellipse cx="-38" cy="-4" rx="8" ry="10" fill="#fde0c8" stroke-width="3.8"/>
    <ellipse cx="38" cy="-4" rx="8" ry="10" fill="#fde0c8" stroke-width="3.8"/>
    <circle cx="0" cy="-10" r="39" fill="#fde0c8" stroke-width="4"/>
    <path d="M-8 -40 C-3 -47 6 -45 4 -38 C2 -33 -4 -36 -1 -41 C3 -45 10 -42 12 -37" fill="none" stroke-width="3.2"/>
    <circle cx="-13" cy="-12" r="3.6" fill="#2b1e16" stroke="none"/>
    <circle cx="13" cy="-12" r="3.6" fill="#2b1e16" stroke="none"/>
    <path d="M0 -11 C6 -11 6 -3 0 -3" fill="none" stroke-width="3"/>
    <ellipse cx="-22" cy="-2" rx="7" ry="4" fill="#f39d8b" opacity="0.65" stroke="none"/>
    <ellipse cx="22" cy="-2" rx="7" ry="4" fill="#f39d8b" opacity="0.65" stroke="none"/>
    <path d="M-16 6 Q0 20 16 6" fill="none" stroke-width="3.4"/>
  </g>
`

const MINI_MIYOUNG = `
  <g stroke="#2b1e16" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-42 -36 C-52 -18 -54 8 -34 14 L34 14 C54 8 52 -18 42 -36 C32 -48 -32 -48 -42 -36 Z" fill="#f7d86c" stroke-width="4"/>
    <path d="M-24 22 L-38 64 L38 64 L24 22 Z" fill="#6f9fc4" stroke-width="4"/>
    <circle cx="-12" cy="40" r="3.2" fill="#3a6a91" stroke="none"/>
    <circle cx="8" cy="36" r="3.2" fill="#3a6a91" stroke="none"/>
    <circle cx="-18" cy="54" r="3.2" fill="#3a6a91" stroke="none"/>
    <circle cx="2" cy="52" r="3.2" fill="#3a6a91" stroke="none"/>
    <circle cx="20" cy="54" r="3.2" fill="#3a6a91" stroke="none"/>
    <circle cx="-26" cy="32" r="10" fill="#6f9fc4" stroke-width="3.6"/>
    <circle cx="26" cy="32" r="10" fill="#6f9fc4" stroke-width="3.6"/>
    <circle cx="0" cy="-10" r="36" fill="#fde0c8" stroke-width="4"/>
    <path d="M-36 -20 C-26 -44 26 -44 36 -20 C24 -32 -24 -32 -36 -20 Z" fill="#f7d86c" stroke-width="3.6"/>
    <circle cx="0" cy="-46" r="14" fill="#f7d86c" stroke-width="3.4"/>
    <path d="M-8 -48 C-4 -55 4 -55 8 -48 C11 -41 2 -36 -5 -41 C-9 -45 -3 -51 3 -46" fill="none" stroke-width="2.6"/>
    <circle cx="-12" cy="-11" r="3.5" fill="#2b1e16" stroke="none"/>
    <circle cx="12" cy="-11" r="3.5" fill="#2b1e16" stroke="none"/>
    <path d="M0 -10 C5.5 -10 5.5 -3 0 -3" fill="none" stroke-width="2.8"/>
    <ellipse cx="-21" cy="-1" rx="7.5" ry="4.5" fill="#f49a8b" opacity="0.72" stroke="none"/>
    <ellipse cx="21" cy="-1" rx="7.5" ry="4.5" fill="#f49a8b" opacity="0.72" stroke="none"/>
    <path d="M-15 6 Q0 19 15 6" fill="none" stroke-width="3.3"/>
  </g>
`

// 1. Thẻ 1 — Food Date List (Chú ruồi có bầu, mì cay, tart trứng, bún đậu, croissant, trứng lộn xào me)
const CARD_FOOD_DATE = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><radialGradient id="m1bg" cx="50%" cy="42%" r="68%"><stop offset="0%" stop-color="#fffaf0"/><stop offset="70%" stop-color="#f5e9d3"/><stop offset="100%" stop-color="#e4d0b0"/></radialGradient></defs><rect width="600" height="600" fill="url(#m1bg)"/><rect x="24" y="24" width="552" height="552" rx="18" fill="none" stroke="#c9953e" stroke-opacity="0.48" stroke-width="2.5"/><text x="300" y="76" text-anchor="middle" fill="#8f5f1e" font-family="Georgia, serif" font-weight="bold" font-size="22" letter-spacing="3">HẸN ĐI ĂN CÙNG MI YOUNG</text><g transform="translate(185 215) scale(1.02)">${MINI_BOY}</g><g transform="translate(415 215) scale(1.02)">${MINI_MIYOUNG}</g><path d="M276 196 C276 184 294 180 300 192 C306 180 324 184 324 196 C324 210 300 226 300 226 C300 226 276 210 276 196 Z" fill="#e66b78" stroke="#2b1e16" stroke-width="3"/><rect x="64" y="308" width="472" height="236" rx="22" fill="#231917" fill-opacity="0.93" stroke="#e6ba64" stroke-width="2.4"/><text x="300" y="346" text-anchor="middle" fill="#ffe091" font-family="Georgia, serif" font-weight="bold" font-size="20" letter-spacing="2">MENU HẸN HÒ CỦA HAI ĐỨA</text><g font-family="sans-serif" font-size="18" fill="#fff5df"><rect x="92" y="366" width="196" height="44" rx="22" fill="#372822" stroke="#e6ba64" stroke-opacity="0.45"/><text x="190" y="394" text-anchor="middle">🧋 Chú ruồi có bầu</text><rect x="312" y="366" width="196" height="44" rx="22" fill="#372822" stroke="#e6ba64" stroke-opacity="0.45"/><text x="410" y="394" text-anchor="middle">🍜 Mi kai nóng hổi</text><rect x="92" y="422" width="196" height="44" rx="22" fill="#372822" stroke="#e6ba64" stroke-opacity="0.45"/><text x="190" y="450" text-anchor="middle">🥧 Tart trứng thơm</text><rect x="312" y="422" width="196" height="44" rx="22" fill="#372822" stroke="#e6ba64" stroke-opacity="0.45"/><text x="410" y="450" text-anchor="middle">🥐 Bún đậu &amp; Croissant</text><rect x="136" y="478" width="328" height="44" rx="22" fill="#462b22" stroke="#ffd97d" stroke-opacity="0.7"/><text x="300" y="506" text-anchor="middle" fill="#ffe8ac" font-weight="600">🥚 Trứng lộn xào me chua ngọt ✨</text></g></svg>
`)

// 2. Thẻ 2 — 04:18 ngày 12/12 Đêm Khuya Thổ Lộ (Mất ngủ cả đêm!)
const CARD_DEC12_LOVE = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><radialGradient id="m2bg" cx="50%" cy="38%" r="68%"><stop offset="0%" stop-color="#5e2a4a"/><stop offset="56%" stop-color="#22132c"/><stop offset="100%" stop-color="#0b0714"/></radialGradient><radialGradient id="m2glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffa9bd" stop-opacity="0.54"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient></defs><rect width="600" height="600" fill="url(#m2bg)"/><rect x="24" y="24" width="552" height="552" rx="18" fill="none" stroke="#ffadbd" stroke-opacity="0.45" stroke-width="2.5"/><g fill="#fff2d2"><circle cx="102" cy="112" r="3"/><circle cx="176" cy="84" r="2.5"/><circle cx="486" cy="108" r="3.5"/><circle cx="516" cy="198" r="2.5"/><circle cx="88" cy="236" r="3"/></g><rect x="166" y="60" width="268" height="40" rx="20" fill="#1b1024" stroke="#ffd97d" stroke-width="1.8"/><text x="300" y="86" text-anchor="middle" fill="#ffe7a6" font-family="sans-serif" font-weight="600" font-size="18" letter-spacing="2">04:18 • 12 / 12</text><circle cx="300" cy="224" r="145" fill="url(#m2glow)"/><path d="M300 288 C238 232 192 198 192 156 C192 124 218 102 248 102 C272 102 291 118 300 136 C309 118 328 102 352 102 C382 102 408 124 408 156 C408 198 362 232 300 288 Z" fill="#ff8fa8" fill-opacity="0.26" stroke="#ffd97d" stroke-width="3"/><text x="300" y="206" text-anchor="middle" fill="#fff5df" font-family="Georgia, serif" font-weight="bold" font-size="28">“Tớ thích cậu”</text><rect x="74" y="330" width="452" height="164" rx="24" fill="#160e21" fill-opacity="0.9" stroke="#f5d07a" stroke-width="2.2"/><text x="300" y="378" text-anchor="middle" fill="#ffe296" font-family="Georgia, serif" font-weight="bold" font-size="23">Thổ lộ lúc 4:18 sáng 💓</text><text x="300" y="418" text-anchor="middle" fill="#fff3dc" font-family="sans-serif" font-size="19">Cậu nói thích tớ giữa đêm khuya</text><text x="300" y="448" text-anchor="middle" fill="#fff3dc" font-family="sans-serif" font-size="19">làm tớ mất ngủ cả đêm luôn á!</text><text x="300" y="480" text-anchor="middle" fill="#ffbfd0" font-family="sans-serif" font-size="16">Hừ!! Đáng ghét ghê 😳✨</text><text x="300" y="542" text-anchor="middle" fill="#ffe6a8" font-family="Georgia, serif" font-size="18" letter-spacing="2">TIM ĐẬP THÌNH THỊCH ĐẾN SÁNG</text></svg>
`)

// 3. Thẻ 3 — Tin Nhắn Đầu Tiên "Thời đỉnh cao" (04/12)
const CARD_THOI_DINH_CAO = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><linearGradient id="m3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#221936"/><stop offset="48%" stop-color="#6b3e42"/><stop offset="84%" stop-color="#d88f52"/><stop offset="100%" stop-color="#291a24"/></linearGradient><radialGradient id="m3sun" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff8d6"/><stop offset="48%" stop-color="#ffd082" stop-opacity="0.72"/><stop offset="100%" stop-color="#e37b5a" stop-opacity="0"/></radialGradient></defs><rect width="600" height="600" fill="url(#m3sky)"/><circle cx="300" cy="236" r="190" fill="url(#m3sun)"/><rect x="24" y="24" width="552" height="552" rx="18" fill="none" stroke="#ffd98a" stroke-opacity="0.48" stroke-width="2.5"/><rect x="148" y="60" width="304" height="40" rx="20" fill="#1c1324" fill-opacity="0.86" stroke="#ffd97d" stroke-width="1.8"/><text x="300" y="86" text-anchor="middle" fill="#ffe7a6" font-family="sans-serif" font-weight="600" font-size="17" letter-spacing="2">04 / 12 • TIN NHẮN ĐẦU TIÊN</text><g transform="translate(300 220)"><path d="M-76 34 L-92 -28 L-38 4 L0 -54 L38 4 L92 -28 L76 34 Z" fill="#ffd97d" stroke="#5c3912" stroke-width="4" stroke-linejoin="round"/><rect x="-76" y="34" width="152" height="22" rx="8" fill="#f0b94b" stroke="#5c3912" stroke-width="4"/><circle cx="-92" cy="-32" r="9" fill="#fff5cf" stroke="#5c3912" stroke-width="3"/><circle cx="0" cy="-58" r="11" fill="#fff5cf" stroke="#5c3912" stroke-width="3"/><circle cx="92" cy="-32" r="9" fill="#fff5cf" stroke="#5c3912" stroke-width="3"/><circle cx="0" cy="8" r="10" fill="#ff7d95" stroke="#5c3912" stroke-width="2.5"/></g><rect x="74" y="320" width="452" height="176" rx="24" fill="#171020" fill-opacity="0.9" stroke="#f5d07a" stroke-width="2.2"/><text x="300" y="370" text-anchor="middle" fill="#ffd97d" font-family="Georgia, serif" font-size="28" font-weight="bold">“Thời đỉnh cao”</text><text x="300" y="414" text-anchor="middle" fill="#fff4dd" font-family="sans-serif" font-size="19">Trước đây hay bây giờ cũng vậy,</text><text x="300" y="444" text-anchor="middle" fill="#fff4dd" font-family="sans-serif" font-size="19">em luôn ở trên đỉnh cao &amp; luôn xinh đẹpp!</text><text x="300" y="480" text-anchor="middle" fill="#f7c89a" font-family="sans-serif" font-size="16">✦ Mi Young của anh luôn rạng rỡ nhất ✦</text><text x="300" y="544" text-anchor="middle" fill="#fff2cc" font-family="Georgia, serif" font-size="17" letter-spacing="2" opacity="0.92">SAU HƠN 2 NĂM CAN ĐẢM NHẮN TIN</text></svg>
`)

// 4. Thẻ 4 — 02:57 ngày 11/12 Tâm Sự Trên Trời Dưới Đất
const CARD_DEC11_TALK = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><linearGradient id="m4bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0d1633"/><stop offset="60%" stop-color="#1d2850"/><stop offset="100%" stop-color="#0c1021"/></linearGradient></defs><rect width="600" height="600" fill="url(#m4bg)"/><rect x="24" y="24" width="552" height="552" rx="18" fill="none" stroke="#a6c8ff" stroke-opacity="0.4" stroke-width="2.5"/><g fill="#fff5d4"><circle cx="95" cy="108" r="3"/><circle cx="195" cy="90" r="2"/><circle cx="468" cy="116" r="3.5"/><circle cx="514" cy="212" r="2.5"/><circle cx="110" cy="252" r="2.5"/><circle cx="426" cy="176" r="2"/></g><rect x="166" y="60" width="268" height="40" rx="20" fill="#121b38" stroke="#9ec4ff" stroke-width="1.8"/><text x="300" y="86" text-anchor="middle" fill="#cfe2ff" font-family="sans-serif" font-weight="600" font-size="18" letter-spacing="2">02:57 • 11 / 12</text><g transform="translate(86 140)"><rect x="0" y="0" width="320" height="68" rx="22" fill="#23315c" stroke="#9ec4ff" stroke-width="2"/><text x="24" y="30" fill="#a8cbff" font-family="sans-serif" font-size="14" font-weight="600">MI YOUNG</text><text x="24" y="54" fill="#fff5df" font-family="sans-serif" font-size="18">Kể đủ thứ chịn trên trời dưới đất...</text></g><g transform="translate(194 232)"><rect x="0" y="0" width="320" height="68" rx="22" fill="#3a2739" stroke="#f5d07a" stroke-width="2"/><text x="24" y="30" fill="#ffd97d" font-family="sans-serif" font-size="14" font-weight="600">THIH ĐAO</text><text x="24" y="54" fill="#fff5df" font-family="sans-serif" font-size="18">Chia sẻ cả mấy điều chưa tốt nữa</text></g><rect x="74" y="340" width="452" height="162" rx="24" fill="#111830" fill-opacity="0.92" stroke="#f5d07a" stroke-width="2.2"/><text x="300" y="392" text-anchor="middle" fill="#ffe296" font-family="Georgia, serif" font-weight="bold" font-size="24">Càng nghe càng thích em hơn 💛</text><text x="300" y="432" text-anchor="middle" fill="#f5ebda" font-family="sans-serif" font-size="18">Khi hai đứa dám kể nhau nghe thật lòng,</text><text x="300" y="462" text-anchor="middle" fill="#f5ebda" font-family="sans-serif" font-size="18">tự dưng thấy thương nhau thêm một bậc ✨</text><text x="300" y="544" text-anchor="middle" fill="#b7d2ff" font-family="Georgia, serif" font-size="17" letter-spacing="2">ĐÊM TÂM SỰ DƯỚI TRỜI SAO</text></svg>
`)

// 5. Thẻ 5 — Những Đêm Ngủ Quên & Hỏi “Ngủ ngon hongg”
const CARD_SLEEPY_NIGHTS = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><linearGradient id="m5bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b132b"/><stop offset="65%" stop-color="#19284d"/><stop offset="100%" stop-color="#0a0e1d"/></linearGradient><radialGradient id="m5glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe79e" stop-opacity="0.45"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient></defs><rect width="600" height="600" fill="url(#m5bg)"/><rect x="24" y="24" width="552" height="552" rx="18" fill="none" stroke="#ffd97d" stroke-opacity="0.4" stroke-width="2.5"/><text x="300" y="86" text-anchor="middle" fill="#ffe39a" font-family="sans-serif" font-weight="600" font-size="18" letter-spacing="3">NHỮNG ĐÊM THỨC KHUYA • 🌙</text><g transform="translate(300 226)"><circle cx="0" cy="0" r="126" fill="url(#m5glow)"/><path d="M-12 -58 A60 60 0 1 0 54 30 A48 48 0 1 1 -12 -58 Z" fill="#fff2c2" stroke="#d9aa4d" stroke-width="2.5"/><text x="68" y="-34" fill="#ffe49e" font-family="Georgia, serif" font-size="34" font-weight="bold">Z</text><text x="96" y="-58" fill="#ffe49e" font-family="Georgia, serif" font-size="24" opacity="0.8">z</text><text x="116" y="-76" fill="#ffe49e" font-family="Georgia, serif" font-size="18" opacity="0.6">z</text></g><rect x="74" y="336" width="452" height="168" rx="24" fill="#101a34" fill-opacity="0.92" stroke="#f5d07a" stroke-width="2.2"/><text x="300" y="384" text-anchor="middle" fill="#82f0be" font-family="sans-serif" font-weight="600" font-size="16">● KHÔNG TRÁCH MÀ CÒN DỊU DÀNG HỎI:</text><text x="300" y="428" text-anchor="middle" fill="#fff4d6" font-family="Georgia, serif" font-weight="bold" font-size="27">“Anh ngủ ngon hongg?” 🌙</text><text x="300" y="472" text-anchor="middle" fill="#f5dfbe" font-family="sans-serif" font-size="17">Đêm em ngủ rồi còn anh thức, hihi chỉ biết nhớ em</text><text x="300" y="544" text-anchor="middle" fill="#a8c9ff" font-family="sans-serif" font-size="17">Kỷ lục thức tới 6h sáng • 11 đêm bên nhau ✨</text></svg>
`)

// 6. Thẻ 6 — 03:12 ngày 14/12 "ăm chã húi 😘"
const CARD_AM_CHA_HUI = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><radialGradient id="m6bg" cx="50%" cy="44%" r="68%"><stop offset="0%" stop-color="#3c1b3b"/><stop offset="58%" stop-color="#1b122b"/><stop offset="100%" stop-color="#0b0814"/></radialGradient></defs><rect width="600" height="600" fill="url(#m6bg)"/><rect x="24" y="24" width="552" height="552" rx="18" fill="none" stroke="#ffadbd" stroke-opacity="0.45" stroke-width="2.5"/><rect x="166" y="60" width="268" height="40" rx="20" fill="#23122c" stroke="#ffadbd" stroke-width="1.8"/><text x="300" y="86" text-anchor="middle" fill="#ffd2dc" font-family="sans-serif" font-weight="600" font-size="18" letter-spacing="2">03:12 • 14 / 12</text><g transform="translate(300 236)"><rect x="-188" y="-76" width="376" height="148" rx="34" fill="#2b1736" stroke="#ffd97d" stroke-width="3"/><text x="0" y="-22" text-anchor="middle" fill="#ffbfd0" font-family="sans-serif" font-size="16" font-weight="600">TIN NHẮN LÚC 3 GIỜ 12 SÁNG</text><text x="0" y="34" text-anchor="middle" fill="#fff4d6" font-family="Georgia, serif" font-weight="bold" font-size="40">“ăm chã húi 😘”</text></g><text x="112" y="168" font-size="30">💘</text><text x="466" y="168" font-size="30">💫</text><text x="104" y="318" font-size="26">✨</text><text x="476" y="318" font-size="26">💓</text><rect x="78" y="368" width="444" height="128" rx="24" fill="#160f24" fill-opacity="0.92" stroke="#f5d07a" stroke-opacity="0.7" stroke-width="2"/><text x="300" y="420" text-anchor="middle" fill="#ffe296" font-family="Georgia, serif" font-weight="bold" font-size="24">Có cho người ta ngủ hong hãaa!!</text><text x="300" y="460" text-anchor="middle" fill="#f7e8d6" font-family="sans-serif" font-size="18">Nửa đêm nửa hôm thả một câu rụng tim luôn 😵‍💫</text><text x="300" y="542" text-anchor="middle" fill="#ffbfd0" font-family="Georgia, serif" font-size="18" letter-spacing="2">CƯỜI TỦM TỈM TỚI SÁNG</text></svg>
`)

// 7. Thẻ 7 — 13/12 Biệt Danh "yêu dấu🖇️" & Công Khai Trên TikTok
const CARD_YEU_DAU_TIKTOK = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><linearGradient id="m7bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#19162d"/><stop offset="55%" stop-color="#29182b"/><stop offset="100%" stop-color="#0d0b17"/></linearGradient></defs><rect width="600" height="600" fill="url(#m7bg)"/><rect x="24" y="24" width="552" height="552" rx="18" fill="none" stroke="#f5d07a" stroke-opacity="0.45" stroke-width="2.5"/><text x="300" y="84" text-anchor="middle" fill="#ffe39a" font-family="sans-serif" font-weight="600" font-size="18" letter-spacing="3">13 / 12 • KHÔNG GIẤU MỘT AI</text><rect x="114" y="128" width="372" height="184" rx="28" fill="#131222" stroke="#ffd97d" stroke-width="2.8"/><circle cx="216" cy="200" r="36" fill="#d94632" stroke="#ffe5a3" stroke-width="2.5"/><text x="216" y="212" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="bold" font-size="22">ANH</text><circle cx="384" cy="200" r="36" fill="#6f9fc4" stroke="#ffe5a3" stroke-width="2.5"/><text x="384" y="212" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="bold" font-size="22">MY</text><text x="300" y="212" text-anchor="middle" font-size="34">🖇️</text><text x="300" y="282" text-anchor="middle" fill="#fff2cc" font-family="Georgia, serif" font-weight="bold" font-size="30">“yêu dấu🖇️”</text><rect x="74" y="346" width="452" height="156" rx="24" fill="#261426" fill-opacity="0.92" stroke="#ffadbd" stroke-opacity="0.65" stroke-width="2.2"/><text x="300" y="394" text-anchor="middle" fill="#ffcad6" font-family="sans-serif" font-weight="600" font-size="17">✦ CÔNG KHAI TRÊN TIKTOK CỦA EM ✦</text><text x="300" y="434" text-anchor="middle" fill="#fff4dd" font-family="sans-serif" font-size="19">Đặt biệt danh yêu dấu rồi công khai</text><text x="300" y="464" text-anchor="middle" fill="#fff4dd" font-family="sans-serif" font-size="19">với tất cả mọi người — anh vui muốn xỉu!</text><text x="300" y="544" text-anchor="middle" fill="#f5d07a" font-family="Georgia, serif" font-size="18">Chắc là Mi Young thích anh lắm đúng hông? 💛</text></svg>
`)

// 8. Thẻ 8 — Món Quà Đầu Tiên: Chiếc Gương Soi
const CARD_FIRST_MIRROR = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><radialGradient id="m8bg" cx="50%" cy="42%" r="68%"><stop offset="0%" stop-color="#2c394d"/><stop offset="56%" stop-color="#141a2b"/><stop offset="100%" stop-color="#070910"/></radialGradient><radialGradient id="m8glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff0bc" stop-opacity="0.62"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient><linearGradient id="m8glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffef8"/><stop offset="35%" stop-color="#d7ecff"/><stop offset="68%" stop-color="#a8ccf0"/><stop offset="100%" stop-color="#f7e3c6"/></linearGradient></defs><rect width="600" height="600" fill="url(#m8bg)"/><rect x="24" y="24" width="552" height="552" rx="18" fill="none" stroke="#f5d07a" stroke-opacity="0.52" stroke-width="2.5"/><text x="300" y="80" text-anchor="middle" fill="#ffe49e" font-family="Georgia, serif" font-weight="bold" font-size="20" letter-spacing="3">MÓN QUÀ ĐẦU TIÊN • 🪞</text><circle cx="300" cy="245" r="165" fill="url(#m8glow)"/><g transform="translate(300 248)"><path d="M-14 96 L14 96 L20 176 C20 190 -20 190 -20 176 Z" fill="#e2b453" stroke="#5e3e12" stroke-width="4"/><ellipse cx="0" cy="142" rx="6" ry="14" fill="#fff1c2" opacity="0.6"/><ellipse cx="0" cy="-14" rx="92" ry="112" fill="#e8be5f" stroke="#5e3e12" stroke-width="4.5"/><ellipse cx="0" cy="-14" rx="74" ry="92" fill="url(#m8glass)" stroke="#b38228" stroke-width="3"/><path d="M-44 -58 L-8 -94 M-52 -16 L24 -92 M-32 42 L44 -34" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.65"/><path d="M0 16 C-24 -6 -40 -22 -40 -40 C-40 -54 -28 -64 -16 -64 C-7 -64 0 -57 0 -50 C0 -57 7 -64 16 -64 C28 -64 40 -54 40 -40 C40 -22 24 -6 0 16 Z" fill="#ff8fa8" fill-opacity="0.72" stroke="#fff7e6" stroke-width="2.5"/></g><g fill="#fff4cf"><path d="M132 162 L137 178 L153 183 L137 188 L132 204 L127 188 L111 183 L127 178 Z"/><path d="M468 172 L472 184 L484 188 L472 192 L468 204 L464 192 L452 188 L464 184 Z"/></g><rect x="74" y="458" width="452" height="82" rx="22" fill="#101424" fill-opacity="0.92" stroke="#f5d07a" stroke-width="2"/><text x="300" y="492" text-anchor="middle" fill="#fff4dc" font-family="sans-serif" font-size="17">Soi xem người trong gương là người yêu anh đúng không?</text><text x="300" y="522" text-anchor="middle" fill="#ffe08f" font-family="sans-serif" font-weight="600" font-size="17">Mở đủ 8/8 tấm rồi — bấm nút vàng bên dưới nha 🪞💛</text></svg>
`)

export const SAMPLE_CARDS: PhotoCardData[] = [
  {
    id: 'card-1',
    imageUrl: CARD_FOOD_DATE,
    caption:
      'Cậu thích ăn chú ruồi có bầu, mi kai, tart trứng, bún đậu, croissant, trứng lộn xào me — cũng toàn món tớ thích luôn á! Tớ sẽ tranh thủ lên đi ăn hết với cậu nhá! 🍜🥐',
  },
  {
    id: 'card-2',
    imageUrl: CARD_DEC12_LOVE,
    caption:
      'Lời thổ lộ tình cảm đáng yêu của Mi Young giữa đêm khuya 4:18 ngày 12/12 — cậu nói thích tớ thế là tớ mất ngủ cả đêm, hừ!! Đáng ghét ghê 💓',
  },
  {
    id: 'card-3',
    imageUrl: CARD_THOI_DINH_CAO,
    caption:
      'Tin nhắn đầu tiên “thời đỉnh cao” — ý anh là trước đây hay bây giờ, anh chỉ muốn nói em luôn ở trên đỉnh cao, luôn xinh đẹpp nhất! ✨👑',
  },
  {
    id: 'card-4',
    imageUrl: CARD_DEC11_TALK,
    caption:
      '2:57 ngày 11/12 em và anh bàn đủ thứ chịn trên trời dưới đất, chia sẻ cả điều không tốt của nhau — vậy mà sau khi nghe anh lại thích em hơn nữa 💛',
  },
  {
    id: 'card-5',
    imageUrl: CARD_SLEEPY_NIGHTS,
    caption:
      'Có mấy đêm thức hết nổi rồi tớ ngủ quên, mà em lại không trách còn hỏi anh có ngủ ngon hongg — vui lắm luôn á! Có mấy đêm em ngủ rồi còn anh thức, hihi nhưng mà nhớ em 🌙',
  },
  {
    id: 'card-6',
    imageUrl: CARD_AM_CHA_HUI,
    caption:
      '3:12 ngày 14/12 em kêu anh là “ăm chã húi 😘” — trời ơi kêu vậy có cho người ta ngủ hong hãaa!! 💘',
  },
  {
    id: 'card-7',
    imageUrl: CARD_YEU_DAU_TIKTOK,
    caption:
      'Ngày 13/12 em đặt biệt danh cho anh là “yêu dấu🖇️”, đã vậy còn không giấu mà công khai với tất cả mọi người luôn — lúc đó anh vui lắm á! 🖇️✨',
  },
  {
    id: 'card-8',
    imageUrl: CARD_FIRST_MIRROR,
    caption:
      'Đây là món quà đầu tiên anh tặng em — nghe em bảo em rất thích bản thân nên anh tặng em chiếc gương này, để soi xem người trong gương là người yêu anh đúng không? Bấm nút vàng bên dưới nha 🪞💛',
  },
]
