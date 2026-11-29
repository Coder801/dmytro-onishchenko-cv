import { ENDPOINTS, PROTOCOL } from "@/config/api";
import { PDF_A4_LAYOUT_WIDTH, PDF_FILE_NAME } from "@/config/constants";

type DownloadPdfOptions = {
  showAllWorkHistory?: boolean;
  fileName?: string;
};

export const downloadPdf = async (
  completed = () => {},
  options: DownloadPdfOptions = {},
) => {
  const pdfEndpoint = `${PROTOCOL}${ENDPOINTS.PDF}`;
  let res;
  const currentLanguage = localStorage.getItem("i18nextLng") || "en";
  const pdfContent = document.getElementById("pdf-content");
  if (!pdfContent) {
    console.error("PDF content element not found");
    return;
  }

  const pageUrl = new URL(window.location.href);

  // Full CV: paginated A4 (the page turns on its @page margins via ?pdf=a4).
  // Short CV: one page as tall as the content.
  const format = options.showAllWorkHistory ? "a4" : "full";
  const contentWidth = (pdfContent?.scrollWidth || 0) + 32;

  if (options.showAllWorkHistory) {
    pageUrl.searchParams.set("showAllWorkHistory", "true");
    pageUrl.searchParams.set("pdf", "a4");
  }

  pageUrl.searchParams.set("lang", currentLanguage);

  try {
    res = await fetch(pdfEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        currentPage: pageUrl.toString(),
        currentLanguage,
        format,
        size: {
          // A4: fixed layout width, so the scale (and the text size) does not
          // depend on the window. One page: the real width, which the height
          // below was measured at.
          width: format === "a4" ? PDF_A4_LAYOUT_WIDTH : contentWidth,
          height: Math.max((pdfContent?.scrollHeight || 0) + 32),
        },
      }),
    });
    if (!res.ok) {
      throw new Error("Failed to generate PDF");
    }
  } catch (error) {
    console.error("Error generating PDF:", error);
    return;
  } finally {
    completed();
  }

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = options.fileName ?? PDF_FILE_NAME;
  a.click();
  URL.revokeObjectURL(url);
};
