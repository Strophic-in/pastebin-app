import posthog from "posthog-js";

const KEY = "phc_zKeVKiZxcVY7EqdFSRWzEk87iLLyN3YdoKDqVWz6iM8N";
const local = ["localhost", "127.0.0.1"].includes(location.hostname);

if (!local) {
  posthog.init(KEY, {
    api_host: "https://us.i.posthog.com",
    person_profiles: "identified_only",
    capture_pageview: "history_change", // also tracks SPA route changes
    capture_pageleave: true,
    respect_dnt: true,
  });
  posthog.register({ product: "pastebin" });
}
