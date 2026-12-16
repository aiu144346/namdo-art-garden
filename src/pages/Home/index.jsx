import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Coffee,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  PlayCircle,
  Newspaper,
  Bell,
  ExternalLink,
  Sparkles,
  Flower2,
  Heart,
  Waves,
  Trees,
  MapPin,
  Clock,
  FileText,
  BookOpen,
  X,
  Volume2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import EventPopup from '../../components/EventPopup';
import { getCustomNotices, getCustomPress } from '../../utils/adminStorage';
import { GARDENS_MASTER } from '../../data/gardensData';
import regionsData from '../../data/regions.json';

const HERO_DURATION_MS = 5500;

const GARDEN_SHOWCASE = [
  {
    id: 'moon',
    number: '01',
    name: '문가든',
    en: 'Moon Garden',
    region: '해남',
    officialTitle: GARDENS_MASTER.moon?.officialTitle || '전라남도 제14호 민간정원',
    slogan: '달빛과 오류제 호수가 머무는 자연주의 치유의 정원',
    quote: '달빛이 머무는 조용한 치유의 정원',
    img: '/images/gardens/moon/garden-moon-01.webp',
    video: 'https://www.youtube.com/watch?v=OchvsecQrpg',
    postId: 'h26-haenam-moongarden-guide',
    openHours: '10:00 ~ 18:00',
    tags: ['오류제 호수', '자연주의 정원'],
    moodGradient: 'from-[#0d261c]/90 via-[#133223]/40 to-[#0c1f17]/75'
  },
  {
    id: 'baha',
    number: '02',
    name: '바하가든',
    en: 'Baha Garden',
    region: '완도',
    officialTitle: GARDENS_MASTER.baha?.officialTitle || '전남 예쁜정원 콘테스트 우수상',
    slogan: '소유보다 존재의 의미를 찾는 다도해 바람의 언덕',
    quote: '소유보다 존재의 의미를 찾는 바람의 언덕',
    img: '/images/gardens/baha/garden-baha-01.webp',
    video: 'https://www.youtube.com/watch?v=v-NpCjFLGfk',
    postId: 'w14-wando-baha-garden',
    openHours: '09:00 ~ 19:00',
    tags: ['다도해 조망', '사유의 언덕'],
    moodGradient: 'from-[#0d242b]/90 via-[#12343d]/40 to-[#0b1e24]/75'
  },
  {
    id: 'biwon',
    number: '03',
    name: '비원',
    en: 'Secret Garden',
    region: '해남',
    officialTitle: GARDENS_MASTER.biwon?.officialTitle || '전라남도 제28호 민간정원',
    slogan: '세월과 자연이 함께 빚어낸 산비탈 다랑이논의 비밀 정원',
    quote: '산비탈 다랑이논의 아름다운 비밀',
    img: '/images/gardens/biwon/garden-biwon-01.webp',
    video: 'https://www.youtube.com/watch?v=pvljDsnK7Os',
    postId: 'h25-haenam-secret-garden',
    openHours: '10:00 ~ 18:00',
    tags: ['다랑이논 층상', '비밀 정원'],
    moodGradient: 'from-[#14291b]/90 via-[#1b3a24]/40 to-[#0f1f14]/75'
  },
  {
    id: 'sani',
    number: '04',
    name: '산이정원',
    en: 'Sani Garden',
    region: '해남',
    officialTitle: GARDENS_MASTER.sani?.officialTitle || '전라남도 제1호 탄소중립 테마정원',
    slogan: '“정원은 엄마의 품이다” — 미래세대를 위한 꿈의 씨앗',
    quote: '미래세대를 위한 꿈의 씨앗',
    img: '/images/gardens/sani/garden-sani-01.webp',
    video: 'https://www.youtube.com/watch?v=9Pj4yPWcZrg',
    postId: 'h29-haenam-sanigarden-story',
    openHours: '09:00 ~ 18:00',
    tags: ['탄소중립 1호', '16만 평 미래정원'],
    moodGradient: 'from-[#0f2b1d]/90 via-[#16422c]/40 to-[#0b2116]/75'
  },
  {
    id: 'wife',
    number: '05',
    name: '아내의 정원',
    en: 'Home of Florist',
    region: '완도',
    officialTitle: GARDENS_MASTER.wife?.officialTitle || '전라남도 예쁜정원 콘테스트 우수상',
    slogan: '아내를 향한 남편의 사랑이 피워낸 숲속 유럽형 정원',
    quote: '아내를 향한 남편의 숲속 유럽형 정원',
    img: '/images/gardens/wife/garden-wife-01.webp',
    video: 'https://www.youtube.com/watch?v=FrlTdCYDydw',
    postId: 'w7-wando-wife-garden',
    openHours: '10:00 ~ 18:00',
    tags: ['유럽형 숲정원', '플로리스트'],
    moodGradient: 'from-[#261b18]/85 via-[#3a2821]/35 to-[#1c1411]/75'
  },
  {
    id: 'jindo',
    number: '06',
    name: '진도휴식',
    en: 'Jindo Rest',
    region: '진도',
    officialTitle: GARDENS_MASTER.jindo?.officialTitle || '진도 6만 평 해양 치유 정원',
    slogan: '천년 동백 숲과 진도 바다가 건네는 오감의 환대',
    quote: '동백 숲과 바다가 건네는 오감의 환대',
    img: '/images/gardens/jindo/garden-jindo-01.webp',
    video: 'https://www.youtube.com/watch?v=6tc6CFsyekE',
    postId: 'j11-jindo-hyusik',
    openHours: '09:30 ~ 17:00',
    tags: ['동백 숲길', '해양 치유'],
    moodGradient: 'from-[#102620]/90 via-[#183b32]/40 to-[#0c1e19]/75'
  },
  {
    id: 'pine',
    number: '07',
    name: '파인클라우드',
    en: 'Pine Cloud',
    region: '신안',
    officialTitle: GARDENS_MASTER.pine?.officialTitle || '신안군 제1호 민간정원',
    slogan: '소나무와 구름 사이, 1004섬의 시간이 천천히 흐르는 사유의 정원',
    quote: '소나무와 구름 사이, 사유의 즐거움',
    img: '/images/gardens/pine/garden-pine-01.webp',
    video: 'https://www.youtube.com/watch?v=onnW1mJWSvE',
    postId: 's21-shinan-pinecloud-matjip',
    openHours: '09:00 ~ 18:00',
    tags: ['신안 제1호', '소나무 사유정원'],
    moodGradient: 'from-[#12222b]/90 via-[#1b3340]/40 to-[#0e1b22]/75'
  },
  {
    id: '4est',
    number: '08',
    name: '4est(포레스트)수목원',
    en: '4est Arboretum',
    region: '해남',
    officialTitle: GARDENS_MASTER['4est']?.officialTitle || '산림청 등록 제12호 사립수목원',
    slogan: '별, 돌, 이야기, 배움이 살아 숨 쉬는 6만 평 인문학 정원',
    quote: '별, 돌, 이야기, 배움이 있는 인생의 숲',
    img: '/images/gardens/4est/garden-4est-01.webp',
    video: 'https://www.youtube.com/watch?v=BWgurEgrrUM',
    postId: 'h40-haenam-4est-humanities-garden',
    openHours: '08:30 ~ 17:00',
    tags: ['6만 평 수목원', '인문학 조형물'],
    moodGradient: 'from-[#1c2614]/90 via-[#2a381d]/40 to-[#141c0e]/75'
  }
];

