// Server component: no "use client". The whole section, poster included, is static
// HTML styled by rwc- rules in app/globals.css, so it adds nothing to the page's JS bundle
// or to first paint. page.tsx renders it and hands it to ClientLandingPage as a prop.
// The only client code is WeatherPower, which wires the two buttons and creates the
// iframe on the power click: nothing is requested from YouTube before then.

import {WeatherPower} from "./WeatherPower";
import {WEATHER_EMBED_URL, WEATHER_LIVE_URL, WEATHER_PAGE_PATH} from "./weatherStream";

const TV_ID = "weather-tv";
const EMBED_TITLE = "Retro Weather Channel: live Winnipeg weather stream on YouTube";

export function WeatherChannel() {
    return (
        <section id="weather" className="rwc-section" aria-labelledby="weather-heading">
            <div className="rwc-blob" aria-hidden="true"/>
            <div className="rwc-inner">
                <div>
                    <div className="rwc-eyebrow">SIDE PROJECT, QUIETEST ONE</div>
                    <h2 id="weather-heading" className="rwc-heading">Retro Weather<br/>Channel</h2>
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

                <div>
                    <div id={TV_ID} className="rwc-tv" data-on="false">
                        <div className="rwc-screen">
                            <button
                                type="button"
                                className="rwc-poster"
                                data-poster=""
                                aria-label="Turn on: load the Retro Weather Channel live stream from YouTube"
                            >
                                <span className="rwc-motifs" aria-hidden="true">
                                    <span className="rwc-motif rwc-circle"/>
                                    <span className="rwc-motif rwc-triangle"/>
                                    <span className="rwc-motif rwc-square"/>
                                </span>
                                <span className="rwc-identName">Retro Weather<br/>Channel</span>
                                <span className="rwc-turnOn"><span aria-hidden="true">▶</span> TURN ON</span>
                                <span className="rwc-ticker" aria-hidden="true">
                                    <span className="rwc-tickerTag">CH 24</span>
                                    WINNIPEG · FORECAST AROUND THE CLOCK
                                </span>
                            </button>
                            {/* Empty until power-on; WeatherPower puts the iframe here. */}
                            <div className="rwc-picture" data-picture="" hidden/>
                            <div className="rwc-powerLine" aria-hidden="true"/>
                            <div className="rwc-scanlines" aria-hidden="true"/>
                            <div className="rwc-band" aria-hidden="true"/>
                            <div className="rwc-glass" aria-hidden="true"/>
                        </div>

                        <div className="rwc-strip">
                            <span className="rwc-channel" aria-hidden="true">CH 24</span>
                            <span className="rwc-live">
                                <span className="rwc-lamp" aria-hidden="true"/>
                                LIVE · WINNIPEG · 24/7
                            </span>
                            <button type="button" className="rwc-power" data-power="" aria-pressed="false">
                                <span className="rwc-powerGlyph" aria-hidden="true"/>
                                POWER
                            </button>
                        </div>
                    </div>
                    <p className="rwc-note">Press power to tune in.</p>
                    <WeatherPower tvId={TV_ID} embedUrl={WEATHER_EMBED_URL} title={EMBED_TITLE}/>
                </div>
            </div>
        </section>
    );
}
