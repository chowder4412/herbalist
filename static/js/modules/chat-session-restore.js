/**
 * HERBALIST AI — CHAT SESSION RESTORE
 * Pure cleanup of persisted chat messages before the inline runtime replays them.
 */

(function(window) {
    'use strict';

    function sanitizeRestoredMessages(messages) {
        return (messages || []).filter((message) => {
            if (!message || !message.html) return false;
            const html = String(message.html);
            return !html.includes('typing-dots')
                && !html.includes('analyzing specimen & medical data')
                && !html.includes('id="typing-');
        }).map((message) => {
            if (message.role !== 'doctor' || !message.html) return message;
            const html = String(message.html)
                .replace(/<span id="streaming-badge-[^>]*>[\s\S]*?<\/span>/gi, '')
                .replace(/<span class="pulse-anim"[\s\S]*?<\/span>\s*LIVE STREAM/gi, '')
                .replace(/LIVE STREAM/gi, '');
            return { ...message, html };
        });
    }

    function replayMessages(messages, appendBubble) {
        messages.forEach((message) => appendBubble(message.role, message.html, true));
    }

    function restoreOnBoot(deps) {
        const savedSessionId = localStorage.getItem('herbalist_active_session_id');
        if (!savedSessionId) return false;
        const sessions = deps.getSessions();
        const session = sessions[savedSessionId];
        if (!session || !session.messages || session.messages.length === 0) return false;
        const cleanMessages = sanitizeRestoredMessages(session.messages);
        session.messages = cleanMessages;
        deps.saveSessions(sessions);
        if (cleanMessages.length === 0) return false;
        deps.applyState(savedSessionId, cleanMessages, session.prescription || null);
        deps.prepareView();
        replayMessages(cleanMessages, deps.appendBubble);
        deps.renderRecents();
        setTimeout(deps.scrollToBottom, 60);
        return true;
    }

    function restoreLocalSession(session, deps) {
        if (!session || !session.messages || session.messages.length === 0) return false;
        deps.applyState(session.messages, session.prescription || null);
        replayMessages(session.messages, deps.appendBubble);
        return true;
    }

    function renderBackendCase(targetCase, appendBubble) {
        appendBubble('patient', `<p style="font-weight:500;font-size:15px;">${targetCase.symptoms}</p>`);
        appendBubble('doctor', `
                                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
                                    <div style="display:flex;align-items:center;gap:10px;">
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2ecc71" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.4 19 2c1 2 2 4.1 2 9 0 4.9-4 9-9 9z"></path></svg>
                                        <h3 style="font-family:'Outfit',sans-serif;font-size:18px;">Herbalist Consultation — ${targetCase.diagnosis}</h3>
                                    </div>
                                    <span style="background:rgba(46,204,113,0.15);border:1px solid var(--accent-green);color:var(--accent-green);padding:4px 12px;border-radius:12px;font-weight:700;font-size:13px;">${targetCase.match_score || 95}% Match</span>
                                </div>
                                <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(46,204,113,0.2);border-radius:14px;padding:16px;margin-bottom:14px;font-size:13px;line-height:1.6;">
                                    <strong style="color:var(--accent-green);">Prescribed Botanical Formulation:</strong> ${targetCase.formulation}<br>
                                    <strong style="color:var(--accent-gold);">Chief Complaint:</strong> ${targetCase.symptoms}<br>
                                    <span style="font-size:11px;color:var(--text-muted);">Recorded on: ${targetCase.timestamp}</span>
                                </div>
                                <div style="font-size:12px;color:var(--accent-green);background:rgba(46,204,113,0.1);border:1px solid rgba(46,204,113,0.25);padding:10px 14px;border-radius:10px;margin-top:10px;display:flex;align-items:center;gap:8px;">
                                    <span>💬</span>
                                    <span><strong>Consultation Restored:</strong> You can ask follow-up questions or describe new symptoms below to continue your consultation with Dr. Herbalist.</span>
                                </div>
                            `);
    }

    async function loadRecentSession(sessionId, deps) {
        deps.closeModals();
        deps.selectSession(sessionId);
        localStorage.setItem('herbalist_active_session_id', sessionId);
        deps.prepareView();
        const session = deps.getSessions()[sessionId];
        if (!restoreLocalSession(session, { applyState: deps.applyState, appendBubble: deps.appendBubble })) {
            deps.clearMessages();
            try {
                const targetCase = await deps.findRecentCase(sessionId);
                if (targetCase) renderBackendCase(targetCase, deps.appendBubble);
            } catch (error) {
                console.error('Could not load recent consultation', error);
            }
        }
        deps.renderRecents();
        setTimeout(deps.scrollToBottom, 60);
        deps.closeSidebar();
    }

    window.HerbalistChatSessionRestore = { sanitizeRestoredMessages, replayMessages, restoreOnBoot, restoreLocalSession, renderBackendCase, loadRecentSession };
})(window);
