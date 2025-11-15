interface StatItemProps {
  label: string
  value: string | number
}

export const StatItem = ({ label, value }: StatItemProps) => (
  <div className="text-zinc-600">
    {label} <span className="font-medium text-zinc-900">{value}</span>
  </div>
)
