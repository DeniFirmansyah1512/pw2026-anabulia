import { LABEL_STATUS, warnaStatus } from '@/lib/booking';

export default function StatusBooking({ status }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${warnaStatus(status)}`}
    >
      {LABEL_STATUS[status] ?? status}
    </span>
  );
}