export const PDF_FILE_NAME = "dmytro-onishchenko-senior-se.pdf";

// Layout width (px) for the paginated A4 PDF. The PDF service lays the page out
// at this width and scales it to the A4 sheet (794px), so a fixed width keeps
// the text at ~10-11pt whatever the window it was downloaded from; the window
// width made it ~8pt on a wide screen. The denser print styles are tuned to it.
export const PDF_A4_LAYOUT_WIDTH = 924;
