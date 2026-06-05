import { isValidPdfDocumentUrl, normalizeOptionalPdfDocumentUrl, normalizeRequiredPdfDocumentUrl } from "@/lib/pdfLinks";

function assertEqual(actual: unknown, expected: unknown, message: string) {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${String(expected)}, got ${String(actual)}`);
  }
}

function assertThrows(fn: () => unknown, message: string) {
  try {
    fn();
  } catch {
    return;
  }

  throw new Error(message);
}

const validUrls = [
  "https://drive.google.com/file/d/abc123/view?usp=sharing",
  "https://drive.google.com/open?id=abc123",
  "https://drive.google.com/uc?id=abc123&export=download",
  "https://example.org/reports/annual-report.pdf",
  "  https://example.org/reports/annual-report.pdf?download=1  "
];

for (const url of validUrls) {
  assertEqual(isValidPdfDocumentUrl(url), true, `${url} should be accepted`);
}

const invalidUrls = [
  "",
  "http://example.org/report.pdf",
  "https://example.org/report.docx",
  "https://drive.google.com/file/d/",
  "https://drive.google.com/open",
  "https://docs.google.com/document/d/abc123/edit"
];

for (const url of invalidUrls) {
  assertEqual(isValidPdfDocumentUrl(url), false, `${url || "empty URL"} should be rejected`);
}

assertEqual(normalizeOptionalPdfDocumentUrl("  "), undefined, "empty optional URL should normalize to undefined");
assertEqual(
  normalizeRequiredPdfDocumentUrl(" https://drive.google.com/open?id=abc123 ", "PDF URL"),
  "https://drive.google.com/open?id=abc123",
  "required URL should trim valid values"
);
assertThrows(
  () => normalizeRequiredPdfDocumentUrl("https://example.org/report.docx", "PDF URL"),
  "invalid required URL should throw"
);