const REGIONS = [
  { id: 'mokpo', name: '목포', en: 'Mokpo', desc: '근대 역사와 예술의 항구', image: '/images/gohado-main.webp', link: '/region/mokpo' },
  { id: 'shinan', name: '신안', en: 'Shinan', desc: '1004섬의 예술 정원', image: '/images/shinan-18.webp', link: '/region/shinan' },
  { id: 'haenam', name: '해남', en: 'Haenam', desc: '땅끝의 비밀 정원', image: '/images/haenam-048.webp', link: '/region/haenam' },
  { id: 'jindo', name: '진도', en: 'Jindo', desc: '빛과 소리의 고장', image: '/images/jindo-034.webp', link: '/region/jindo' },
  { id: 'wando', name: '완도', en: 'Wando', desc: '치유와 명상의 섬', image: '/images/wando-076.webp', link: '/region/wando' },
];

const NOTICES = [
  {
    id: 4,
    title: "남도예술정원 여행주간 (11.06 ~ 11.20)",
    date: "2026.10.28",
    desc: "남도의 정원을 여행하는 2주! 문가든, 산이정원, 포레스트수목원 등 8대 명품 민간정원과 지역 파트너 공간이 함께하는 특별한 가을 정원 여행주간에 여러분을 초대합니다.",
    link: "/posts/notice-261106-travel-week",
    thumbnail: "/images/namdo-travel-week-poster-thumb.webp",
    isExternal: false
  },
  {
    id: 3,
    title: "남도예술정원 서포터즈 모집",
    date: "2026.06.23",
    desc: "남도예술정원 2권역(해남‧완도‧진도‧신안)의 8대 민간정원을 직접 방문해 체험하고, 콘텐츠를 생산 및 홍보하는 「남도예술정원 서포터즈」를 모집합니다!",
    link: "/posts/notice-260703-supporters",
    thumbnail: "/images/notice_260703_creator02_thumb.png",
    isExternal: false
  },
  {
    id: 2,
    title: "남도예술정원 관광콘텐츠 크리에이터 공모",
    date: "2026.07.01",
    desc: "남도예술정원의 숨겨진 매력을 발굴하고 트렌디한 관광콘텐츠로 풀어낼 크리에이터를 모집합니다. 2권역 사업운영단(㈜쥬스컴퍼니)에서 남도예술정원과 함께 성장할 크리에이터를 모집합니다.",
    link: "/posts/notice-260703-creator-contest",
    thumbnail: "/images/creator_contest.jpg",
    isExternal: false
  },
  {
    id: 1,
    title: "남도예술정원 관광콘텐츠 크리에이터 공모 안내",
    date: "2026.06.16",
    desc: "남도예술정원의 숨겨진 매력을 발굴하고 트렌디한 관광콘텐츠로 풀어낼 크리에이터를 모집합니다.",
    link: "https://www.newswire.co.kr/newsRead.php?no=1036697",
    isExternal: true
  }
];

const PRESS_RELEASE = [
  {
    id: 3,
    title: '남도예술정원 협동조합 "정원 관광의 새로운 이정표"',
    date: "2026.07.28",
    desc: "남도예술정원 협동조합이 해남 산이정원에서 현판식을 갖고 남도 정원관광의 새로운 출발을 알렸습니다. 해남, 완도, 진도, 신안의 8대 명품 민간정원이 함께해 관광 자생력을 높입니다.",
    thumbnail: "https://www.ikbc.co.kr/data/kbc/image/2026/07/28/kbc202607280020.jpg",
    link: "/posts/press-260728-ikbc-coop",
    isExternal: false,
    source: "KBC광주방송"
  },
  {
    id: 1,
    title: "남도예술정원, 관광콘텐츠 크리에이터 공모전 개최",
    date: "2026.06.16",
    desc: "남부권 공동진흥사업 소도시 여행권역 육성사업의 일환으로, 2권역 정원 활성화를 위한 크리에이터 10팀을 선발합니다.",
    thumbnail: "/images/creator_contest.jpg",
    link: "https://www.newswire.co.kr/newsRead.php?no=1036697",
    isExternal: true,
    source: "뉴스와이어"
  },
  {
    id: 2,
    title: "남도예술정원 관광 콘텐츠 크리에이터 공모 공고",
    date: "2026.06.16",
    desc: "문화체육관광부와 전라남도, (재)전라남도관광재단에서는 남부권 광역관광 공동진흥사업으로 소도시 여행권역 육성사업을 추진하고 있습니다. 남도예술정원의 숨겨진 매력을 발굴하고 트렌디한 관광콘텐츠로 풀어낼 크리에이터를 모집합니다.",
    thumbnail: "/images/creator_contest_ijnto.jpg",
    link: "https://ijnto.or.kr/plaza/notice/read/562",
    isExternal: true,
    source: "전남관광재단"
  }
];

