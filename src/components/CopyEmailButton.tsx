import { useState } from 'react';
import { useLocale } from '../hooks/useLocale';

type CopyStatus = 'idle' | 'copied' | 'failed';

function copyWithFallback(value: string) {
  const input = document.createElement('textarea');
  input.value = value;
  input.setAttribute('readonly', '');
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.append(input);
  try {
    input.select();
    return document.execCommand('copy');
  } finally {
    input.remove();
  }
}

export function CopyEmailButton({ email }: { email: string }) {
  const { copy } = useLocale();
  const [status, setStatus] = useState<CopyStatus>('idle');

  async function handleCopy() {
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      // Fall back to document.execCommand for browsers that deny clipboard access.
    }

    if (!copied) {
      try {
        copied = copyWithFallback(email);
      } catch {
        copied = false;
      }
    }

    setStatus(copied ? 'copied' : 'failed');
  }

  return (
    <>
      <button className="button button--quiet contact-copy-button" type="button" onClick={handleCopy}>
        <span className="sr-only">{copy.copyEmail}</span>
        <span aria-hidden="true">⧉</span>
      </button>
      <span className="contact-copy-status" role="status" aria-live="polite">
        {status === 'copied' ? copy.emailCopied : status === 'failed' ? copy.emailCopyFailed : ''}
      </span>
    </>
  );
}
