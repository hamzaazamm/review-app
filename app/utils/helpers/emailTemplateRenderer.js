export function renderTemplateValue(value = "", variables = {}) {
    return Object.entries(variables).reduce(
        (content, [key, replacement]) =>
            content.replace(new RegExp(`\\{\\{${key}\\}\\}`, "g"), replacement ?? ""),
        value
    );
}

export function renderEmailTemplate(template = {}, variables = {}) {
    return {
        subject: renderTemplateValue(template.subject || "", variables),
        bodyHtml: renderTemplateValue(template.bodyHtml || "", variables),
    };
}