const CURATION_PICKS = [
  {
    id: 's21-shinan-pinecloud-matjip',
    title: '신안 정원여행, 파인클라우드와 정원주가 추천한 로컬 식당 ‘신안맛집’',
    summary: '전라남도 예쁜정원 대상 파인클라우드 산책부터 유리온실·동물농장, 정원주 추천 현지 맛집까지 완성도 높은 신안 드라이브 코스',
    cat: '정원 · 미식',
    region: '신안',
    date: '2026.12.16',
    icon: Trees,
    img: '/images/shinan-pinecloud-matjip/shinan-pinecloud-matjip-28.webp',
    featured: true
  },
  {
    id: 's22-shinan-purple-island',
    title: '신안 퍼플섬 가볼만한 곳, 보랏빛 퍼플교 산책부터 기념품샵까지',
    cat: '보랏빛 섬',
    region: '신안',
    date: '2026.12.16',
    icon: Sparkles,
    img: '/images/shinan-purple-island/shinan-purple-island-13.webp'
  },
  {
    id: 's29-shinan-1004-bonsai-garden',
    title: '신안 1004섬 분재정원 가볼만한 곳, 주차·할인 꿀팁부터 관람코스까지',
    cat: '분재 정원',
    region: '신안',
    date: '2026.12.16',
    icon: Flower2,
    img: '/images/shinan-1004-bonsai-garden/shinan-1004-bonsai-garden-10.webp'
  },
  {
    id: 's26-shinan-amtaedo-history',
    title: '신안 역사 여행, 암태도 소작쟁의 기념 전시관(서용선 미술관)과 소작인항쟁기념탑',
    cat: '역사 · 예술',
    region: '신안',
    date: '2026.12.16',
    icon: Compass,
    img: '/images/shinan-amtaedo-history/shinan-amtaedo-history-01.webp'
  },
  {
    id: 'h29-haenam-sanigarden-story',
    title: '“정원은 엄마의 품이다” 해남 산이정원 특별한 이야기',
    cat: '정원 스토리',
    region: '해남',
    date: '2026.11.24',
    icon: Coffee,
    img: '/images/haenam-sanigarden-story/haenam-sanigarden-story-01.webp'
  },
  {
    id: 'j14-jindo-tidal-flat-wetland',
    title: '진도 드라이브길에서 만난 보석 같은 자연 "진도갯벌습지보호지역"',
    cat: '생태 탐방',
    region: '진도',
    date: '2026.11.19',
    icon: Waves,
    img: '/images/jindo-wetland/jindo-wetland-12.webp'
  },
  {
    id: 'w22-wando-marine-healing-center',
    title: '완도가볼만한곳 완도해양치유센터 바다가 선물하는 특별한 힐링여행',
    cat: '해양 치유',
    region: '완도',
    date: '2026.11.18',
    icon: Heart,
    img: '/images/healing-center/healing-center-03.webp'
  }
];

function extractYouTubeId(url = '') {
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

const generateSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TouristAttraction",
      "name": "남도예술정원",
      "description": "수백 년 된 고목과 현대 예술 조형물이 어우러진 대자연 속의 거대한 갤러리. 대한민국 최고의 8대 민간정원 투어.",
      "url": "https://namdoartgarden.com"
    }
  ]
});

