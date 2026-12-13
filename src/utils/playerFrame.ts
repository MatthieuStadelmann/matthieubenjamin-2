/**
 * Talking to an embedded player (the HÖR set's YouTube player, the dock's
 * SoundCloud player) through messages, without loading its own script.
 * Messages are only taken from the player's origin and that very frame, so
 * no other page or frame can pretend to be it.
 */
export const onPlayerMessage = <Message>(frame: HTMLIFrameElement, origin: string, handle: (message: Message) => void) => {
  window.addEventListener('message', (event) => {
    if (event.origin !== origin || event.source !== frame.contentWindow) return;
    let message: Message;
    try {
      message = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
    } catch {
      return;
    }
    handle(message);
  });
};

/** Sends a message to the player, only while the frame still shows `origin`'s page. */
export const tellPlayer = (frame: HTMLIFrameElement, origin: string, message: object) =>
  frame.contentWindow?.postMessage(JSON.stringify(message), origin);
