/** Ordered speech playback for streamed chat sentences. */
(function(window) {
    'use strict';

    const queue = [];
    let isSpeaking = false;

    function processNextStreamSentence() {
        if (isSpeaking || queue.length === 0) return;
        isSpeaking = true;
        const nextSentence = queue.shift();
        try {
            const utterance = new SpeechSynthesisUtterance(nextSentence);
            utterance.rate = 1.0;
            utterance.pitch = 1.0;
            utterance.onend = () => {
                isSpeaking = false;
                processNextStreamSentence();
            };
            utterance.onerror = () => {
                isSpeaking = false;
                processNextStreamSentence();
            };
            window.speechSynthesis.speak(utterance);
        } catch (error) {
            isSpeaking = false;
        }
    }

    function enqueueStreamSentence(sentence) {
        if (!sentence || !sentence.trim() || !('speechSynthesis' in window)) return;
        const clean = sentence.replace(/<[^>]*>?/gm, '').replace(/[*_#`]/g, '').trim();
        if (clean.length < 2) return;
        queue.push(clean);
        processNextStreamSentence();
    }

    window.HerbalistChatStreamSpeech = { enqueueStreamSentence, processNextStreamSentence };
})(window);
