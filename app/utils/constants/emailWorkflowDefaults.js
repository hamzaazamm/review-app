export const EMAIL_WORKFLOW_DEFAULTS = {
    schedulingEnabled: true,
    trigger: "fulfilled",
    delayDays: 1,
    delayUnit: "days",
    reminderEnabled: true,
    reminderDays: 7,
    reminderUnit: "days",
    reminder2Enabled: false,
    reminder2Days: 14,
    reminder2Unit: "days",
    reminder3Enabled: false,
    reminder3Days: 21,
    reminder3Unit: "days",
    requestScope: "order",
    maxProductsPerOrder: 5,
    skipReviewedProducts: true,
    logoUrl: "",
    primaryColor: "#000000",
    ctaText: "Write a Review",
};

export function getEmailWorkflowDefaultsForShop(shop) {
    return {
        emailSchedulingEnabled: shop?.emailSchedulingEnabled ?? EMAIL_WORKFLOW_DEFAULTS.schedulingEnabled,
        emailTrigger: shop?.emailTrigger || EMAIL_WORKFLOW_DEFAULTS.trigger,
        emailDelayDays: shop?.emailDelayDays ?? EMAIL_WORKFLOW_DEFAULTS.delayDays,
        emailDelayUnit: shop?.emailDelayUnit || EMAIL_WORKFLOW_DEFAULTS.delayUnit,
        emailReminderEnabled: shop?.emailReminderEnabled ?? EMAIL_WORKFLOW_DEFAULTS.reminderEnabled,
        emailReminderDays: shop?.emailReminderDays ?? EMAIL_WORKFLOW_DEFAULTS.reminderDays,
        emailReminderUnit: shop?.emailReminderUnit || EMAIL_WORKFLOW_DEFAULTS.reminderUnit,
        emailReminder2Enabled: shop?.emailReminder2Enabled ?? EMAIL_WORKFLOW_DEFAULTS.reminder2Enabled,
        emailReminder2Days: shop?.emailReminder2Days ?? EMAIL_WORKFLOW_DEFAULTS.reminder2Days,
        emailReminder2Unit: shop?.emailReminder2Unit || EMAIL_WORKFLOW_DEFAULTS.reminder2Unit,
        emailReminder3Enabled: shop?.emailReminder3Enabled ?? EMAIL_WORKFLOW_DEFAULTS.reminder3Enabled,
        emailReminder3Days: shop?.emailReminder3Days ?? EMAIL_WORKFLOW_DEFAULTS.reminder3Days,
        emailReminder3Unit: shop?.emailReminder3Unit || EMAIL_WORKFLOW_DEFAULTS.reminder3Unit,
        emailRequestScope: shop?.emailRequestScope || EMAIL_WORKFLOW_DEFAULTS.requestScope,
        emailMaxProductsPerOrder: shop?.emailMaxProductsPerOrder ?? EMAIL_WORKFLOW_DEFAULTS.maxProductsPerOrder,
        emailSkipReviewedProducts: shop?.emailSkipReviewedProducts ?? EMAIL_WORKFLOW_DEFAULTS.skipReviewedProducts,
        emailLogoUrl: shop?.emailLogoUrl || EMAIL_WORKFLOW_DEFAULTS.logoUrl,
        emailPrimaryColor: shop?.emailPrimaryColor || EMAIL_WORKFLOW_DEFAULTS.primaryColor,
        emailCtaText: shop?.emailCtaText || EMAIL_WORKFLOW_DEFAULTS.ctaText,
    };
}

export function getEmailWorkflowSetupPatch(shop) {
    const defaults = getEmailWorkflowDefaultsForShop(shop);

    return {
        emailSchedulingEnabled: defaults.emailSchedulingEnabled,
        emailTrigger: defaults.emailTrigger,
        emailDelayDays: defaults.emailDelayDays,
        emailDelayUnit: defaults.emailDelayUnit,
        emailReminderEnabled: defaults.emailReminderEnabled,
        emailReminderDays: defaults.emailReminderDays,
        emailReminderUnit: defaults.emailReminderUnit,
        emailReminder2Enabled: defaults.emailReminder2Enabled,
        emailReminder2Days: defaults.emailReminder2Days,
        emailReminder2Unit: defaults.emailReminder2Unit,
        emailReminder3Enabled: defaults.emailReminder3Enabled,
        emailReminder3Days: defaults.emailReminder3Days,
        emailReminder3Unit: defaults.emailReminder3Unit,
        emailRequestScope: defaults.emailRequestScope,
        emailMaxProductsPerOrder: defaults.emailMaxProductsPerOrder,
        emailSkipReviewedProducts: defaults.emailSkipReviewedProducts,
        emailLogoUrl: defaults.emailLogoUrl || null,
        emailPrimaryColor: defaults.emailPrimaryColor,
        emailCtaText: defaults.emailCtaText,
    };
}
