import { emailService } from "@/services/email.service";

const DEFAULT_INTERVAL_MS = 60 * 1000;

let scheduler = null;
let processing = false;

async function processDueRows() {
    if (processing) return;
    processing = true;
    try {
        await emailService.processDueEmailsForDueShops();
    } catch (err) {
        console.error("[emailQueueScheduler] processDueRows failed:", err.message);
    } finally {
        processing = false;
    }
}

export function startEmailQueueScheduler(intervalMs = DEFAULT_INTERVAL_MS) {
    if (scheduler) return;

    processDueRows();
    scheduler = setInterval(processDueRows, intervalMs);
    scheduler.unref?.();
}
