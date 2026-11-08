'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useWhiteboardStore } from '@/store/useWhiteboardStore';
import { Check, X, Folder, Search, ArrowLeft, Images, Star } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { inFolder, searchKey, type JournalCard, type JournalLibrary } from '@/lib/journalCatalog';

// Virtual folders. Real folder ids come from directory names and always start
// with a letter or digit, so these sentinels cannot collide with one.
const ALL_CARDS = '*';
const FAVORITES = '!';

const buttonStyle: React.CSSProperties = {
  border: '1px solid var(--border)', borderRadius: '12px', padding: '10px 14px',
  background: 'var(--background)', color: 'var(--foreground)', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', minHeight: '44px',
};

export default function JournalImagePicker({ onClose }: { onClose: () => void }) {
  const [library, setLibrary] = useState<JournalLibrary>({ images: [], cards: [], folders: [] });
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesError, setFavoritesError] = useState<string | null>(null);
  const [folder, setFolder] = useState('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  // Saves run one after another, so quick clicks cannot store an outdated list.
  const saveQueue = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => { closeRef.current = onClose; }, [onClose]);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchImages() {
      try {
        const res = await fetch('/api/journal', { signal: controller.signal });
        if (!res.ok) throw new Error('Karten konnten nicht geladen werden.');
        const data = await res.json();
        if (!Array.isArray(data.cards) || !Array.isArray(data.folders)) throw new Error('Ungültige Kartenbibliothek.');
        setLibrary(data);
      } catch {
        if (!controller.signal.aborted) setError('Die Journal-Karten konnten nicht geladen werden. Bitte öffne die Auswahl erneut.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    async function fetchFavorites() {
      try {
        const res = await fetch('/api/journal/favorites', { signal: controller.signal });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data.favorites)) setFavorites(data.favorites.filter((url: unknown) => typeof url === 'string'));
      } catch { /* favourites stay empty; the cards themselves still work */ }
    }
    void fetchImages();
    void fetchFavorites();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeRef.current();
      if (event.key !== 'Tab') return;
      const controls = dialogRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input');
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialogRef.current)) {
        event.preventDefault(); first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('keydown', onKeyDown); previous?.focus(); };
  }, []);

  const search = searchKey(query.trim());
  const searching = search.length > 0;
  const favorite = new Set(favorites);
  const inScope = (card: JournalCard) => {
    if (!folder || folder === ALL_CARDS) return true;
    if (folder === FAVORITES) return favorite.has(card.url);
    return searching ? inFolder(card.folder, folder) : card.folder === folder;
  };
  const cards = library.cards.filter(card => inScope(card) &&
    (!searching || searchKey(`${card.name} ${library.folders.find(item => item.id === card.folder)?.label ?? ''}`).includes(search))
  );
  const favoriteCount = library.cards.filter(card => favorite.has(card.url)).length;
  const subfolders = folder === FAVORITES ? [] : library.folders.filter(item => {
    const parent = item.id.includes('/') ? item.id.slice(0, item.id.lastIndexOf('/')) : '';
    return parent === folder;
  });
  const title = folder === ALL_CARDS ? 'Alle Karten' : folder === FAVORITES ? 'Favoriten'
    : library.folders.find(item => item.id === folder)?.label ?? 'Ordner';
  const selected = new Set(selectedImages);
  const navigate = (next: string) => { setFolder(next); setQuery(''); };
  const toggle = (url: string) => setSelectedImages(current =>
    current.includes(url) ? current.filter(item => item !== url) : [...current, url]);

  const toggleFavorite = (url: string) => {
    const next = favorite.has(url) ? favorites.filter(item => item !== url) : [...favorites, url];
    setFavorites(next);
    setFavoritesError(null);
    saveQueue.current = saveQueue.current.then(async () => {
      try {
        const res = await fetch('/api/journal/favorites', {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ favorites: next }),
        });
        if (!res.ok) throw new Error('save failed');
      } catch {
        setFavoritesError('Die Favoriten konnten nicht gespeichert werden.');
      }
    });
  };

  const addSelected = () => {
    if (!selectedImages.length) return;
    const state = useWhiteboardStore.getState();
    state.setJournalImages([...state.journalImages, ...selectedImages.map(url => ({ id: uuidv4(), url }))]);
    onClose();
  };

  if (typeof document === 'undefined') return null;

  // The journal sidebar creates its own stacking context. Render the dialog at
  // the document root so board tools cannot cover it, particularly on phones.
  return createPortal(
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)', padding: '12px' }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="journal-picker-title" tabIndex={-1}
        style={{ background: 'var(--surface)', color: 'var(--foreground)', width: '100%', maxWidth: '900px', height: 'min(820px, 90dvh)', borderRadius: '24px', padding: 'clamp(16px, 3vw, 28px)', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <h2 id="journal-picker-title" style={{ margin: 0, fontSize: 'clamp(1.2rem, 3vw, 1.7rem)' }}>Journal-Karten auswählen</h2>
          <button onClick={onClose} aria-label="Auswahl schließen" style={buttonStyle}><X size={22} /></button>
        </div>

        <label style={{ ...buttonStyle, justifyContent: 'flex-start', cursor: 'text' }}>
          <Search size={20} aria-hidden="true" />
          <input type="search" aria-label={folder && folder !== ALL_CARDS ? `Karten in ${title} suchen` : 'Alle Journal-Karten suchen'}
            placeholder={folder && folder !== ALL_CARDS ? `In ${title} suchen …` : 'Alle Karten suchen …'}
            value={query} onChange={event => setQuery(event.target.value)}
            style={{ width: '100%', minWidth: 0, border: 'none', outline: 'none', background: 'transparent', color: 'inherit', font: 'inherit' }} />
        </label>

        <nav aria-label="Kartenordner" style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          {folder && <button onClick={() => navigate(folder.includes('/') ? folder.slice(0, folder.lastIndexOf('/')) : '')} style={buttonStyle}><ArrowLeft size={18} />Zurück</button>}
          {folder && <button onClick={() => navigate('')} style={buttonStyle}>Alle Ordner</button>}
          {!folder && <button onClick={() => navigate(ALL_CARDS)} style={buttonStyle}><Images size={18} />Alle Karten ({library.cards.length})</button>}
          <span style={{ fontWeight: 700 }}>{folder ? title : 'Ordner'}</span>
        </nav>
        {favoritesError && <p role="alert" style={{ margin: 0, color: 'var(--danger, #b91c1c)' }}>{favoritesError}</p>}

        <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '3px' }} aria-busy={loading}>
          {loading ? <p role="status">Karten werden geladen …</p> : error ? <p role="alert">{error}</p> : (
            <>
              {!searching && folder !== ALL_CARDS && folder !== FAVORITES && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))', gap: '12px' }}>
                  {!folder && (
                    <button onClick={() => navigate(FAVORITES)} style={{ ...buttonStyle, justifyContent: 'flex-start', textAlign: 'left', minHeight: '84px' }}>
                      <Star size={28} color="var(--primary)" fill={favoriteCount ? 'var(--primary)' : 'none'} style={{ flexShrink: 0 }} aria-hidden="true" />
                      <span><strong style={{ display: 'block' }}>Favoriten</strong><span style={{ display: 'block', opacity: 0.7, fontSize: '0.85rem', marginTop: '4px' }}>{favoriteCount ? `${favoriteCount} Karte${favoriteCount === 1 ? '' : 'n'}` : 'Karten mit dem Stern markieren'}</span></span>
                    </button>
                  )}
                  {subfolders.map(item => (
                    <button key={item.id} onClick={() => navigate(item.id)} style={{ ...buttonStyle, justifyContent: 'flex-start', textAlign: 'left', minHeight: '84px' }}>
                      <Folder size={28} color="var(--primary)" style={{ flexShrink: 0 }} aria-hidden="true" />
                      <span><strong style={{ display: 'block' }}>{item.label}</strong><span style={{ display: 'block', opacity: 0.7, fontSize: '0.85rem', marginTop: '4px' }}>{item.count ? `${item.count} Karte${item.count === 1 ? '' : 'n'}` : 'Noch keine Karten'}</span></span>
                    </button>
                  ))}
                </div>
              )}
              {(searching || !!folder) && (
                <>
                  <p role="status" style={{ opacity: 0.7 }}>{cards.length} Karte{cards.length === 1 ? '' : 'n'}{searching ? ' gefunden' : ''}</p>
                  {cards.length === 0 ? <p>{searching ? 'Keine passenden Karten gefunden.' : folder === FAVORITES ? 'Noch keine Favoriten. Tippe auf den Stern einer Karte, um sie hier zu sammeln.' : subfolders.length ? 'Weitere Karten findest du in den Unterordnern.' : 'Für diesen Ordner sind noch keine Karten vorhanden.'}</p> : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(170px, 100%), 1fr))', gap: '14px' }}>
                      {cards.map(card => (
                        // The star sits next to the selection button, never inside it: a button may not contain a button.
                        <div key={card.url} style={{ position: 'relative', display: 'flex' }}>
                          <button onClick={() => toggle(card.url)} aria-pressed={selected.has(card.url)} aria-label={card.name}
                            style={{ flex: 1, minWidth: 0, padding: 0, background: 'white', color: '#1e293b', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer', border: selected.has(card.url) ? '3px solid var(--primary)' : '3px solid var(--border)', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={card.url} alt="" loading="lazy" style={{ width: '100%', aspectRatio: '3 / 2', objectFit: 'contain', display: 'block' }} />
                            <span style={{ display: 'block', padding: '7px', fontSize: '0.85rem', fontWeight: 700 }}>{card.name}</span>
                            {selected.has(card.url) && <span style={{ position: 'absolute', top: '6px', right: '6px', width: '28px', height: '28px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Check size={18} /></span>}
                          </button>
                          <button onClick={() => toggleFavorite(card.url)} aria-pressed={favorite.has(card.url)}
                            aria-label={favorite.has(card.url) ? `${card.name} aus den Favoriten entfernen` : `${card.name} zu den Favoriten hinzufügen`}
                            title={favorite.has(card.url) ? 'Aus den Favoriten entfernen' : 'Zu den Favoriten hinzufügen'}
                            style={{ position: 'absolute', top: '6px', left: '6px', width: '34px', height: '34px', borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.85)', color: favorite.has(card.url) ? '#eab308' : '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 6px rgba(0,0,0,0.15)' }}>
                            <Star size={19} fill={favorite.has(card.url) ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
          <span role="status">{selectedImages.length ? `${selectedImages.length} Karte${selectedImages.length === 1 ? '' : 'n'} ausgewählt` : 'Karten aus mehreren Ordnern auswählen'}</span>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {!!selectedImages.length && <button onClick={() => setSelectedImages([])} style={buttonStyle}>Auswahl leeren</button>}
            <button onClick={addSelected} disabled={!selectedImages.length} style={{ ...buttonStyle, background: 'var(--primary)', color: 'white', fontWeight: 700, opacity: selectedImages.length ? 1 : 0.5, cursor: selectedImages.length ? 'pointer' : 'default' }}>Hinzufügen{selectedImages.length ? ` (${selectedImages.length})` : ''}</button>
          </div>
        </div>
      </div>
    </div>, document.body
  );
}
