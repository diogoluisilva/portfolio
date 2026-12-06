/** Joins class names, ignoring falsy values: classNames('a', cond && 'b') */
export function classNames(...parts) {
  return parts.filter(Boolean).join(' ')
}
