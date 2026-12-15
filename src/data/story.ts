import type { AtmosphereMode } from '../components/StoryAtmosphereCanvas'

export type StorySceneId =
  | 'prologue'
  | 'winter_alone'
  | 'night_owl_dec4'
  | 'morning_sunlight'
  | 'game_night'
  | 'dec12_confession'
  | 'dec13_public'
  | 'our_records'
  | 'distance_food'
  | 'christmas_wish'

export interface StoryChapter {
  id: StorySceneId
  chapterLabel: string
  title: string
  lines: string[]
  buttonLabel: string
  /** Live 60fps 2D Canvas atmospheric weather & particle mode */
  atmosphere: AtmosphereMode
  /** Reading duration in ms when Auto-Play cinema mode is enabled */
  autoPlayMs: number
  /** Sky palette mood */
  mood:
    | 'midnight'
    | 'rain_cafe'
    | 'dorm_night'
    | 'saigon'
    | 'gaming'
    | 'dec_sunset'
    | 'dec_sixth'
    | 'warm_chat'
    | 'wrapped_gold'
    | 'distance_sky'
    | 'golden'
}

export interface ReplyMoodOption {
  emoji: string
  label: string
  value: string
}

/**
 * Interactive Christmas Love Story:
 * Boy ("thih đao" / "yêu dấu🖇️" / "ăm chã húi") -> Mi Young ("người bạn nhỏ của tớ")
 * Authentic tone transitioning gently from tớ–cậu to anh–em across 04/12–15/12.
 */
