// src/utils/logoUtils.js
// Automatic company logo handling (NO Clearbit, NO manual work)

export const getCompanyLogo = (companyName) => {
  const domain = guessDomain(companyName);

  // Google favicon service (stable & global)
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
};

export const getFallbackLogo = (companyName) => {
  // Guaranteed fallback (always works)
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    companyName
  )}&background=0ea5e9&color=fff&size=128&bold=true`;
};

export const handleLogoError = (e, companyName) => {
  // Prevent infinite loop
  if (e.target.dataset.fallbackApplied === "true") return;

  e.target.dataset.fallbackApplied = "true";
  e.target.src = getFallbackLogo(companyName);
};

// Best-effort automatic domain guess
const guessDomain = (companyName) => {
  return companyName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .concat(".com");
};
