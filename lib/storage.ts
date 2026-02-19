import { ImsakiyahData } from '@/types/imsakiyah';

const KEYS = {
  LOCATION: 'nurramadhan_location',
  JADWAL: 'nurramadhan_jadwal',
  LAST_READ: 'nurramadhan_lastread',
  BOOKMARKS: 'nurramadhan_bookmarks',
  THEME: 'nurramadhan_theme',
  QARI: 'nurramadhan_qari',
};

export interface SavedLocation {
  provinsi: string;
  kabkota: string;
}

export interface LastRead {
  suratNomor: number;
  ayatNomor: number;
  suratNama: string;
}

export interface Bookmark {
  suratNomor: number;
  ayatNomor: number;
  teksArab: string;
}

// Location
export const saveLocation = (location: SavedLocation) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(KEYS.LOCATION, JSON.stringify(location));
  }
};

export const getSavedLocation = (): SavedLocation | null => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(KEYS.LOCATION);
    return data ? JSON.parse(data) : null;
  }
  return null;
};

// Jadwal Cache
export const saveJadwalCache = (data: ImsakiyahData) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(KEYS.JADWAL, JSON.stringify(data));
  }
};

export const getJadwalCache = (): ImsakiyahData | null => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(KEYS.JADWAL);
    return data ? JSON.parse(data) : null;
  }
  return null;
};

// Last Read
export const saveLastRead = (data: LastRead) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(KEYS.LAST_READ, JSON.stringify(data));
  }
};

export const getLastRead = (): LastRead | null => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(KEYS.LAST_READ);
    return data ? JSON.parse(data) : null;
  }
  return null;
};

// Bookmarks
export const saveBookmark = (bookmark: Bookmark) => {
  if (typeof window !== 'undefined') {
    const bookmarks = getBookmarks();
    // Check if exists
    if (!bookmarks.some(b => b.suratNomor === bookmark.suratNomor && b.ayatNomor === bookmark.ayatNomor)) {
      bookmarks.push(bookmark);
      localStorage.setItem(KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    }
  }
};

export const removeBookmark = (suratNomor: number, ayatNomor: number) => {
  if (typeof window !== 'undefined') {
    const bookmarks = getBookmarks().filter(b => !(b.suratNomor === suratNomor && b.ayatNomor === ayatNomor));
    localStorage.setItem(KEYS.BOOKMARKS, JSON.stringify(bookmarks));
  }
};

export const getBookmarks = (): Bookmark[] => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(KEYS.BOOKMARKS);
    return data ? JSON.parse(data) : [];
  }
  return [];
};

export const isBookmarked = (suratNomor: number, ayatNomor: number): boolean => {
  const bookmarks = getBookmarks();
  return bookmarks.some(b => b.suratNomor === suratNomor && b.ayatNomor === ayatNomor);
};
