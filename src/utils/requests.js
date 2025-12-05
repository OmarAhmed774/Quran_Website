export const getSurah = async () => {
  try {
    const res = await fetch('https://mp3quran.net/api/v3/suwar?language=ar');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching Surah data:', error);
  }
};

export const getTadabor = async (id) => {
  try {
    const res = await fetch(`https://mp3quran.net/api/v3/tadabor?sura=${id}&language=ar`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching Surah data:', error);
  }
};

export const getTafasir = async () => {
  try {
    const res = await fetch('https://www.mp3quran.net/api/v3/tafsir?tafsir=1&language=ar');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching Surah data:', error);
  }
};

export const getVideos = async () => {
  try {
    const res = await fetch('https://www.mp3quran.net/api/v3/videos?language=ar');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching Surah data:', error);
  }
};
export const getRadios = async () => {
  try {
    const res = await fetch('https://mp3quran.net/api/v3/radios?language=ar');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching Surah data:', error);
  }
};
export const getReciters = async () => {
  try {
    const res = await fetch('https://mp3quran.net/api/v3/reciters?language=ar');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching Surah data:', error);
  }
};
