/**
 * HERBALIST AI — ADHERENCE DASHBOARD & WEEKLY CALENDAR UI
 * Presentation-only rendering for navbar streak badge, pin toggles,
 * dose status cards, push status, and 7-day compliance grid.
 * State persistence (`herbalist_adherence`) and notification logic remain inline.
 */

(function(window) {
    'use strict';

    function renderDashboard(adherenceState) {
        if (!adherenceState) return;

        // Main screen navbar container visibility
        const navContainer = document.getElementById('adherence-nav-container');
        const navStreakText = document.getElementById('nav-streak-text');
        if (navContainer) {
            navContainer.style.display = adherenceState.activated ? 'flex' : 'none';
        }
        if (navStreakText) {
            navStreakText.innerText = `${adherenceState.streak}-Day Streak`;
        }

        // Sync pin toggle buttons in Modal and in Health Vault
        const btnModalPin = document.getElementById('btn-toggle-main-pin');
        const btnVaultPin = document.getElementById('btn-vault-toggle-pin');
        [btnModalPin, btnVaultPin].forEach(btn => {
            if (!btn) return;
            if (adherenceState.activated) {
                btn.innerHTML = '<span style="font-size:13px;">🟢</span><span>Active on Top Bar (Click to Hide)</span>';
                btn.style.background = 'linear-gradient(135deg, rgba(46,204,113,0.25), rgba(39,174,96,0.15))';
                btn.style.borderColor = 'var(--accent-green)';
                btn.style.color = 'var(--accent-green)';
                btn.style.boxShadow = '0 0 14px rgba(46,204,113,0.25)';
            } else {
                btn.innerHTML = '<span style="font-size:13px;">📌</span><span>Pin to Main Screen</span>';
                btn.style.background = 'linear-gradient(135deg, rgba(243,156,18,0.25), rgba(230,126,34,0.15))';
                btn.style.borderColor = 'var(--accent-gold)';
                btn.style.color = '#fff';
                btn.style.boxShadow = '0 0 12px rgba(243,156,18,0.2)';
            }
        });

        // Sync Streak & Compliance in Modal
        const streakDaysEl = document.getElementById('adherence-streak-days');
        const todayStatusEl = document.getElementById('adherence-today-status');
        const compliancePctEl = document.getElementById('adherence-compliance-pct');

        if (streakDaysEl) streakDaysEl.innerText = adherenceState.streak;
        const takenCount = (adherenceState.todayMorning ? 1 : 0) + (adherenceState.todayEvening ? 1 : 0);
        if (todayStatusEl) todayStatusEl.innerText = `${takenCount} / 2 Taken`;

        const compliancePct = adherenceState.streak === 0
            ? (takenCount > 0 ? (takenCount === 2 ? 100 : 50) : 0)
            : Math.min(100, Math.round((adherenceState.streak / (adherenceState.streak + 0.3)) * 100));
        if (compliancePctEl) compliancePctEl.innerText = `${compliancePct}%`;

        // Sync Vault Metrics
        const vaultStreakStat = document.getElementById('recovery-velocity-stat');
        const vaultTodayStat = document.getElementById('vault-today-doses-stat');
        if (vaultStreakStat) vaultStreakStat.innerText = `${adherenceState.streak} Days`;
        if (vaultTodayStat) vaultTodayStat.innerText = `${takenCount} / 2 Taken`;

        // Update Morning Buttons (in Modal & in Vault)
        [
            {
                btn: document.getElementById('btn-log-morning'),
                card: document.getElementById('dose-card-morning'),
                activeLabel: '✅ Taken',
                inactiveLabel: '✓ Log Dose Taken',
            },
            {
                btn: document.getElementById('vault-btn-morning'),
                card: document.getElementById('vault-dose-card-morning'),
                activeLabel: '✅ Taken',
                inactiveLabel: '✓ Log',
            },
        ].forEach(pair => {
            if (!pair.btn) return;
            if (adherenceState.todayMorning) {
                pair.btn.innerText = pair.activeLabel;
                pair.btn.style.background = 'rgba(46,204,113,0.3)';
                pair.btn.style.color = '#fff';
                if (pair.card) pair.card.style.borderColor = 'rgba(46,204,113,0.5)';
            } else {
                pair.btn.innerText = pair.inactiveLabel;
                pair.btn.style.background = 'rgba(46,204,113,0.15)';
                pair.btn.style.color = 'var(--accent-green)';
                if (pair.card) pair.card.style.borderColor = 'var(--pill-border)';
            }
        });

        // Update Evening Buttons (in Modal & in Vault)
        [
            {
                btn: document.getElementById('btn-log-evening'),
                card: document.getElementById('dose-card-evening'),
                activeLabel: '✅ Taken',
                inactiveLabel: '✓ Log Dose Taken',
            },
            {
                btn: document.getElementById('vault-btn-evening'),
                card: document.getElementById('vault-dose-card-evening'),
                activeLabel: '✅ Taken',
                inactiveLabel: '✓ Log',
            },
        ].forEach(pair => {
            if (!pair.btn) return;
            if (adherenceState.todayEvening) {
                pair.btn.innerText = pair.activeLabel;
                pair.btn.style.background = 'rgba(46,204,113,0.3)';
                pair.btn.style.color = '#fff';
                if (pair.card) pair.card.style.borderColor = 'rgba(46,204,113,0.5)';
            } else {
                pair.btn.innerText = pair.inactiveLabel;
                pair.btn.style.background = 'rgba(46,204,113,0.15)';
                pair.btn.style.color = 'var(--accent-green)';
                if (pair.card) pair.card.style.borderColor = 'var(--pill-border)';
            }
        });

        // Update Push Button
        const btnPush = document.getElementById('btn-enable-push');
        if (btnPush) {
            const permission = typeof window.Notification !== 'undefined' ? window.Notification.permission : 'default';
            if (adherenceState.pushEnabled && permission === 'granted') {
                btnPush.innerText = '🔔 Push Active';
                btnPush.style.background = 'rgba(46,204,113,0.2)';
                btnPush.style.color = 'var(--accent-green)';
                btnPush.style.borderColor = 'var(--accent-green)';
            } else {
                btnPush.innerText = 'Enable Push Notifications';
            }
        }
    }

    function renderCalendar(adherenceState) {
        const container = document.getElementById('adherence-week-calendar');
        if (!container || !adherenceState) return;

        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0, Sun=6

        if (!adherenceState.history) adherenceState.history = {};
        if (adherenceState.todayMorning || adherenceState.todayEvening) {
            adherenceState.history[days[todayIdx]] = true;
        }

        container.innerHTML = days.map((day, idx) => {
            const isCompleted = adherenceState.history && adherenceState.history[day] === true;
            const isToday = idx === todayIdx;

            return `
                <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 4px; border-radius: 12px; background: ${isToday ? 'rgba(46,204,113,0.15)' : 'rgba(255,255,255,0.03)'}; border: 1px solid ${isToday ? 'var(--accent-green)' : 'rgba(255,255,255,0.06)'};">
                    <span style="font-size: 10px; color: ${isToday ? 'var(--accent-green)' : 'var(--text-muted)'}; font-weight: 700;">${day}</span>
                    <div style="width: 26px; height: 26px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; background: ${isCompleted ? 'rgba(46,204,113,0.2)' : 'rgba(255,255,255,0.05)'}; color: ${isCompleted ? '#2ecc71' : 'var(--text-muted)'}; border: 1px solid ${isCompleted ? '#2ecc71' : 'transparent'};">
                        ${isCompleted ? '✓' : '•'}
                    </div>
                </div>
            `;
        }).join('');
    }

    window.HerbalistAdherenceUI = { renderDashboard, renderCalendar };
})(window);
