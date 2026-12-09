import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { STORAGE_KEY, parseFavourites, toggleFavourite } from '@/lib/transport';
interface FavouritesContext { ids: string[]; toggle: (id: string) => void; ready: boolean; notice: string }
const Context = createContext<FavouritesContext>({ ids: [], toggle: () => {}, ready: false, notice: '' });
export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]); const [ready, setReady] = useState(false); const [notice, setNotice] = useState('');
  useEffect(() => { try { setIds(parseFavourites(localStorage.getItem(STORAGE_KEY))); } catch { setNotice('Browser storage is unavailable. Saved routes will last only for this visit.'); } setReady(true); const sync = (event: StorageEvent) => { if (event.key === STORAGE_KEY) setIds(parseFavourites(event.newValue)); }; window.addEventListener('storage', sync); return () => window.removeEventListener('storage', sync); }, []);
  const toggle = (id: string) => { const next = toggleFavourite(ids, id); setIds(next); try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); setNotice(next.includes(id) ? 'Route saved to your favourites.' : 'Route removed from your favourites.'); } catch { setNotice('Route updated for this visit. Your browser could not save it.'); } };
  return <Context.Provider value={{ ids, toggle, ready, notice }}>{children}</Context.Provider>;
}
export const useFavourites = () => useContext(Context);
