export function copyToClipboard(text, onSuccess) {
  navigator.clipboard.writeText(text).then(onSuccess);
}
