import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

function formatIndiaTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return date.toLocaleTimeString();
  }
}

export function IndiaClock({ compact = false }: { compact?: boolean }) {
  const [timeStr, setTimeStr] = useState(() => formatIndiaTime(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeStr(formatIndiaTime(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (compact) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400 whitespace-nowrap">
        <Clock className="w-3.5 h-3.5 text-[#00E5FF]" aria-hidden="true" />
        <span>India (IST):</span>
        <span className="font-mono-tabular text-zinc-200">{timeStr}</span>
      </span>
    );
  }

  return (
    <div className="rounded-2xl bg-[#0C0D12] border border-white/10 p-5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#08090D] border border-white/10 flex items-center justify-center shrink-0">
          <Clock className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs text-zinc-400">Local Time in India (IST)</p>
          <p className="font-mono-tabular text-sm font-semibold text-white mt-0.5">
            {timeStr}
          </p>
        </div>
      </div>
      <span className="font-mono text-xs text-cyan-300">UTC+05:30</span>
    </div>
  );
}
