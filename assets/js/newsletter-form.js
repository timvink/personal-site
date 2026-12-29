// Wake the signup function (https://subscribe.timvink.nl) when a visitor first
// clicks into the newsletter form, so it is running by the time they submit.
// Scaleway stops an idle instance after 15 minutes and a new one takes ~8 s to
// start. The homelab repo keeps it warm with a CRON trigger; this covers the
// cold starts that remain (after a deploy, or when Scaleway moves it).
// Only visitors who click into the form send this request.
let woken = false;
document.addEventListener("focusin", (event) => {
  if (woken || !event.target.closest?.(".subscribe-box form")) return;
  woken = true;
  fetch("https://subscribe.timvink.nl/healthz", { mode: "no-cors", cache: "no-store" }).catch(() => {});
});
