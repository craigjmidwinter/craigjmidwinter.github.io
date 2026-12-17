"use client";

import {useEffect} from "react";
import {WEATHER_EMBED_ORIGIN} from "./weatherStream";

/* The weather TV's only JavaScript. The markup is server-rendered by WeatherChannel;
   this renders nothing and just wires its buttons. State lives on the TV's data-on
   attribute, which the rwc- rules in globals.css key off (readout, lamp, power LED,
   the power-on line and static burst). data-off-at marks a set that has been switched
   off, so only then does the screen collapse to an afterglow dot.
   The iframe is created here, on click, so no YouTube request happens before it. */
export function WeatherPower({tvId, embedUrl, title}: { tvId: string; embedUrl: string; title: string }) {
    useEffect(() => {
        const tv = document.getElementById(tvId);
        const poster = tv?.querySelector<HTMLButtonElement>("[data-poster]");
        const picture = tv?.querySelector<HTMLElement>("[data-picture]");
        const power = tv?.querySelector<HTMLButtonElement>("[data-power]");
        const sound = tv?.querySelector<HTMLButtonElement>("[data-sound]");
        if (!tv || !poster || !picture || !power || !sound) return;

        const setSound = (on: boolean) => {
            sound.setAttribute("aria-pressed", String(on));
            const frame = picture.querySelector("iframe");
            // The player's postMessage command API (enablejsapi=1 in the embed URL).
            frame?.contentWindow?.postMessage(
                JSON.stringify({event: "command", func: on ? "unMute" : "mute", args: []}),
                WEATHER_EMBED_ORIGIN,
            );
        };

        const set = (on: boolean) => {
            tv.dataset.on = String(on);
            power.setAttribute("aria-pressed", String(on));
            poster.hidden = on;
            picture.hidden = !on;
            sound.disabled = !on;
            sound.setAttribute("aria-pressed", "false");
            if (on) {
                delete tv.dataset.offAt;
                const frame = document.createElement("iframe");
                frame.src = embedUrl;
                frame.title = title;
                frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
                frame.allowFullscreen = true;
                frame.referrerPolicy = "strict-origin-when-cross-origin";
                picture.replaceChildren(frame);
            } else {
                tv.dataset.offAt = String(Date.now());
                picture.replaceChildren();
            }
        };

        // The poster button disappears when the set comes on; hand focus to the
        // power switch so a keyboard user is not dropped at the top of the page.
        const onPoster = () => {
            set(true);
            power.focus();
        };
        const onPower = () => set(tv.dataset.on !== "true");
        const onSound = () => setSound(sound.getAttribute("aria-pressed") !== "true");

        poster.addEventListener("click", onPoster);
        power.addEventListener("click", onPower);
        sound.addEventListener("click", onSound);
        return () => {
            poster.removeEventListener("click", onPoster);
            power.removeEventListener("click", onPower);
            sound.removeEventListener("click", onSound);
        };
    }, [tvId, embedUrl, title]);

    return null;
}
