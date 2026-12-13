// A mailto: link does nothing on a computer with no mail app set up, which is
// most shoppers' computers: the click just seems dead. On a computer the link
// opens a Gmail compose window to the shop's address instead; on a phone or
// tablet it stays a plain mailto:, which the device hands to its mail app.
// The href is always the mailto: link, so copying it, long-pressing it and
// opening it in a new tab still work.

export function gmailComposeUrl(address) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}`;
}

function isTouchDevice() {
  try {
    return Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  } catch {
    return false;
  }
}

// onClick for an <a href="mailto:...">. Leaves the click alone for phones and
// for ctrl/cmd/shift/middle clicks, which the person chose on purpose.
export function openEmail(event, address) {
  if (!address || event.defaultPrevented) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (typeof event.button === 'number' && event.button !== 0) return;
  if (isTouchDevice()) return;
  const opened = window.open(gmailComposeUrl(address), '_blank', 'noopener,noreferrer');
  // Pop-up blocked: let the mailto: link run as before.
  if (opened !== null && opened !== undefined) event.preventDefault();
}
