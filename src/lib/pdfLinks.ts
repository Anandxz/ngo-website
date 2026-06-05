const GOOGLE_DRIVE_HOST = "drive.google.com";

function parseHttpsUrl(value: string): URL | undefined {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url : undefined;
  } catch {
    return undefined;
  }
}

function isGoogleDrivePdfLink(url: URL) {
  if (url.hostname !== GOOGLE_DRIVE_HOST) {
    return false;
  }

  if (url.pathname.startsWith("/file/d/")) {
    return url.pathname.split("/").filter(Boolean).length >= 3;
  }

  if (url.pathname === "/open" || url.pathname === "/uc") {
    return Boolean(url.searchParams.get("id"));
  }

  return false;
}

function isDirectHttpsPdfLink(url: URL) {
  return url.pathname.toLowerCase().endsWith(".pdf");
}

export function isValidPdfDocumentUrl(value: string) {
  const url = parseHttpsUrl(value);

  if (!url) {
    return false;
  }

  return isGoogleDrivePdfLink(url) || isDirectHttpsPdfLink(url);
}

export function normalizeOptionalPdfDocumentUrl(value: string | undefined, fieldLabel = "PDF URL") {
  const trimmed = value?.trim();

  if (!trimmed) {
    return undefined;
  }

  if (!isValidPdfDocumentUrl(trimmed)) {
    throw new Error(`${fieldLabel} must be a Google Drive share link or a direct HTTPS PDF link.`);
  }

  return trimmed;
}

export function normalizeRequiredPdfDocumentUrl(value: string | undefined, fieldLabel = "PDF URL") {
  const normalized = normalizeOptionalPdfDocumentUrl(value, fieldLabel);

  if (!normalized) {
    throw new Error(`${fieldLabel} is required.`);
  }

  return normalized;
}
