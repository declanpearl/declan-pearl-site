import { ImageIcon } from 'lucide-react'

export default function Placeholder({ label, note }: { label: string; note?: string }) {
  return (
    <div className="placeholder">
      <ImageIcon size={24} />
      <strong>{label}</strong>
      {note && <span className="muted small">{note}</span>}
    </div>
  )
}
