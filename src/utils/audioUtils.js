let audioElement = null;

export const initAudio = (audioSrc) => {
  if (!audioElement) {
    audioElement = new Audio(audioSrc);
  }
};

export const playAudio = () => {
  if (audioElement) {
    audioElement.play().catch(() => {
      // console.error('Error playing audio:', error);
    });
  }
};
