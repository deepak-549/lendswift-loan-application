import { useEffect, useRef, useState } from 'react';
import { encryptDraft } from '../lib/crypto';
import type { ApplicationData } from '../types/application';

export const getStorageKey = (loanType:string) => `lendswift_draft_${loanType}`;
export const DRAFT_KEYS = ['personal', 'home', 'business'].map(getStorageKey);
export function useAutoSave(data:ApplicationData, step:number, enabled = true, interval = 30000) {
  const timer = useRef<number|undefined>(undefined); const [savedAt, setSavedAt] = useState<Date|null>(null); useEffect(() => {
    if (!enabled) return; window.clearTimeout(timer.current); timer.current = window.setTimeout(async () => {
      try {
        const encrypted = await encryptDraft({
          version: '1.0', timestamp: Date.now(), step, loanType: data.loanType, data,
        }); localStorage.setItem(getStorageKey(data.loanType), encrypted); setSavedAt(new Date());
      } catch { /* Storage may be unavailable or exceed quota; keep the form usable. */ }
    }, interval); return () => window.clearTimeout(timer.current);
  }, [data, step, enabled, interval]); return { savedAt };
}
