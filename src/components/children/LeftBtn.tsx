import { useRef, useState, useEffect } from 'react';
import { moon, sun, music } from '../../assets/Shareimg';

const LeftBtn = () => {
  let test_music = true;
  const controle_music = useRef<HTMLAudioElement>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
      setIsDarkMode(true);
      document.body.style.filter = 'invert(1) hue-rotate(180deg)';
    }
  }, []);

  const play_music = () => {
    const musicref = document.querySelector('.playmusic');
    if (musicref) {
      if (test_music) {
        musicref.innerHTML = "Pause ⏸";
        test_music = !test_music;
        if (controle_music.current) controle_music.current.play();
      } else {
        musicref.innerHTML = "Play  <b>►</b>";
        test_music = !test_music;
        if (controle_music.current) controle_music.current.pause();
      }
    }
  };

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    
    // Utiliser un filtre CSS pour inverser les couleurs
    if (newMode) {
      document.body.style.filter = 'invert(1) hue-rotate(180deg)';
      // Réinverser les images pour qu'elles restent normales
      const images = document.querySelectorAll('img');
      images.forEach((img: any) => {
        img.style.filter = 'invert(1) hue-rotate(180deg)';
      });
      localStorage.setItem('darkMode', 'true');
    } else {
      document.body.style.filter = 'none';
      const images = document.querySelectorAll('img');
      images.forEach((img: any) => {
        img.style.filter = 'none';
      });
      localStorage.setItem('darkMode', 'false');
    }
  };

  return (
    <div className='leftbtn'>
      <div 
        className='playmode' 
        onClick={toggleDarkMode} 
        style={{ cursor: 'pointer' }}
      >
        <span>{isDarkMode ? '☀️ Light' : '🌙 Dark'}</span>
        <img 
          width="20px" 
          src={isDarkMode ? sun : moon} 
          alt="mode" 
        />
      </div>

      <audio ref={controle_music} loop >
        <source src='/sound/music_web.mp3' type="audio/mpeg"/>
      </audio>
      <div className='playmusic' onClick={play_music}>
        <span>Music</span>
        <img width="20px" src={music} alt="music" />
      </div>
    </div>
  );
}

export default LeftBtn;