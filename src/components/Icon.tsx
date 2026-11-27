export function Icon({ name }: { name: string }) {
  return <span className={'pixel-icon pixel-icon--' + name} aria-hidden="true" />;
}
