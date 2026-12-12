import Icon from './Icon'

export default function SearchBar({ value, onChange, label, placeholder }) {
  return (
    <label className="search">
      <Icon name="search" size={18} />
      <span className="sr-only">{label}</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  )
}
