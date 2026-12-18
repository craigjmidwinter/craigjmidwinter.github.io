/* The YouTube channel, Weather Channel Winnipeg. Link and embed by CHANNEL, never by a
   video id: the stream gets a new id every time it restarts, and a hard-coded id goes
   stale (the 2026-12-15 refresh bug on /weather-channel/ came from exactly that).
   Same channel id as the one /weather-channel/ embeds. */
export const WEATHER_CHANNEL_ID = "UC5JVTIkW_Gm63zsA_Ejmwzg";

/** YouTube resolves this to whatever the channel is broadcasting right now. */
export const WEATHER_LIVE_URL = `https://www.youtube.com/channel/${WEATHER_CHANNEL_ID}/live`;

/** Origin of the embed, also the target origin for the player commands WeatherPower posts. */
export const WEATHER_EMBED_ORIGIN = "https://www.youtube-nocookie.com";

/** Privacy-enhanced embed, muted so autoplay is allowed after the power click.
 *  The TV crops the frame to its centre 4:3, which would cut YouTube's control bar off at
 *  both ends, so controls=0 hides it and the TV's VOL knob posts mute/unMute to the
 *  player instead (enablejsapi=1). iv_load_policy=3 keeps annotations off the picture. */
export const WEATHER_EMBED_URL =
    `${WEATHER_EMBED_ORIGIN}/embed/live_stream?channel=${WEATHER_CHANNEL_ID}` +
    "&autoplay=1&mute=1&playsinline=1&rel=0&controls=0&iv_load_policy=3&enablejsapi=1";

/** The set is tuned to channel 9: the readout, the on-screen display and the labels. */
export const WEATHER_CHANNEL_NUMBER = 9;

/** The full-screen always-on page on this site. */
export const WEATHER_PAGE_PATH = "/weather-channel/";
