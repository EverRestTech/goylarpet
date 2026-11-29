const xProfile = null;

if (xProfile) {
  for (const link of document.querySelectorAll('[data-x]')) {
    link.href = xProfile;
    link.hidden = false;
  }
}
