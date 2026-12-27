import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

interface CopyButtonProps {
  value: string;
  label?: string;
  toastMessage?: string;
  size?: 'sm' | 'default' | 'icon';
}

export function CopyButton({
  value,
  label = 'Copy',
  toastMessage = 'Copied to clipboard',
  size = 'sm',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(toastMessage);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Failed to copy to clipboard');
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size={size}
      onClick={handleCopy}
      disabled={!value}
      aria-label={label}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          {size !== 'icon' && <span>Copied</span>}
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-slate-500" />
          {size !== 'icon' && <span>{label}</span>}
        </>
      )}
    </Button>
  );
}
