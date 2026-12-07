import { useLocale } from '../hooks/useLocale';

export function AvailabilityStatus({ available }: { available: boolean }) {
  const { copy } = useLocale();

  return (
    <span className="availability-badge" data-available={available}>
      {available ? copy.availableForCollaboration : copy.notAvailableForCollaboration}
    </span>
  );
}
