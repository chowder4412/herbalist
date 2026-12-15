/**
 * HERBALIST AI — LAB UPLOAD MODAL CONTROLS
 * Opens and closes the existing Lab Upload interface without moving OCR logic.
 */

(function(window) {
    'use strict';

    function openLabUploadModal() {
        document.getElementById('lab-upload-modal')?.classList.add('active');
    }

    function closeLabUploadModal() {
        document.getElementById('lab-upload-modal')?.classList.remove('active');
    }

    function renderSelectedLabPreview(dataUrl, fileName) {
        document.getElementById('lab-preview-img').src = dataUrl;
        document.getElementById('lab-preview-container').style.display = 'block';
        document.getElementById('lab-file-name').innerText = fileName;
    }

    window.openLabUploadModal = openLabUploadModal;
    window.closeLabUploadModal = closeLabUploadModal;
    window.HerbalistLabPreviewUI = { renderSelectedLabPreview };
})(window);
