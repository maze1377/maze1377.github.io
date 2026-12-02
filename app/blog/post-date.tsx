const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export function PostDate({ date, original = false }: { date: string; original?: boolean }) {
  return (
    <time dateTime={date}>
      {original ? 'First published on LinkedIn · ' : date > new Date().toISOString().slice(0, 10) ? 'Scheduled for ' : ''}
      {dateFormat.format(new Date(date))}
    </time>
  );
}
