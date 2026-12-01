export function getFocusableElements(container) {
  if (!container) return [];

  return [...container.querySelectorAll(
    "button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]"
  )];
}
