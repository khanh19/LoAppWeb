import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "vi" | "en";

type Dict = typeof en;

const en = {
  nav: {
    explore: "Explore",
    features: "Features",
    cities: "Cities",
    book: "Book",
    team: "Team",
    contact: "Contact",
    getApp: "Get the app",
  },
  hero: {
    badge: "✨ Coming soon on iOS & Android",
    h1_a: "Your scene",
    h1_b: "is calling",
    sub: "The easiest way to explore, rank and plan the best restaurants, cafés, bars and hidden gems — with your people.",
    screenTagline: "Your vibe, your scene, your Lô!",
    screenCta: "Login or Sign up",
    screenLegal: "By continuing, you agree to Lo's",
    screenTerms: "Terms and Conditions",
  },
  collage: {
    eyebrow: "Discover",
    title_a: "Discover your next",
    title_b: "favorite spot.",
    copy: "See where your friends go, browse people's favorites, and plan it all at once — one endlessly scrollable feed of the good stuff.",
    tiles: {
      restaurants: "Restaurants",
      cafes: "Cafés",
      bars: "Bars & clubs",
      brunch: "Brunch",
      events: "Events",
      hidden: "Hidden gems",
    },
    moreCopy: "Discover 100+ more places in the app.",
    exploreLabel: "Explore",
  },
  categories: {
    title: "What are you into?",
    sub: "Pick your categories and Lô! personalizes your feed.",
    labels: {
      restaurants: "Restaurants",
      cafes: "Cafés",
      bars: "Bars",
      entertainment: "Entertainment",
      itineraries: "Itineraries",
      visits: "Visits",
    },
  },
  vibes: {
    eyebrow: "Personalize",
    title: "What's your vibe?",
    sub: "Tell Lô! how you like to hang out and we'll surface the spots that fit your mood.",
    items: [
      { title: "Chill & Relaxed", copy: "Slow pace, comfortable spots, easy conversations." },
      { title: "Trendy & Aesthetic", copy: "Beautiful spaces, popular spots, worth sharing." },
      { title: "Social & Lively", copy: "Crowded energy, group vibes, buzzing atmosphere." },
      { title: "Unique & Hidden", copy: "Unexpected finds only the locals know about." },
    ],
  },
  features: {
    header: {
      eyebrow: "Rank & Review",
      title: "Three quick steps to rank a spot",
      sub: "Lô! turns every visit into a personal ranking — in seconds.",
    },
    items: [
      {
        eyebrow: "Rank & Review · Step 1",
        title: "Start your ranking",
        copy: "Pick a place and tell Lô! what you thought — overall experience and who you'd go with. It takes seconds and starts your personal ranking.",
        bullets: ["Overall experience", "Who to go with", "Quick stamp"],
      },
      {
        eyebrow: "Rank & Review · Step 2",
        title: "Rate the food, tag the vibe",
        copy: "Dig into the details — score the food, the atmosphere, and add tags and photos that capture what made the place stand out.",
        bullets: ["Food & vibe ratings", "Tags & photos", "Personal notes"],
      },
      {
        eyebrow: "Rank & Review · Step 3",
        title: "This or That",
        copy: "Compare two spots head-to-head to settle your top picks. Lô! learns your taste and builds smarter restaurant rankings just for you.",
        bullets: ["Head-to-head picks", "Smarter rankings", "Personalized top list"],
      },
      {
        eyebrow: "Plan",
        title: "Build & edit your day",
        copy: "Turn the spots you love into a plan. Line up stops with times, add or reorder them, and shape the perfect day out with friends.",
        bullets: ["Add stops", "Set the times", "Edit anytime"],
      },
      {
        eyebrow: "Plan",
        title: "Save & share plans",
        copy: "Discover ready-made itineraries from the community, save the ones you love, and share your own plans in a couple of taps.",
        bullets: ["Save itineraries", "Community plans", "Share instantly"],
      },
      {
        eyebrow: "Social",
        title: "Follow your people",
        copy: "Follow friends and local tastemakers, check out their profiles, and see where they've been ranking so you never miss a great spot.",
        bullets: ["Follow friends", "See their rankings", "Discover shared spots"],
      },
    ],
  },
  cities: {
    eyebrow: "Where to",
    title: "Where are you exploring?",
    sub: "Get localized recommendations for the cities that make Vietnam unforgettable.",
    names: { hanoi: "Hanoi", hcmc: "Ho Chi Minh City", danang: "Da Nang", country: "Vietnam" },
  },
  lobook: {
    eyebrow: "Lô Book",
    title: "Found the place? Book it.",
    copy: "Reserve your table without leaving the app. Lô Book turns a spot you love into plans you'll actually keep — in a couple of taps.",
  },
  team: {
    eyebrow: "Our Team",
    title: "The people behind Lô!",
    sub: "A small crew obsessed with food, cities, and the moments in between.",
    members: [
      { name: "Nam Nguyen", role: "Co-Founder · Head of Product" },
      { name: "Khanh Pham", role: "Co-Founder · Head of Engineering" },
      { name: "Phuc Dinh", role: "Head of UI/UX Design" },
      { name: "Thu Nguyen", role: "Head of Marketing" },
      { name: "Stephen Nguyen", role: "Applied AI Engineer" },
    ],
  },
  finalCta: {
    title: "Your city is waiting.",
    sub: "The beta is on its way. Lô isn't on the App Store or Google Play yet.",
  },
  download: {
    appStoreKicker: "Download on the",
    appStoreName: "App Store",
    playKicker: "Get it on",
    playName: "Google Play",
    badge: "Beta",
    title: "Coming soon",
    appStoreBody: "Lô isn't on the App Store yet. The beta is on its way.",
    playBody: "Lô isn't on Google Play yet. The beta is on its way.",
    generalBody:
      "Lô isn't available to download yet. The beta is coming soon on the App Store and Google Play.",
    close: "Got it",
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Interested? Leave your info.",
    sub: "Drop your name and email and we'll reach out when Lô! is ready in your city.",
    name: "Name",
    namePh: "Your name",
    email: "Email",
    emailPh: "you@example.com",
    send: "Send",
    sending: "Sending…",
    error: "Something went wrong. Please try again in a moment.",
    doneTitle: "You're on the list!",
    doneCopy: "We'll be in touch soon. Thanks for your interest.",
  },
  footer: {
    tagline: "Your vibe, your scene, your Lô!",
    made: "Made with love in Vietnam",
  },
};

