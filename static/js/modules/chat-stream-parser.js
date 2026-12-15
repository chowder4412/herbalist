/** Buffer decoded SSE chunks and parse complete event blocks. */
(function(window) {
    'use strict';

    function parseEventBlock(block) {
        if (!block.trim()) return null;
        const eventMatch = block.match(/^event:\s*(.+)$/m);
        const dataMatch = block.match(/^data:\s*(.+)$/m);
        const eventType = eventMatch ? eventMatch[1].trim() : 'message';
        let data = {};
        if (dataMatch) {
            try { data = JSON.parse(dataMatch[1].trim()); } catch (error) {}
        }
        return { eventType, data };
    }

    function createBlockBuffer() {
        let pending = '';
        return {
            push(chunk) {
                pending += chunk;
                const blocks = pending.split('\n\n');
                pending = blocks.pop();
                return blocks;
            }
        };
    }

    function takeFirstSentence(buffer) {
        if (!buffer.includes('.') && !buffer.includes('!') && !buffer.includes('?')) {
            return { sentence: null, remaining: buffer };
        }
        const parts = buffer.split(/([.!?])/);
        if (parts.length < 3) return { sentence: null, remaining: buffer };
        return { sentence: parts[0] + parts[1], remaining: parts.slice(2).join('') };
    }

    function isEventStreamResponse(response) {
        return Boolean(response.ok && response.body && response.headers.get('content-type')?.includes('text/event-stream'));
    }

    window.HerbalistChatStreamParser = { parseEventBlock, createBlockBuffer, takeFirstSentence, isEventStreamResponse };
})(window);
