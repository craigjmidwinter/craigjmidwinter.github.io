"use client";

import {useEffect} from "react";

/* The weather TV's only JavaScript. The markup is server-rendered by WeatherChannel;
   this renders nothing and just wires its two buttons. State lives on the TV's
   data-on attribute, which the section's inline styles key off (lamp, power switch, power-on line).
   The iframe is created here, on click, so no YouTube request happens before it. */
export function WeatherPower({tvId, embedUrl, title}: { tvId: string; embedUrl: string; title: string }) {
    useEffect(() => {
        const tv = document.getElementById(tvId);
        const poster = tv?.querySelector<HTMLButtonElement>("[data-poster]");
        const picture = tv?.querySelector<HTMLElement>("[data-picture]");
        const power = tv?.querySelector<HTMLButtonElement>("[data-power]");
        if (!tv || !poster || !picture || !power) return;

        const set = (on: boolean) => {
            tv.dataset.on = String(on);
            power.setAttribute("aria-pressed", String(on));
            poster.hidden = on;
            picture.hidden = !on;
            if (on) {
                const frame = document.createElement("iframe");
                frame.src = embedUrl;
                frame.title = title;
                frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
                frame.allowFullscreen = true;
                frame.referrerPolicy = "strict-origin-when-cross-origin";
                picture.replaceChildren(frame);
            } else {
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

        poster.addEventListener("click", onPoster);
        power.addEventListener("click", onPower);
        return () => {
            poster.removeEventListener("click", onPoster);
            power.removeEventListener("click", onPower);
        };
    }, [tvId, embedUrl, title]);

    return null;
}
