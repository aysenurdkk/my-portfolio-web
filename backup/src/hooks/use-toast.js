export function toast({ title, description }) {
  // simple console based fallback toast
  console.log('Toast:', title, description || '');
  alert(title + (description ? '\n' + description : ''));
}