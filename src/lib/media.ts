import { createClient } from '@supabase/supabase-js';

const URL    = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const ANON   = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const BUCKET = (import.meta.env.VITE_SUPABASE_BUCKET as string | undefined) || 'Public';

export const supabase = (URL && ANON) ? createClient(URL, ANON) : null;

export type MediaItem = { url: string; alt: string };

/** مرادفات مسموحة لأسماء المجلدات لتفادي اختلاف التسمية */
export const MEDIA_ALIASES: Record<string, string[]> = {
  'solutions/kiosk': ['solutions/totem'],
  'solutions/touch-table': ['solutions/table'],
  'solutions/interactive-screens': ['solutions/55h', 'solutions/interactive'],
  'solutions/video-wall': ['solutions/video-wall'],
  'solutions/hologram': ['solutions/hologram'],
  'solutions/projectors': ['solutions/projectors'],
  'portfolio': ['portfolio'],
};

/** جرّب عدة بادئات حتى تلقى صور */
export async function listAny(prefixOrAliases: string | string[]): Promise<MediaItem[]> {
  const prefixes = Array.isArray(prefixOrAliases) ? prefixOrAliases : [prefixOrAliases];
  for (const raw of prefixes) {
    for (const p of [raw, raw.replace(/\/+$/,'') , raw.replace(/\/+$/,'') + '/']) {
      const got = await listOnce(p);
      if (got.length) return got;
    }
  }
  return [];
}

/** تحميل محتويات مجلد واحد (غير تراجعي) */
async function listOnce(prefix: string): Promise<MediaItem[]> {
  try {
    if (!supabase) return [];
    const clean = prefix.replace(/^\/+|\/+$/g, '');
    const { data, error } = await supabase
      .storage.from(BUCKET)
      .list(clean, { limit: 100, sortBy: { column: 'name', order: 'asc' } });
    if (error || !data) return [];
    return data
      .filter(x => !!x.name && !x.name.endsWith('.tmp'))
      .map(x => {
        const path = `${clean}/${x.name}`;
        const { data: pub } = supabase!.storage.from(BUCKET).getPublicUrl(path);
        return {
          url: pub?.publicUrl ?? '',
          alt: x.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
        };
      });
  } catch {
    return [];
  }
}

/** واجهة قديمة – تبقى شغّالة */
export async function listMedia(prefix: string) {
  const aliases = MEDIA_ALIASES[prefix] ? [prefix, ...MEDIA_ALIASES[prefix]] : [prefix];
  return listAny(aliases);
}