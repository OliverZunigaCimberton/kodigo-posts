const COLORS = ['#7c3aed', '#2563eb', '#db2777', '#059669', '#ea580c', '#0891b2', '#4f46e5', '#ca8a04', '#dc2626', '#0d9488']

function getInitials(name) {
  return name
    .split(' ')
    .filter((word) => word && !word.endsWith('.')) // ignora títulos como "Mrs."
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')
}

export default function Avatar({ name, id, size = 'md' }) {
  return (
    <span
      className={`avatar avatar--${size}`}
      style={{ backgroundColor: COLORS[id % COLORS.length] }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  )
}
