interface OptionButtonProps {
  label: string
  selected: boolean
  onClick: () => void
}

export const OptionButton = ({
  label,
  selected,
  onClick,
}: OptionButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex min-h-13 items-center justify-between rounded-full border px-4 py-3 text-sm font-medium transition duration-200 ${
      selected
        ? 'border-transparent bg-[linear-gradient(135deg,_#5c9467,_#77ad76)] text-white shadow-[0_12px_24px_rgba(92,148,103,0.22)]'
        : 'border-emerald-200 bg-white/92 text-emerald-950 hover:border-emerald-400 hover:bg-emerald-50'
    }`}
  >
    <span>{label}</span>
    <span
      className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold ${
        selected
          ? 'bg-white/20 text-white'
          : 'border border-emerald-200 bg-emerald-50 text-emerald-500'
      }`}
    >
      {selected ? '✓' : ''}
    </span>
  </button>
)