// -- Inline YouTube Story Modal --
function VideoStoryModal({ garden, onClose }) {
  useEffect(() => {
    if (!garden) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [garden, onClose]);

  if (!garden || typeof document === 'undefined') return null;
  const ytId = extractYouTubeId(garden.video);

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[130] bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl bg-neutral-950 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <span className="px-2.5 py-0.5 rounded-full bg-gold/20 text-gold-light text-[11px] font-mono font-bold tracking-wider flex-shrink-0">
                NO. {garden.number}
              </span>
              <div className="min-w-0">
                <h3 className="text-white font-editorial font-bold text-base sm:text-lg truncate">
                  {garden.name} <span className="text-white/50 text-xs sm:text-sm font-sans font-normal ml-1">정원주의 소리</span>
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="영상 닫기"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 16:9 YouTube Player */}
          <div className="relative aspect-video bg-black">
            {ytId ? (
              <iframe
                src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                title={`${garden.name} 정원주 인터뷰 영상`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-400 text-sm">
                영상을 불러올 수 없습니다.
              </div>
            )}
          </div>

          {/* Bottom Bar with Quick Actions */}
          <div className="px-4 sm:px-6 py-4 bg-botanical-deep/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-white/80 font-light italic line-clamp-1">
              “{garden.slogan}”
            </p>
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <Link
                to={`/gardens/${garden.id}`}
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-white text-neutral-950 hover:bg-gold-soft text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <span>정원 쇼케이스</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to={`/posts/${garden.postId}`}
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold transition-colors"
              >
                스토리 기사
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

// -- Editorial Garden Voice Card --
function GardenVoiceCard({ garden, idx, onPlayVideo }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
      className="group flex flex-col h-full w-[78vw] max-w-[290px] flex-shrink-0 snap-center sm:w-auto sm:max-w-none bg-white rounded-3xl border border-neutral-200/75 hover:border-botanical-emerald/40 shadow-[0_6px_24px_rgba(19,50,35,0.05)] hover:shadow-[0_18px_44px_rgba(19,50,35,0.12)] transition-all duration-500 overflow-hidden"
    >
      {/* Thumbnail + Inline Video Play Trigger */}
      <button
        type="button"
        onClick={() => onPlayVideo(garden)}
        aria-label={`${garden.name} 정원주 인터뷰 영상 재생`}
        className="relative overflow-hidden aspect-[4/3] sm:aspect-[4/4.6] w-full text-left bg-neutral-900 block focus:outline-none"
      >
        <img
          src={garden.img}
          alt={`${garden.name} 전경`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-botanical-deep/85 via-black/15 to-black/25 group-hover:from-botanical-deep/75 transition-colors duration-500" />

        {/* Top Meta Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
          <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-gold-light text-[10.5px] font-mono font-bold tracking-[0.14em] border border-white/15">
            NO. {garden.number}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-botanical-forest/90 backdrop-blur-md text-white text-[11px] font-bold border border-white/10">
            {garden.region}
          </span>
        </div>

        {/* Center Play Cue (Subtle always-visible pill on mobile, expansive circle on desktop hover) */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/20 group-hover:bg-white/95 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-xl transition-all duration-400 group-hover:scale-110">
            <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-botanical-forest fill-current ml-0.5 transition-colors" />
          </div>
        </div>

        {/* Bottom Overlay Tags */}
        <div className="absolute bottom-3 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-hidden">
            {garden.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-black/45 backdrop-blur-md text-white/90 text-[10px] font-medium whitespace-nowrap border border-white/10"
              >
                #{tag}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-gold-light uppercase tracking-wider flex-shrink-0">
            <Volume2 className="w-3 h-3" />
            Film
          </span>
        </div>
      </button>

      {/* Card Editorial Content */}
      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between space-y-3.5 bg-white">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-editorial font-bold text-neutral-900 group-hover:text-botanical-forest transition-colors tracking-[-0.03em]">
              <Link to={`/gardens/${garden.id}`}>{garden.name}</Link>
            </h3>
            <span className="font-display italic text-xs text-gold font-semibold flex-shrink-0">
              {garden.en}
            </span>
          </div>
          <p className="text-neutral-600 text-[13px] sm:text-sm leading-relaxed line-clamp-2 font-light">
            “{garden.quote}”
          </p>
        </div>

        <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
          <Link
            to={`/gardens/${garden.id}`}
            className="text-xs font-bold text-botanical-forest hover:text-botanical-emerald tracking-tight flex items-center gap-1.5 group/btn"
          >
            <span>정원 쇼케이스</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
          <Link
            to={`/posts/${garden.postId}`}
            className="text-xs font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            스토리 읽기
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function Home() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [activeTab, setActiveTab] = useState('notice');
  const [videoGarden, setVideoGarden] = useState(null);
  const touchStartX = useRef(null);

  const totalArticles = useMemo(() => Math.max(regionsData.length, 138), []);

  const regionPostCounts = useMemo(() => {
    const counts = { mokpo: 0, shinan: 0, haenam: 0, jindo: 0, wando: 0 };
    regionsData.forEach((item) => {
      if (item.regionId && counts[item.regionId] !== undefined) {
        counts[item.regionId] += 1;
      }
    });
    return counts;
  }, []);

  const allNotices = useMemo(() => [...getCustomNotices(), ...NOTICES], []);
  const allPress = useMemo(() => [...getCustomPress(), ...PRESS_RELEASE], []);

  const currentGarden = GARDEN_SHOWCASE[currentIdx];

  const handleNext = useCallback(() => {
    setCurrentIdx((prev) => (prev + 1) % GARDEN_SHOWCASE.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIdx((prev) => (prev - 1 + GARDEN_SHOWCASE.length) % GARDEN_SHOWCASE.length);
  }, []);

  // Auto-advance 8-Garden Hero Stage
  useEffect(() => {
    if (!isPlaying || isHovered || videoGarden) return;
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % GARDEN_SHOWCASE.length);
    }, HERO_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, videoGarden, currentIdx]);

  // Mobile swipe handlers for Hero
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div className="w-full bg-white selection:bg-primary/20 relative overflow-x-clip">
      <SEO
        title="남도예술정원 | Namdo Art Garden — 8대 명품 민간정원 & 여행 큐레이션"
        description="대한민국 남도의 아름다운 8대 민간정원과 자연 경관, 그리고 예술이 어우러진 최고의 여행 코스를 만나보세요."
        keywords="남도예술정원, 8대정원, 남도여행, 전남여행, 완도, 해남, 신안, 진도, 목포, 민간정원"
        schemaData={generateSchema()}
      />
      <EventPopup />
      <VideoStoryModal garden={videoGarden} onClose={() => setVideoGarden(null)} />

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1. 8대 정원 인터랙티브 시네마틱 히어로 (순천만·태화강·Kew 벤치마크)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="남도 8대 예술정원 하이라이트 슬라이드"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full h-[calc(100svh-112px-56px)] min-h-[510px] sm:h-[86vh] sm:min-h-[640px] max-h-[920px] overflow-hidden bg-botanical-deep select-none"
      >
        {/* Fullscreen Crossfade + Ken Burns Ambient Zoom */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentGarden.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <motion.img
              src={currentGarden.img}
              alt={`${currentGarden.name} 대표 풍경`}
              initial={{ scale: 1.07 }}
              animate={{ scale: 1.0 }}
              transition={{ duration: 6.5, ease: 'easeOut' }}
              className="w-full h-full object-cover"
            />
            {/* Living Botanical Gradient Scrim */}
            <div className={`absolute inset-0 bg-gradient-to-t ${currentGarden.moodGradient}`} />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Top-Right Subtle Brand Watermark (Desktop) */}
        <div className="hidden lg:flex absolute top-8 right-12 z-20 items-center gap-3 text-white/75 text-xs tracking-[0.25em] uppercase font-semibold">
          <span className="w-8 h-[1px] bg-gold-light/70" />
          <span className="font-display italic text-sm tracking-[0.18em] text-gold-light">Namdo Art Garden</span>
          <span>·</span>
          <span>8 Master Gardens</span>
        </div>

        {/* Left/Center Dynamic Synchronized Story Stage */}
        <div className="relative z-20 max-w-7xl mx-auto h-full px-5 sm:px-8 lg:px-12 flex flex-col justify-between pt-8 pb-5 sm:pt-14 sm:pb-7">
          {/* Spacer for vertical balance */}
          <div className="hidden sm:block" />

          {/* Main Synchronized Slide Typography */}
          <div className="my-auto max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentGarden.id}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3.5 sm:space-y-5"
              >
                {/* Chapter Badge + Official Designation */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/25 backdrop-blur-md border border-gold-light/40 text-gold-light text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em]">
                    CHAPTER {currentGarden.number} / 08
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-bold">
                    <MapPin className="w-3 h-3 text-primary-light" />
                    전남 {currentGarden.region}
                  </span>
                  <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/15 text-white/85 text-xs font-medium">
                    {currentGarden.officialTitle}
                  </span>
                </div>

                {/* English Display Italic + Impact Korean Title */}
                <div className="space-y-1 sm:space-y-2">
                  <p className="font-display italic text-xl sm:text-3xl md:text-4xl text-gold-light/95 tracking-wide drop-shadow">
                    {currentGarden.en}
                  </p>
                  <h1 className="font-editorial font-bold text-[34px] sm:text-6xl md:text-7xl text-white leading-[1.12] tracking-[-0.04em] drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)]">
                    {currentGarden.name}
                  </h1>
                </div>

                {/* Garden Slogan & Micro Visitor Strip (High-contrast crisp white) */}
                <p className="text-[15.5px] sm:text-xl md:text-2xl text-white font-medium leading-relaxed max-w-2xl drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
                  {currentGarden.slogan}
                </p>

                <div className="hidden sm:flex items-center gap-4 text-xs sm:text-[13px] text-white/90 font-medium pt-0.5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gold-light" />
                    운영시간 {currentGarden.openHours}
                  </span>
                  <span className="text-white/40">|</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-primary-light" />
                    {currentGarden.tags.join(' · ')}
                  </span>
                </div>

                {/* Dual High-Contrast CTAs */}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-2 sm:pt-3">
                  <Link
                    to={`/gardens/${currentGarden.id}`}
                    className="bg-white hover:bg-gold-soft text-botanical-deep py-3 sm:py-3.5 px-5 sm:px-7 rounded-full font-bold text-xs sm:text-sm md:text-base transition-all duration-300 inline-flex items-center gap-2 shadow-[0_12px_30px_rgba(0,0,0,0.35)] hover:scale-[1.03] active:scale-95 group"
                  >
                    <span>정원 쇼케이스 탐험</span>
                    <ArrowRight className="w-4 h-4 text-botanical-forest group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setVideoGarden(currentGarden)}
                    className="bg-black/35 hover:bg-white/25 backdrop-blur-md border border-white/45 text-white py-3 sm:py-3.5 px-5 sm:px-6 rounded-full font-bold text-xs sm:text-sm md:text-base transition-all duration-300 inline-flex items-center gap-2 shadow-lg active:scale-95"
                  >
                    <PlayCircle className="w-4 h-4 sm:w-5 sm:h-5 text-gold-light" />
                    <span>정원주 영상 보기</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Bottom 8-Garden Interactive Transition Rail & Playback Controls ── */}
          <div className="space-y-3 sm:space-y-4">
            {/* Control Row: Prev / Play-Pause / Next + Counter */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="이전 정원 보기"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-white hover:text-botanical-deep text-white border border-white/25 backdrop-blur-md flex items-center justify-center transition-all active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? '자동 전환 일시정지' : '자동 전환 재생'}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-white hover:text-botanical-deep text-white border border-white/25 backdrop-blur-md flex items-center justify-center transition-all active:scale-95"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="다음 정원 보기"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-white hover:text-botanical-deep text-white border border-white/25 backdrop-blur-md flex items-center justify-center transition-all active:scale-95"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <span className="ml-1.5 text-xs font-mono font-bold text-white/90 tracking-widest">
                  {currentGarden.number} <span className="text-white/40">/ 08</span>
                </span>
              </div>

              {/* Mobile Swipe Hint / Desktop All Gardens Link */}
              <span className="sm:hidden text-[11px] text-white/70 font-medium">
                좌우로 밀어 8대 정원 전환
              </span>
              <Link
                to="/gardens"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-white/85 hover:text-gold-light tracking-wider uppercase transition-colors"
              >
                <span>8대 정원 전체보기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Desktop 8-Garden Chapter Selector Rail (Suncheon/Longwood Inspired) */}
            <div className="hidden md:grid grid-cols-8 gap-2 bg-black/35 backdrop-blur-xl p-2 rounded-2xl border border-white/15">
              {GARDEN_SHOWCASE.map((g, idx) => {
                const isActive = idx === currentIdx;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`relative text-left px-3 py-2.5 rounded-xl transition-all duration-300 overflow-hidden ${
                      isActive
                        ? 'bg-white/20 text-white shadow-inner'
                        : 'text-white/65 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono mb-0.5">
                      <span className={isActive ? 'text-gold-light font-bold' : 'text-white/45'}>{g.number}</span>
                      <span className="text-[9.5px] opacity-75">{g.region}</span>
                    </div>
                    <div className="text-xs font-bold truncate tracking-tight">
                      {g.name.replace('4est(포레스트)수목원', '4est수목원')}
                    </div>
                    {/* Animated 5.5s Progress Underline */}
                    <div className="absolute bottom-0 inset-x-0 h-[2.5px] bg-white/10">
                      {isActive && (
                        <div
                          key={`${g.id}-${isPlaying ? 'play' : 'pause'}`}
                          style={{ animationPlayState: isPlaying && !isHovered && !videoGarden ? 'running' : 'paused' }}
                          className="h-full bg-gradient-to-r from-gold-light to-primary-light origin-left animate-hero-progress"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mobile 8-Segment Progress Bar */}
            <div className="grid md:hidden grid-cols-8 gap-1.5">
              {GARDEN_SHOWCASE.map((g, idx) => {
                const isActive = idx === currentIdx;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={`${g.name} 보기`}
                    className="h-1.5 rounded-full bg-white/25 overflow-hidden relative"
                  >
                    {isActive && (
                      <div
                        key={`mob-${g.id}-${isPlaying ? 'play' : 'pause'}`}
                        style={{ animationPlayState: isPlaying && !videoGarden ? 'running' : 'paused' }}
                        className="absolute inset-0 bg-gradient-to-r from-gold-light to-primary-light origin-left animate-hero-progress"
                      />
                    )}
                    {idx < currentIdx && <div className="absolute inset-0 bg-white/75" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2. 남도예술정원 5대 퀵 유틸리티 독 (순천만·태화강 국가정원 벤치마크)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section aria-label="관람객 빠른 메뉴" className="relative z-30 bg-ivory border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-5">
          <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
            {[
              { to: '/gardens', icon: Trees, label: '8대 정원', sub: '컬렉션 안내', isAnchor: false },
              { to: '#featured', icon: Volume2, label: '정원의 소리', sub: '정원주 인터뷰', isAnchor: true },
              { to: '#regions', icon: Compass, label: '5개 권역', sub: '남도 여행코스', isAnchor: true },
              { to: '/posts', icon: BookOpen, label: 'AI 큐레이션', sub: `기사 ${totalArticles}편`, isAnchor: false },
              { to: '/files/namdo-artgarden-leaflet.pdf', icon: FileText, label: '공식 리플릿', sub: 'PDF 가이드', isExternal: true },
            ].map((item) => {
              const inner = (
                <div className="group flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1.5 sm:gap-3 px-2 py-2.5 sm:px-4 sm:py-3 rounded-2xl bg-white hover:bg-botanical-forest border border-neutral-200/80 hover:border-botanical-forest shadow-sm transition-all duration-300 h-full text-center sm:text-left">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-botanical-mist group-hover:bg-white/15 text-botanical-forest group-hover:text-gold-light flex items-center justify-center flex-shrink-0 transition-colors">
                    <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] sm:text-sm font-bold text-neutral-900 group-hover:text-white tracking-tight truncate transition-colors">
                      {item.label}
                    </span>
                    <span className="hidden md:block text-[11px] text-neutral-500 group-hover:text-white/75 truncate transition-colors">
                      {item.sub}
                    </span>
                  </div>
                </div>
              );

              if (item.isExternal) {
                return (
                  <a key={item.label} href={item.to} target="_blank" rel="noopener noreferrer">
                    {inner}
                  </a>
                );
              }
              if (item.isAnchor) {
                return (
                  <a key={item.label} href={item.to}>
                    {inner}
                  </a>
                );
              }
              return (
                <Link key={item.label} to={item.to}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3. 여덟 정원의 「소리」 — 하이엔드 에디토리얼 리디자인
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="featured" className="scroll-mt-32 py-16 sm:py-24 md:py-28 bg-white px-4 sm:px-6 lg:px-8 overflow-hidden relative">
        {/* Subtle Architectural Background Watermark */}
        <div className="pointer-events-none select-none hidden lg:block absolute top-14 right-10 font-display italic text-[180px] leading-none text-neutral-100/80 font-bold">
          08
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Redesigned High-Impact Editorial Header */}
          <div className="mb-12 sm:mb-16 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
            {/* Left: Dual-Hierarchy Impact Title */}
            <div className="space-y-4 sm:space-y-5 max-w-2xl">
              {/* Eyebrow with Soundwave Motif */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3"
              >
                <span className="w-9 h-[2px] bg-gold rounded-full" />
                <span className="inline-flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
                  <span className="w-[2.5px] h-2 bg-botanical-forest rounded-full animate-pulse" />
                  <span className="w-[2.5px] h-3.5 bg-gold rounded-full animate-pulse [animation-delay:150ms]" />
                  <span className="w-[2.5px] h-2.5 bg-botanical-emerald rounded-full animate-pulse [animation-delay:300ms]" />
                </span>
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.26em] uppercase text-botanical-forest">
                  Voices of the 8 Master Gardens
                </span>
              </motion.div>

              {/* Separated 2-Line Editorial Headline (Zero Line Collision) */}
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="space-y-2.5 sm:space-y-3"
              >
                <span className="block font-sans font-semibold text-base sm:text-xl md:text-2xl text-neutral-500 tracking-[-0.025em] leading-snug">
                  남도예술정원이 들려주는
                </span>
                <span className="block font-editorial font-bold text-[34px] sm:text-5xl md:text-6xl lg:text-[64px] text-neutral-900 tracking-[-0.045em] leading-[1.18]">
                  여덟 정원의{' '}
                  <span className="relative inline-block">
                    <span className="text-gradient-botanical">「소리」</span>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 sm:-bottom-1.5 left-1 right-1 h-[4px] sm:h-[5px] rounded-full bg-gradient-to-r from-gold via-gold-light to-primary-light opacity-85"
                    />
                  </span>
                </span>
              </motion.h2>
            </div>

            {/* Right: Curator Quote Block */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="relative pl-5 sm:pl-6 border-l-[3px] border-gold max-w-md lg:pb-1"
            >
              <span
                aria-hidden="true"
                className="font-display text-5xl sm:text-6xl leading-none text-gold/35 absolute -top-5 left-4 select-none"
              >
                “
              </span>
              <p className="text-[14.5px] sm:text-base md:text-[17px] text-neutral-600 font-normal leading-[1.82] tracking-[-0.02em] relative z-10">
                정원을 가꾸는 일은 곧 자신의 인생을 가꾸는 일과 같습니다. 남도 8대 명품 민간정원의 정원주들이 직접 들려주는 사유의 목소리를 영상과 이야기로 만나보세요.
              </p>
              <span className="block mt-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                — Namdo Garden Curators Archive
              </span>
            </motion.div>
          </div>

          {/* Mobile Swipe Hint */}
          <div className="sm:hidden flex items-center justify-between text-xs text-neutral-500 font-medium mb-3.5 px-1">
            <span>좌우로 밀어 8대 정원 영상·스토리 보기</span>
            <span className="font-mono text-[11px] text-botanical-forest font-bold">01 — 08 &rarr;</span>
          </div>

          {/* 8 Gardens Editorial Showcase Grid */}
          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 lg:gap-7 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible">
            {GARDEN_SHOWCASE.map((garden, idx) => (
              <GardenVoiceCard
                key={garden.id}
                garden={garden}
                idx={idx}
                onPlayVideo={setVideoGarden}
              />
            ))}
          </div>

          {/* Bottom Call to Action */}
          <div className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-neutral-100 text-center">
            <Link to="/gardens" className="inline-flex items-center gap-4 sm:gap-5 group">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-neutral-900 group-hover:text-botanical-forest transition-colors">
                8대 명품 정원 컬렉션 전체보기
              </span>
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-neutral-300 flex items-center justify-center group-hover:bg-botanical-forest group-hover:border-botanical-forest group-hover:text-white transition-all duration-300 shadow-sm">
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>

          {/* Travel Week & Official Leaflet Brand Banner */}
          <div className="mt-14 sm:mt-16 bg-gradient-to-br from-botanical-deep via-[#153827] to-neutral-950 text-white rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 md:p-12 shadow-xl border border-botanical-emerald/30 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-gold/15 rounded-full blur-3xl pointer-events-none" />
            <div className="space-y-3 max-w-2xl relative z-10 text-center md:text-left">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/20 text-gold-light text-[11px] font-bold uppercase tracking-widest border border-gold/30">
                2026. 11. 06 — 11. 20 (2주간)
              </span>
              <h3 className="text-xl sm:text-3xl font-editorial font-bold text-white leading-snug space-y-1">
                <span className="block font-display text-gold-light text-lg sm:text-2xl italic font-normal">
                  We Must Cultivate Our Garden
                </span>
                <span className="block font-sans tracking-[-0.03em]">
                  남도예술정원 여행주간 4대 프로그램 & 공식 리플릿
                </span>
              </h3>
              <p className="text-white/75 text-xs sm:text-sm font-light leading-relaxed">
                8대 정원 투어, 예술무대, 지역 크리에이터 특화체험, 비전세미나 및 스탬프 투어 안내와 공식 리플릿 PDF를 만나보세요.
              </p>
            </div>
            <Link
              to="/about-us"
              className="px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white hover:bg-gold-soft text-botanical-deep font-bold text-xs sm:text-sm tracking-wide shadow-xl flex items-center gap-2 group flex-shrink-0 relative z-10 transition-all hover:scale-105"
            >
              <span>정원 소개 & 리플릿 받기</span>
              <ArrowRight className="w-4 h-4 text-botanical-forest group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 4. 5개 권역 인터랙티브 익스플로러 (태화강 국가정원 벤치마크)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="regions" className="scroll-mt-32 py-16 sm:py-24 bg-ivory px-4 sm:px-6 lg:px-8 border-y border-neutral-200/70">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-14 max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-2 text-botanical-forest font-bold tracking-[0.28em] uppercase text-[11px] sm:text-xs">
              <span className="w-6 h-[1.5px] bg-gold" />
              5 Cultural Districts
              <span className="w-6 h-[1.5px] bg-gold" />
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial text-neutral-900 font-bold tracking-[-0.035em]">
              남도 5개 권역 <span className="text-botanical-forest">정원 탐방</span>
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base md:text-lg font-light leading-relaxed">
              다도해의 푸른 바다와 숲이 어우러진 목포·신안·해남·진도·완도 5개 권역의 여행 스토리를 탐험해 보세요.
            </p>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 -mx-4 px-4 pb-3 sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:gap-4 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible">
            {REGIONS.map((region) => (
              <Link
                key={region.id}
                to={region.link}
                className="group block relative w-[68vw] max-w-[240px] flex-shrink-0 snap-center h-[290px] sm:w-auto sm:max-w-none sm:h-[400px] rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 bg-neutral-900"
              >
                <img
                  src={region.image}
                  alt={region.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-botanical-deep/90 via-black/25 to-black/20 group-hover:from-botanical-deep/80 transition-colors duration-500" />

                {/* Top Dynamic Article Count Badge */}
                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
                  <span className="font-display italic text-xs text-gold-light tracking-wider">
                    {region.en}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white text-[10.5px] font-bold">
                    스토리 {regionPostCounts[region.id] || 0}편
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 z-20 p-6">
                  <div className="transform translate-y-1.5 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-gold-light font-semibold tracking-tight text-xs mb-1 block">
                      {region.desc}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-editorial font-bold text-white mb-3 drop-shadow-md">
                      {region.name}권
                    </h3>
                    <div className="w-10 h-[3px] bg-gradient-to-r from-gold-light to-primary-light transform origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-500 rounded-full" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 5. AI 에디터 & 서포터즈 큐레이션 — Kew "What's On" Bento Grid
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="editor-picks" className="scroll-mt-32 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-10 sm:mb-14 gap-4 border-b pb-6 sm:pb-8 border-neutral-200">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-botanical-forest font-bold tracking-[0.25em] uppercase text-[11px] sm:text-xs">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                AI Editor & Supporters Curation
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-editorial font-bold text-neutral-900 tracking-[-0.035em]">
                지금 주목할 <span className="text-botanical-forest">남도 여행 스토리</span>
              </h2>
              <p className="text-neutral-500 text-sm sm:text-base font-light">
                최신 서포터즈 현장 취재기와 숨은 미식·숙소·트레킹 코스를 엄선했습니다.
              </p>
            </div>
            <Link
              to="/posts"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-botanical-forest hover:text-botanical-emerald tracking-tight group flex-shrink-0"
            >
              <span>전체 아카이브({totalArticles}편) 보기</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Bento Magazine Grid (Featured 2x2 Card + 6 Supporting Cards) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {CURATION_PICKS.map((post, idx) => {
              if (idx === 0) {
                return (
                  <Link
                    key={post.id}
                    to={`/posts/${post.id}`}
                    className="group col-span-2 lg:col-span-2 lg:row-span-2 relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 bg-neutral-900 min-h-[280px] sm:min-h-[380px] lg:min-h-full flex flex-col justify-end"
                  >
                    <img
                      src={post.img}
                      alt={post.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-botanical-deep/95 via-black/35 to-black/15" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                      <span className="inline-flex items-center gap-1.5 bg-gold text-white px-3 py-1 rounded-full text-[11px] font-bold shadow-md">
                        <post.icon className="w-3.5 h-3.5" />
                        <span>EDITOR'S PICK · {post.region}</span>
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-white/85 text-[10.5px] font-mono">
                        {post.date}
                      </span>
                    </div>

                    <div className="relative z-10 p-5 sm:p-8 space-y-2.5">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-editorial font-bold text-white leading-[1.32] tracking-[-0.03em] group-hover:text-gold-light transition-colors break-keep">
                        {post.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 font-light line-clamp-2 leading-relaxed">
                        {post.summary}
                      </p>
                      <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-bold text-gold-light">
                        <span>기사 자세히 읽기</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                );
              }

              return (
                <Link
                  key={post.id}
                  to={`/posts/${post.id}`}
                  className="group flex flex-col bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200/75 hover:border-botanical-emerald/40 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                    <img
                      src={post.img}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold text-botanical-deep flex items-center gap-1 shadow-sm">
                      <post.icon className="w-3 h-3 text-botanical-forest" />
                      <span>{post.cat}</span>
                    </div>
                  </div>
                  <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
                    <h3 className="text-[13.5px] sm:text-[15px] font-sans font-bold tracking-[-0.03em] text-neutral-900 group-hover:text-botanical-forest transition-colors leading-[1.4] line-clamp-2 break-keep">
                      {post.title}
                    </h3>
                    <div className="flex items-center justify-between text-[10.5px] text-neutral-400 font-mono pt-1">
                      <span>{post.region}</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 6. 남도 소식 & 공지
      ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-neutral-50 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-neutral-200/70">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-10 sm:mb-14">
            <span className="text-botanical-forest font-bold tracking-[0.28em] uppercase text-[11px] sm:text-xs mb-2.5 block">
              Latest Updates
            </span>
            <h2 className="text-3xl md:text-5xl font-editorial text-neutral-900 font-bold mb-3 tracking-[-0.035em]">
              남도 소식 & 공지
            </h2>
            <p className="text-neutral-500 font-light max-w-xl mx-auto text-sm md:text-base">
              남도예술정원의 새로운 이벤트 소식과 보도 자료를 가장 먼저 만나보세요.
            </p>
          </div>

          {/* Interactive Tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex p-1.5 bg-neutral-200/70 backdrop-blur-md rounded-full border border-neutral-300/50">
              <button
                type="button"
                onClick={() => setActiveTab('notice')}
                className={`relative z-10 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs md:text-sm font-bold tracking-wider transition-colors duration-300 flex items-center gap-2 ${
                  activeTab === 'notice' ? 'text-white' : 'text-neutral-700 hover:text-neutral-950'
                }`}
              >
                {activeTab === 'notice' && (
                  <motion.div
                    layoutId="newsActiveTabBg"
                    className="absolute inset-0 rounded-full bg-botanical-deep shadow-md -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Bell className="w-3.5 h-3.5" />
                <span>공지사항</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('press')}
                className={`relative z-10 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs md:text-sm font-bold tracking-wider transition-colors duration-300 flex items-center gap-2 ${
                  activeTab === 'press' ? 'text-white' : 'text-neutral-700 hover:text-neutral-950'
                }`}
              >
                {activeTab === 'press' && (
                  <motion.div
                    layoutId="newsActiveTabBg"
                    className="absolute inset-0 rounded-full bg-botanical-deep shadow-md -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Newspaper className="w-3.5 h-3.5" />
                <span>언론보도</span>
              </button>
            </div>
          </div>

          {/* Tab Content Panels */}
          <div className="max-w-4xl mx-auto min-h-[340px]">
            <AnimatePresence mode="wait">
              {activeTab === 'notice' && (
                <motion.div
                  key="notice"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {allNotices.map((item) => {
                    const CardWrapper = item.isExternal ? 'a' : Link;
                    const linkProps = item.isExternal
                      ? { href: item.link, target: '_blank', rel: 'noopener noreferrer' }
                      : { to: item.link || '/posts' };

                    return (
                      <CardWrapper
                        key={item.id}
                        {...linkProps}
                        className="group flex flex-col md:flex-row md:items-center justify-between p-5 sm:p-7 rounded-3xl bg-white border border-neutral-200/75 hover:border-botanical-emerald/40 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer gap-5"
                      >
                        <div className="flex items-start sm:items-center gap-4 sm:gap-5 flex-grow">
                          {item.thumbnail && (
                            <div className="w-16 h-22 sm:w-24 sm:h-28 flex-shrink-0 rounded-2xl overflow-hidden border border-neutral-200/70 shadow-sm bg-neutral-100">
                              <img
                                src={item.thumbnail}
                                alt={item.title}
                                loading="lazy"
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                          )}
                          <div className="space-y-1.5 max-w-2xl">
                            <span className="inline-block text-[10px] font-bold text-botanical-forest tracking-widest uppercase bg-botanical-mist px-2.5 py-0.5 rounded-full">
                              Notice
                            </span>
                            <h3 className="text-base sm:text-lg md:text-xl font-bold text-neutral-900 group-hover:text-botanical-forest transition-colors flex items-center gap-2 tracking-[-0.025em]">
                              <span>{item.title}</span>
                              {item.isExternal && <ExternalLink className="w-4 h-4 text-neutral-400 flex-shrink-0" />}
                            </h3>
                            <p className="text-neutral-500 font-light text-xs sm:text-sm line-clamp-2 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center md:flex-col justify-between md:justify-center border-t md:border-t-0 pt-3 md:pt-0 border-neutral-100 flex-shrink-0">
                          <span className="text-xs font-bold text-neutral-400 tracking-wider font-mono">{item.date}</span>
                          <span className="text-[11px] font-bold text-botanical-forest tracking-wider uppercase md:mt-2 block group-hover:translate-x-1 duration-300">
                            자세히 보기 &rarr;
                          </span>
                        </div>
                      </CardWrapper>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === 'press' && (
                <motion.div
                  key="press"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  {allPress.map((item) => {
                    const CardWrapper = item.isExternal ? 'a' : Link;
                    const linkProps = item.isExternal
                      ? { href: item.link, target: '_blank', rel: 'noopener noreferrer' }
                      : { to: item.link };

                    return (
                      <CardWrapper
                        key={item.id}
                        {...linkProps}
                        className="group flex flex-col rounded-3xl overflow-hidden bg-white border border-neutral-200/75 hover:border-botanical-emerald/40 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-full"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute top-3.5 left-3.5 bg-botanical-deep/85 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-gold-light tracking-widest uppercase">
                            {item.source}
                          </div>
                        </div>
                        <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
                          <div className="space-y-2">
                            <span className="text-[11px] font-bold text-neutral-400 tracking-wider font-mono block">{item.date}</span>
                            <h3 className="text-base md:text-lg font-sans font-bold tracking-[-0.03em] text-neutral-900 group-hover:text-botanical-forest transition-colors leading-[1.42] line-clamp-2 break-keep">
                              {item.title}
                            </h3>
                            <p className="text-neutral-500 font-light text-xs line-clamp-3 leading-relaxed">{item.desc}</p>
                          </div>
                          <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] font-bold tracking-wider text-botanical-forest uppercase">
                            <span>{item.isExternal ? '기사 원문 보기' : '소식 자세히 보기'}</span>
                            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      </CardWrapper>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Video Callout Finale */}
      <section className="relative py-24 md:py-32 bg-botanical-deep overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
            src="/images/gardens/sani/garden-sani-04.webp"
            alt="남도예술정원 파노라마 풍경"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-botanical-deep/95 via-botanical-deep/65 to-botanical-deep/80" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <a
            href="https://www.youtube.com/@%EB%82%A8%EB%8F%84%EC%98%88%EC%88%A0%EC%A0%95%EC%9B%90"
            target="_blank"
            rel="noreferrer"
            aria-label="남도예술정원 공식 유튜브 채널 열기"
            className="inline-block mb-7 group cursor-pointer"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gold/90 hover:bg-gold flex items-center justify-center text-white mx-auto shadow-[0_0_50px_rgba(184,146,90,0.45)] group-hover:scale-110 transition-transform">
              <PlayCircle className="w-10 h-10 md:w-12 md:h-12 ml-0.5" />
            </div>
          </a>
          <p className="font-display italic text-gold-light text-lg sm:text-xl mb-2">
            Official Film Archive
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-editorial font-bold mb-5 leading-[1.22] tracking-[-0.035em] drop-shadow-lg">
            자연이 들려주는<br />진정한 쉼의 이야기
          </h2>
          <p className="text-sm sm:text-lg md:text-xl text-white/80 font-light mb-9 max-w-2xl mx-auto leading-relaxed">
            남도예술정원 공식 유튜브 채널에서 8대 정원주들의 생생한 인터뷰와 사계절 아름다운 풍광을 영상으로 만나보세요.
          </p>
          <a
            href="https://www.youtube.com/@%EB%82%A8%EB%8F%84%EC%98%88%EC%88%A0%EC%A0%95%EC%9B%90"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-white text-botanical-deep px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm uppercase tracking-widest hover:bg-gold hover:text-white transition-all shadow-xl"
          >
            <span>Watch Now on YouTube</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