const vi: Dict = {
  nav: {
    explore: "Khám phá",
    features: "Tính năng",
    cities: "Thành phố",
    book: "Đặt bàn",
    team: "Đội ngũ",
    contact: "Liên hệ",
    getApp: "Tải app",
  },
  hero: {
    badge: "✨ Sắp ra mắt trên iOS & Android",
    h1_a: "Thành phố",
    h1_b: "đang gọi bạn",
    sub: "Cách dễ nhất để khám phá, xếp hạng và lên kế hoạch cho những quán ăn, cà phê, quầy bar và địa điểm bí mật đỉnh nhất — cùng hội bạn.",
    screenTagline: "Vibe của bạn, thành phố của bạn, Lô!",
    screenCta: "Đăng nhập hoặc đăng ký",
    screenLegal: "Khi tiếp tục, bạn đồng ý với",
    screenTerms: "Điều khoản và Điều kiện",
  },
  collage: {
    eyebrow: "Khám phá",
    title_a: "Tìm ngay chỗ tủ",
    title_b: "tiếp theo của bạn.",
    copy: "Xem bạn bè đang đi đâu, lướt những nơi được yêu thích và lên kế hoạch — tất cả trong một feed cuộn hoài không hết.",
    tiles: {
      restaurants: "Nhà hàng",
      cafes: "Cà phê",
      bars: "Bar & club",
      brunch: "Brunch",
      events: "Sự kiện",
      hidden: "Chỗ bí mật",
    },
    moreCopy: "Còn hơn 100+ địa điểm khác chờ bạn trong app.",
    exploreLabel: "Khám phá",
  },
  categories: {
    title: "Bạn kết kiểu gì?",
    sub: "Chọn danh mục bạn thích, Lô! sẽ cá nhân hoá feed cho bạn.",
    labels: {
      restaurants: "Nhà hàng",
      cafes: "Cà phê",
      bars: "Bar",
      entertainment: "Giải trí",
      itineraries: "Lịch trình",
      visits: "Ghé thăm",
    },
  },
  vibes: {
    eyebrow: "Cá nhân hoá",
    title: "Vibe của bạn là gì?",
    sub: "Cho Lô! biết bạn thích đi chill kiểu nào, tụi mình sẽ gợi ý những chỗ hợp gu.",
    items: [
      { title: "Chill & Thư giãn", copy: "Nhịp chậm, không gian dễ chịu, trò chuyện thoải mái." },
      { title: "Trendy & Aesthetic", copy: "Không gian đẹp, chỗ đang hot, chụp là muốn khoe." },
      { title: "Sôi động & Đông vui", copy: "Năng lượng cao, đông bạn, không khí bùng nổ." },
      { title: "Độc & Bí mật", copy: "Những chỗ chỉ dân bản địa mới biết." },
    ],
  },
  features: {
    header: {
      eyebrow: "Xếp hạng & Đánh giá",
      title: "Ba bước siêu nhanh để xếp hạng một chỗ",
      sub: "Lô! biến mỗi lần ghé thăm thành bảng xếp hạng của riêng bạn — chỉ trong vài giây.",
    },
    items: [
      {
        eyebrow: "Xếp hạng & Đánh giá · Bước 1",
        title: "Bắt đầu xếp hạng",
        copy: "Chọn một địa điểm rồi cho Lô! biết cảm nhận của bạn — trải nghiệm chung và bạn muốn đi cùng ai. Chỉ vài giây là xong.",
        bullets: ["Trải nghiệm chung", "Đi cùng ai", "Đóng dấu nhanh"],
      },
      {
        eyebrow: "Xếp hạng & Đánh giá · Bước 2",
        title: "Chấm món ăn, gắn vibe",
        copy: "Đi sâu vào chi tiết — chấm điểm món ăn, không khí, thêm tag và ảnh để lưu lại điều làm chỗ này khác biệt.",
        bullets: ["Điểm món & vibe", "Tag & ảnh", "Ghi chú riêng"],
      },
      {
        eyebrow: "Xếp hạng & Đánh giá · Bước 3",
        title: "Chọn cái nào?",
        copy: "So hai chỗ đối đầu để chốt top của bạn. Lô! học gu và dựng bảng xếp hạng thông minh dành riêng cho bạn.",
        bullets: ["So trực tiếp", "Xếp hạng thông minh", "Top cá nhân hoá"],
      },
      {
        eyebrow: "Lịch trình",
        title: "Lên & chỉnh lịch trình trong ngày",
        copy: "Biến những chỗ bạn yêu thành một kế hoạch. Sắp xếp điểm dừng theo giờ, thêm hoặc đổi thứ tự — vẽ nên một ngày hoàn hảo cùng hội bạn.",
        bullets: ["Thêm điểm dừng", "Đặt giờ", "Chỉnh bất cứ lúc nào"],
      },
      {
        eyebrow: "Lịch trình",
        title: "Lưu & chia sẻ kế hoạch",
        copy: "Tham khảo lịch trình từ cộng đồng, lưu cái bạn thích và chia sẻ kế hoạch của mình chỉ trong vài chạm.",
        bullets: ["Lưu lịch trình", "Lịch trình cộng đồng", "Chia sẻ tức thì"],
      },
      {
        eyebrow: "Xã hội",
        title: "Theo dõi hội của bạn",
        copy: "Follow bạn bè và những người sành ăn địa phương, xem profile và bảng xếp hạng của họ để không bỏ lỡ chỗ nào hay.",
        bullets: ["Follow bạn bè", "Xem xếp hạng", "Khám phá chung"],
      },
    ],
  },
  cities: {
    eyebrow: "Đi đâu",
    title: "Bạn đang khám phá thành phố nào?",
    sub: "Nhận gợi ý địa phương cho những thành phố khiến Việt Nam đáng nhớ.",
    names: { hanoi: "Hà Nội", hcmc: "TP. Hồ Chí Minh", danang: "Đà Nẵng", country: "Việt Nam" },
  },
  lobook: {
    eyebrow: "Lô Book",
    title: "Ưng chỗ nào? Đặt luôn.",
    copy: "Đặt bàn ngay trong app, không cần đi đâu khác. Lô Book biến địa điểm bạn yêu thành kế hoạch bạn sẽ giữ — chỉ vài chạm.",
  },
  team: {
    eyebrow: "Đội ngũ",
    title: "Những người đứng sau Lô!",
    sub: "Một nhóm nhỏ mê ẩm thực, mê du lịch và mê khám phá.",
    members: [
      { name: "Nam Nguyen", role: "Đồng sáng lập · Head of Product" },
      { name: "Khanh Pham", role: "Đồng sáng lập · Head of Engineering" },
      { name: "Phuc Dinh", role: "Head of UI/UX Design" },
      { name: "Thu Nguyen", role: "Head of Marketing" },
      { name: "Stephen Nguyen", role: "Applied AI Engineer" },
    ],
  },
  finalCta: {
    title: "Thành phố của bạn đang chờ.",
    sub: "Bản beta sắp ra mắt. Lô chưa có trên App Store hay Google Play.",
  },
  download: {
    appStoreKicker: "Tải về từ",
    appStoreName: "App Store",
    playKicker: "Tải từ",
    playName: "Google Play",
    badge: "Beta",
    title: "Sắp ra mắt",
    appStoreBody: "Lô chưa có trên App Store. Bản beta sắp ra mắt.",
    playBody: "Lô chưa có trên Google Play. Bản beta sắp ra mắt.",
    generalBody: "Lô chưa mở tải. Bản beta sắp có trên App Store và Google Play.",
    close: "Đã rõ",
  },
  contact: {
    eyebrow: "Liên hệ",
    title: "Quan tâm? Để lại thông tin nhé.",
    sub: "Để lại tên và email, tụi mình sẽ liên hệ khi Lô! ra mắt tại thành phố của bạn.",
    name: "Tên",
    namePh: "Tên của bạn",
    email: "Email",
    emailPh: "ban@email.com",
    send: "Gửi",
    sending: "Đang gửi…",
    error: "Có lỗi xảy ra. Vui lòng thử lại sau một chút.",
    doneTitle: "Bạn đã có tên trong danh sách!",
    doneCopy: "Tụi mình sẽ liên hệ sớm. Cảm ơn bạn đã quan tâm.",
  },
  footer: {
    tagline: "Vibe của bạn, thành phố của bạn, Lô!",
    made: "Làm bằng cả trái tim tại Việt Nam",
  },
};

const dictionaries: Record<Lang, Dict> = { vi, en };

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("vi");

  useEffect(() => {
    const stored = typeof window !== "undefined" ? window.localStorage.getItem("lo-lang") : null;
    if (stored === "vi" || stored === "en") setLangState(stored);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") window.localStorage.setItem("lo-lang", l);
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useT() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useT must be used within I18nProvider");
  return ctx;
}
