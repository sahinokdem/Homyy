import { Loader2 } from 'lucide-react';

export default function Spinner({ label = 'Yükleniyor...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted">
      <Loader2 className="h-8 w-8 animate-spin text-brand" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
