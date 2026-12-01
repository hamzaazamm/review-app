import { ACTIVITY_LABELS, REQUEST_STATUS_FILTER_OPTIONS, TRIGGER_LABELS } from "@/utils/constants/emails";
import { formatDate, formatDateTime } from "@/utils/helpers/date";

const MS_PER_MINUTE = 60 * 1000;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;

export function getTimeUntilLabel(iso) {
    if (!iso) return null;
    const diff = new Date(iso).getTime() - Date.now();
    if (diff <= 0) return "due now";

    const minutes = Math.ceil(diff / MS_PER_MINUTE);
    if (minutes < MINUTES_PER_HOUR) return `in ${minutes} min`;

    const hours = Math.ceil(minutes / MINUTES_PER_HOUR);
    if (hours < HOURS_PER_DAY) return `in ${hours} hour${hours > 1 ? "s" : ""}`;

    const days = Math.ceil(hours / HOURS_PER_DAY);
    return `in ${days} day${days > 1 ? "s" : ""}`;
}

export function getDelayLabel(createdAt, scheduledAt) {
    if (!createdAt || !scheduledAt) return null;
    const diff = new Date(scheduledAt).getTime() - new Date(createdAt).getTime();
    if (diff <= 0) return "No delay";

    const days = Math.round(diff / MS_PER_DAY);
    if (days >= 1) return `Scheduled after ${days} day${days > 1 ? "s" : ""}`;

    const hours = Math.round(diff / MS_PER_HOUR);
    if (hours >= 1) return `Scheduled after ${hours} hour${hours > 1 ? "s" : ""}`;

    return "Less than 1 hour delay";
}

export function getAutoSendDetails(row) {
    const trigger = row.trigger || row.queueTrigger;
    const triggerLabel = trigger ? TRIGGER_LABELS[trigger] || trigger : null;

    if (row.sentAt || ["sent", "viewed", "clicked", "reviewed"].includes(row.status)) {
        return {
            title: row.sentAt ? `Sent ${formatDateTime(row.sentAt)}` : "Sent",
            detail: [
                triggerLabel ? `Trigger: ${triggerLabel}` : null,
                row.scheduledAt ? getDelayLabel(row.createdAt, row.scheduledAt) : null,
            ].filter(Boolean).join(" - ") || null,
            tone: "subdued",
        };
    }

    if (row.status === "pending") {
        return {
            title: row.scheduledAt ? `Sends ${formatDateTime(row.scheduledAt)}` : "Waiting for queue",
            detail: row.scheduledAt
                ? [
                    getTimeUntilLabel(row.scheduledAt),
                    triggerLabel ? `after ${triggerLabel.toLowerCase()}` : null,
                    getDelayLabel(row.createdAt, row.scheduledAt),
                ].filter(Boolean).join(" - ")
                : null,
            tone: "subdued",
        };
    }

    if (row.status === "failed") {
        return {
            title: "Send failed",
            detail: row.scheduledAt ? `Was scheduled ${formatDateTime(row.scheduledAt)}` : null,
            tone: "critical",
        };
    }

    if (row.status === "expired") {
        return {
            title: "Expired",
            detail: row.expiresAt ? `Expired ${formatDateTime(row.expiresAt)}` : null,
            tone: "subdued",
        };
    }

    if (row.status === "skipped") {
        return {
            title: "Skipped",
            detail: row.failureReason || null,
            tone: "subdued",
        };
    }

    return {
        title: row.scheduledAt ? formatDateTime(row.scheduledAt) : "-",
        detail: row.queueStatus ? `Queue: ${row.queueStatus}` : null,
        tone: "subdued",
    };
}

export function canShowResend(row) {
    if (row.status === "reviewed") return false;
    if (row.viewedAt) return false;
    return ["sent", "clicked", "failed", "expired"].includes(row.status);
}

export function truncateEmail(email = "") {
    if (email.length <= 8) return email;
    return `${email.slice(0, 5)}...`;
}

export function getLastActivity(row) {
    if (row.status === "reviewed" && row.reviewedAt)
        return `${ACTIVITY_LABELS.reviewed} ${formatDate(row.reviewedAt)}`;
    if (row.status === "clicked" && row.clickedAt)
        return `${ACTIVITY_LABELS.clicked} ${formatDate(row.clickedAt)}`;
    if (row.status === "viewed" && row.viewedAt)
        return `${ACTIVITY_LABELS.viewed} ${formatDate(row.viewedAt)}`;
    return null;
}

export function getSelectedStatusTab(statusFilter) {
    const selected = REQUEST_STATUS_FILTER_OPTIONS.findIndex((option) => option.value === statusFilter);
    return selected >= 0 ? selected : 0;
}
