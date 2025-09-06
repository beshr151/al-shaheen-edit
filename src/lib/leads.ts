import { supabase } from '@/lib/media';

export type LeadPayload = {
  name: string;
  phone: string;
  company?: string;
  email?: string;
  service?: string;
  message?: string;
  source?: string;
  ua?: string;
};

export async function createLead(payload: LeadPayload): Promise<{ ok: boolean; error?: string }> {
  try {
    if (!supabase) return { ok: false, error: 'Supabase not configured' };
    const { error } = await supabase.from('leads').insert([payload]);
    if (error) {
      console.error('leads insert error');
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (e: any) {
    return { ok: false, error: e?.message || 'Unknown error' };
  }
}