// Server component: no "use client". The whole section, the switched-off set included, is
// static HTML styled by rwc- rules in app/globals.css, so it adds nothing to the page's JS
// bundle or to first paint. page.tsx renders it and hands it to ClientLandingPage as a prop.
// The only client code is WeatherPower, which wires the buttons and creates the iframe on
// the power click: nothing is requested from YouTube before then.

import {WeatherPower} from "./WeatherPower";
import {WEATHER_CHANNEL_NUMBER, WEATHER_EMBED_URL, WEATHER_LIVE_URL, WEATHER_PAGE_PATH} from "./weatherStream";

const TV_ID = "weather-tv";
const EMBED_TITLE = "Weather Channel Winnipeg: live weather stream on YouTube";

/* Seven-segment digits, drawn in CSS (no font). Segments a-g clockwise from the top,
   g in the middle; unlit segments stay faintly visible, as on a real LED readout. */
const SEGMENTS = ["a", "b", "c", "d", "e", "f", "g"] as const;
const LIT: Record<string, string> = {
    "0": "abcdef", "1": "bc", "2": "abdeg", "3": "abcdg", "4": "bcfg",
    "5": "acdfg", "6": "acdefg", "7": "abc", "8": "abcdefg", "9": "abcdfg",
};

function SevenSegment({value}: { value: string }) {
    return (
        <>
            {value.split("").map((digit, i) => (
                <span className="rwc-digit" key={i}>
                    {SEGMENTS.map((s) => (
                        <i key={s} className={`rwc-seg rwc-seg-${s}${LIT[digit]?.includes(s) ? " rwc-lit" : ""}`}/>
                    ))}
                </span>
            ))}
        </>
    );
}

export function WeatherChannel() {
    const channel = String(WEATHER_CHANNEL_NUMBER).padStart(2, "0");
    return (
        <section id="weather" className="rwc-section" aria-labelledby="weather-heading">
            <div className="rwc-inner">
                <div className="rwc-copy">
                    {/* The YouTube channel's own name. */}
                    <h2 id="weather-heading" className="rwc-heading">Weather Channel<br/>Winnipeg</h2>
                    <p className="rwc-blurb">
                        Winnipeg weather around the clock, in the style of a 1990s cable
                        weather channel: forecast slides and a scrolling ticker, as a 24/7
                        YouTube livestream. Rendered and streamed by a machine in my own fleet.
                    </p>
                    <div className="rwc-links">
                        <a
                            className="rwc-button rwc-watch"
                            href={WEATHER_LIVE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            WATCH LIVE ↗
                        </a>
                        <a className="rwc-button rwc-page" href={WEATHER_PAGE_PATH}>
                            FULL-SCREEN PAGE →
                        </a>
                    </div>
                </div>

                <div className="rwc-set">
                    <div id={TV_ID} className="rwc-tv" data-on="false">
                        <div className="rwc-cabinet">
                            <div className="rwc-bezel">
                                {/* Fixed 4:3 box: the iframe fills it absolutely, so loading it cannot shift layout. */}
                                <div className="rwc-screen">
                                    <button
                                        type="button"
                                        className="rwc-poster"
                                        data-poster=""
                                        aria-label={`Turn on the TV: load the Weather Channel Winnipeg live stream from YouTube, channel ${WEATHER_CHANNEL_NUMBER}`}
                                    />
                                    {/* Empty until power-on; WeatherPower puts the iframe here. */}
                                    <div className="rwc-picture" data-picture="" hidden/>
                                    <div className="rwc-bloom" aria-hidden="true"/>
                                    <div className="rwc-static" aria-hidden="true"/>
                                    <div className="rwc-osd" aria-hidden="true">{channel}</div>
                                    <div className="rwc-powerLine" aria-hidden="true"/>
                                    <div className="rwc-afterglow" aria-hidden="true"/>
                                    <div className="rwc-scanlines" aria-hidden="true"/>
                                    <div className="rwc-band" aria-hidden="true"/>
                                    <div className="rwc-glass" aria-hidden="true"/>
                                </div>
                                <div className="rwc-badge">
                                    <span className="rwc-lamp" aria-hidden="true"/>
                                    CH {WEATHER_CHANNEL_NUMBER} · LIVE · WINNIPEG
                                </div>
                            </div>

                            <div className="rwc-panel">
                                <div className="rwc-grille" aria-hidden="true"/>
                                <div className="rwc-readout" aria-hidden="true">
                                    <SevenSegment value={channel}/>
                                </div>
                                <div className="rwc-knobs">
                                    <span className="rwc-knobWrap" aria-hidden="true">
                                        <span className="rwc-knob rwc-knobCh"/>
                                        <span className="rwc-knobLabel">CH</span>
                                    </span>
                                    <span className="rwc-knobWrap">
                                        <button
                                            type="button"
                                            className="rwc-knob rwc-knobVol"
                                            data-sound=""
                                            aria-pressed="false"
                                            aria-label="Sound"
                                            disabled
                                        />
                                        <span className="rwc-knobLabel" aria-hidden="true">VOL</span>
                                    </span>
                                </div>
                                <button type="button" className="rwc-power" data-power="" aria-pressed="false">
                                    <span className="rwc-powerLed" aria-hidden="true"/>
                                    POWER
                                </button>
                            </div>
                        </div>
                    </div>
                    <p className="rwc-note">Press power to tune in to channel {WEATHER_CHANNEL_NUMBER}.</p>
                </div>
            </div>
            <WeatherPower tvId={TV_ID} embedUrl={WEATHER_EMBED_URL} title={EMBED_TITLE}/>
        </section>
    );
}
