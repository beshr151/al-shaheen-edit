export const seedMedia = {
  'solutions/55h':             [{ src:'/lovable-uploads/714c77fa-f1f4-4043-b486-4ce16d50bebf.png', alt:'شاشات تفاعلية' }],
  'solutions/totem':           [{ src:'/lovable-uploads/64fb5b6b-f48f-42f0-b0f4-8645c2285378.png', alt:'شاشات كيوسك' }],
  'solutions/table':           [{ src:'/lovable-uploads/82265912-936f-4ad0-af1c-34736201e958.png', alt:'شاشات اللمس' }],
  'solutions/video-wall':      [{ src:'/lovable-uploads/3998425c-e7cf-4a4d-bd29-81af873d6456.png', alt:'شاشات عرض فيديو وول' }],
  'solutions/transparent-oled':[ { src:'/lovable-uploads/3b4b333a-ec23-474a-9739-6706524dd153.png', alt:'الإنتاج الإعلامي' }],
  'solutions/gesture':         [{ src:'/lovable-uploads/714c77fa-f1f4-4043-b486-4ce16d50bebf.png', alt:'شاشات تفاعلية بالإيماءات' }],
  'solutions/hologram':        [{ src:'/lovable-uploads/abe13bc8-ddee-40e3-9be7-6cbc155c372d.png', alt:'عرض ثلاثي الأبعاد' }],
  'portfolio':                 [{ src:'https://images.unsplash.com/photo-1531297484001-80022131f5a1', alt:'من معرض بالرياض' }]
} as const;
export const seedAlias: Record<string, keyof typeof seedMedia> = {
  'solutions/kiosk': 'solutions/totem',
  'solutions/touch-table': 'solutions/table',
  'solutions/interactive-screens': 'solutions/55h'
};

export type SeedKey = keyof typeof seedMedia;
export type SeedItem = { src: string; alt: string };