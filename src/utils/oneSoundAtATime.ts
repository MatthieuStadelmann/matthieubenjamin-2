/**
 * One sound at a time on the page: the HÖR video (FeaturedSet) and the mixes
 * in the dock (PlayerDock) each say when they start playing, and each pauses
 * when the other one does. The last play wins; nothing closes or reloads.
 */
type Sound = 'video' | 'mix';

const soundStarted = 'sound-started';

export const announceSoundStarted = (sound: Sound) => {
  document.dispatchEvent(new CustomEvent<Sound>(soundStarted, { detail: sound }));
};

export const onOtherSoundStarted = (sound: Sound, pause: () => void) => {
  document.addEventListener(soundStarted, (event) => {
    if ((event as CustomEvent<Sound>).detail !== sound) pause();
  });
};
