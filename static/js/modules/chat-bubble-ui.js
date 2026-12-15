/** Chat bubble presentation; message storage and speech remain with the caller. */
(function(window) {
    'use strict';

    function appendBubbleView(role, html, skipPersist, langProf) {
        const feed = document.getElementById('chat-feed');
        if (!feed) return false;
        const scrollArea = feed.closest('.view-scroll-area') || feed.parentElement;
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble';
        bubble.style.cssText = role === 'patient'
            ? 'background: rgba(255,255,255,0.06); padding: 14px 20px; border-radius: 18px 18px 4px 18px; align-self: flex-end; max-width: 78%; animation: fadeSlideIn 0.35s ease;'
            : 'background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 4px 20px 20px 20px; padding: 20px 24px; max-width: 85%; align-self: flex-start; animation: fadeSlideIn 0.4s ease;';
        let contentHtml = html;
        if (role !== 'patient' && !skipPersist) {
            contentHtml += `
                    <div style="display: flex; gap: 8px; align-items: center; margin-top: 10px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 8px;">
                        <button class="bubble-audio-btn" onclick="speakDoctorMessageInSelectedLanguage(this.closest('.chat-bubble').innerText)" title="Listen to doctor's response out loud in ${langProf.name}">
                            <span>🔊</span><span>Listen (${langProf.flag} ${langProf.name})</span>
                        </button>
                    </div>
                `;
        }
        bubble.innerHTML = contentHtml;
        feed.appendChild(bubble);
        if (scrollArea) scrollArea.scrollTop = scrollArea.scrollHeight;
        return true;
    }

    function removeTypingIndicator(typingId) {
        const typingEl = document.getElementById(typingId);
        if (typingEl) {
            const bubble = typingEl.closest('.chat-bubble') || typingEl.parentElement;
            if (bubble) bubble.remove();
        }
    }

    window.HerbalistChatBubbleUI = { appendBubbleView, removeTypingIndicator };
})(window);
