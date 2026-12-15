/* The Retro Weather Channel's YouTube channel. Link and embed by CHANNEL, never by a
   video id: the stream gets a new id every time it restarts, and a hard-coded id goes
   stale (the 2026-12-15 refresh bug on /weather-channel/ came from exactly that).
   Same channel id as the one /weather-channel/ embeds. */
export const WEATHER_CHANNEL_ID = "UC5JVTIkW_Gm63zsA_Ejmwzg";

/** YouTube resolves this to whatever the channel is broadcasting right now. */
export const WEATHER_LIVE_URL = `https://www.youtube.com/channel/${WEATHER_CHANNEL_ID}/live`;

/** Privacy-enhanced embed, muted so autoplay is allowed after the power click. */
export const WEATHER_EMBED_URL =
    `https://www.youtube-nocookie.com/embed/live_stream?channel=${WEATHER_CHANNEL_ID}` +
    "&autoplay=1&mute=1&playsinline=1&rel=0";

/** The full-screen always-on page on this site. */
export const WEATHER_PAGE_PATH = "/weather-channel/";
