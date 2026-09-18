export const CV_MAIN_EN = '/cv_michele_scarpa-2026-en.pdf';
export const CV_MAIN_IT = '/cv_michele_scarpa-2026-it.pdf';
/** Backwards-compatible default for callers that do not provide a language. */
export const CV_MAIN = CV_MAIN_EN;
export const CV_ATS  = '/cv_michele_scarpa_2026_ats.pdf';
export const CV_OTT = '/cv-en-ott-michele-scarpa.pdf';
export const CV_OTT_ATS = '/cv-en-ott-ats-michele-scarpa.pdf';

function triggerDownload(url: string, filename: string) {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

export function downloadCV(lang = 'en') {
    const isItalian = lang === 'it';
    const url = isItalian ? CV_MAIN_IT : CV_MAIN_EN;
    const filename = isItalian
        ? 'cv_michele_scarpa-2026-it.pdf'
        : 'cv_michele_scarpa-2026-en.pdf';

    triggerDownload(url, filename);
}

export function downloadCVAts() {
    triggerDownload(CV_ATS, 'Michele-Scarpa-CV-2026-ATS.pdf');
}

export function downloadCVAtsTV() {
    triggerDownload(CV_OTT_ATS, 'Michele-Scarpa-CV-OTT-ATS.pdf');
}

/** @deprecated use downloadCV() */
export function downloadResumeLang(lang: string, _mode: string) {
    downloadCV(lang);
}