export const LOVE_STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'prologue',
    chapterLabel: 'MỞ ĐẦU',
    title: 'Xin chào Mi Young, người bạn nhỏ của tớ...',
    lines: [
      'Cho tớ xin quay lại thời gian một xíu nha — cậu và tớ đã biết nhau hơn 2 năm rồi nhưng mãi vẫn chưa có cơ hội nói chuyện.',
      'Ấn tượng đầu tiên của tớ là “wow, người gì mà đẹp, cute, dễ thương, xinh xắn thế nhờ, nhìn là muốn bảo vệ”... chỉ tiếc khoảng cách với lúc đó tớ chưa đủ trưởng thành, nên đành cất cậu vào một góc nhỏ trong tim.',
    ],
    buttonLabel: 'Quay lại thời gian xíu nha →',
    atmosphere: 'snow_stars',
    autoPlayMs: 8200,
    mood: 'midnight',
  },
  {
    id: 'winter_alone',
    chapterLabel: 'CHƯƠNG I',
    title: 'Thói quen làm mọi thứ một mình...',
    lines: [
      'Tớ từng có thói quen đi chơi, đi dạo và làm mọi thứ một mình — quen rồi nên cứ tưởng mình vui với điều đó.',
      'Trải qua nhiều thứ, tớ thu mình lại, chuẩn bị đón một mùa đông cô đơn lạnh lẽo với bao nỗi buồn đan xen...',
    ],
    buttonLabel: 'Từng định xin pháp danh luôn á... →',
    atmosphere: 'rain_glass',
    autoPlayMs: 7800,
    mood: 'rain_cafe',
  },
  {
    id: 'night_owl_dec4',
    chapterLabel: 'CHƯƠNG II',
    title: 'Sống về đêm, rồi 4/12 can đảm nhắn tin',
    lines: [
      'Tớ từng mệt mỏi chẳng muốn yêu đương gì nữa, còn xin dì 18 tuổi cho 1 pháp danh để sống an nhiên — tối nào cũng thức thâu đêm lướt TikTok, xem phim, chơi game vì sợ ngày mai.',
      'Nhưng rồi ngày 4/12, trước sinh nhật 18 tuổi, tớ đã lấy hết can đảm nhắn tin cho cậu — sau hơn 2 năm cất trong góc nhỏ tim mình, thật tình cậu chính là người tớ muốn tìm.',
    ],
    buttonLabel: 'Rồi Mi Young xuất hiện nè →',
    atmosphere: 'rain_glass',
    autoPlayMs: 8600,
    mood: 'dorm_night',
  },
  {
    id: 'morning_sunlight',
    chapterLabel: 'CHƯƠNG III',
    title: 'Ánh nắng tinh mơ giữa mùa đông lạnh',
    lines: [
      'Thế rồi Mi Young xuất hiện thật là tình — vẫn như một ánh nắng sáng tinh mơ dịu dàng và xinh đẹp như lần đầu tớ biết đến cậu.',
      'Lần này cậu mang theo hơi ấm đến đúng lúc tớ cần nhất. Khi cậu đến, tớ mới nhận ra mình chẳng thích một mình chút nào... mà chỉ muốn ở cạnh bên cậu thôi.',
    ],
    buttonLabel: 'Tới đêm game định mệnh nè →',
    atmosphere: 'golden_sunbeams',
    autoPlayMs: 8400,
    mood: 'dec_sunset',
  },
  {
    id: 'game_night',
    chapterLabel: 'CHƯƠNG IV',
    title: 'Đêm Liên Quân & “Alo ông ơi game nè ông”',
    lines: [
      'Thấy cậu chơi Liên Quân hay quá nên rủ chơi chung, ai ngờ tối đó cậu gọi điện: “Alo ông ơi game nè ông” — chiếc giọng siêu đáng iu làm tớ bất ngờ hú hồn luôn!',
      'Chơi game cậu kêu giọng tớ hiền quéo hiền queo, chửi mà như đang tỏ tình làm cậu cay ghê. Tới 4:18 ngày 10/12, em đặt ngay biệt danh cho anh là “thih đao” luôn á!!',
    ],
    buttonLabel: 'Đêm 12/12 còn mất ngủ hơn... →',
    atmosphere: 'arcade_pulse',
    autoPlayMs: 8800,
    mood: 'gaming',
  },
  {
    id: 'dec12_confession',
    chapterLabel: 'CHƯƠNG V',
    title: '4:18 ngày 12/12 — Mất ngủ luôn á Mi Young!',
    lines: [
      '4:18 ngày 12/12, tiếp tục là một đêm khuya trò chuyện cùng nhau, bỗng dưng cậu nói thích tớ... mà cậu đâu biết tớ cũng rất thích cậu!',
      'Mi Young biết không, tối đó nghe xong tớ mất ngủ cả đêm luôn á! Đáng ghét ghê 💓',
    ],
    buttonLabel: 'Qua hôm sau 13/12 còn vui nữa →',
    atmosphere: 'cozy_hearts',
    autoPlayMs: 8400,
    mood: 'dec_sixth',
  },
  {
    id: 'dec13_public',
    chapterLabel: 'CHƯƠNG VI',
    title: '13/12 — “Yêu dấu🖇️” & công khai trên TikTok',
    lines: [
      'Ngày 13/12, cậu đặt biệt danh cho tớ là “yêu dấu🖇️” rồi công khai tớ trên TikTok của cậu mặc dù chưa là gì của nhau — tớ vui lắm, chắc là cậu thích tớ lắm luôn đúng hông?',
      'Và từ bữa đó, tớ không còn thức khuya một mình nữa vì đã có cậu rồii.',
    ],
    buttonLabel: 'Coi kỷ lục của tụi mình nè →',
    atmosphere: 'cozy_hearts',
    autoPlayMs: 8600,
    mood: 'warm_chat',
  },
  {
    id: 'our_records',
    chapterLabel: 'CHƯƠNG VII',
    title: '11 ngày thức khuya & kỷ lục 6 giờ sáng',
    lines: [
      'Từ 4/12 đến 15/12 là 11 ngày hai đứa mình tìm hiểu — đủ 11 đêm thức khuya cùng nhau, kỷ lục tới tận 6h sáng luôn đóo!',
      'Mặc dù chưa là gì của nhau, nhưng mọi hành động đều là của nhau mất rồi ✨',
    ],
    buttonLabel: 'Đại Ngãi — Thủ Dầu Một... →',
    atmosphere: 'snow_stars',
    autoPlayMs: 8400,
    mood: 'wrapped_gold',
  },
  {
    id: 'distance_food',
    chapterLabel: 'CHƯƠNG VIII',
    title: 'Đại Ngãi — Thủ Dầu Một, tuy xa mà gần',
    lines: [
      'Đại Ngãi — Thủ Dầu Một tuy xa mà gần lắm nha. Cậu yên tâm, tớ sẽ sắp xếp tranh thủ lên với cậu đi ăn hết những món cậu thích và lưu giữ lại thật nhiều kỷ niệm đẹp.',
      'Hy vọng mùa đông này mình sẽ được cùng nhau đón ngày Giáng Sinh bên nhau ✨',
    ],
    buttonLabel: 'Lời anh muốn nhắn Mi Young... →',
    atmosphere: 'starlight_bridge',
    autoPlayMs: 8600,
    mood: 'distance_sky',
  },
  {
    id: 'christmas_wish',
    chapterLabel: 'CHƯƠNG IX',
    title: 'Cảm ơn Mi Young, anh yêu em mất rồi 💛',
    lines: [
      'Cảm ơn em vì đã xuất hiện bên anh, hỏi anh những câu đáng iu như “ăn cơm chưa”, “dậy chưa”, “về chưa”, luôn quan tâm và nhớ đến anh — anh yêu em mất rồi.',
      'Hãy đợi anh, anh sẽ sớm tìm em. Chúc em có một mùa Nô-ên vui vẻ, an lành, yêu anh và nhớ anh luôn bên em nha ✨',
    ],
    buttonLabel: 'Nhắn lại cho anh vài chữ nha 💌',
    atmosphere: 'snow_stars',
    autoPlayMs: 9200,
    mood: 'golden',
  },
]

export const REPLY_MOOD_OPTIONS: ReplyMoodOption[] = [
  { emoji: '🥹', label: 'Cảm động xỉu luôn', value: '🥹 Cảm động xỉu luôn' },
  { emoji: '🖇️', label: 'Thương yêu dấu quá', value: '🖇️ Thương yêu dấu quá' },
  { emoji: '😤', label: 'Thih đao làm tui ngại', value: '😤 Thih đao làm tui ngại' },
  { emoji: '🎄', label: 'Mở quà Nô-ên lẹ đi ông!', value: '🎄 Mở quà Nô-ên lẹ đi ông!' },
]
