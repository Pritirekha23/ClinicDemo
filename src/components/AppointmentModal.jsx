import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import AppointmentForm from './AppointmentForm';

/**
 * AppointmentModal
 * ----------------
 * Uses the native HTML <dialog> element opened via .showModal() for built-in
 * top-layer promotion, focus trapping, inert background, and Escape dismissal.
 */
export default function AppointmentModal({
  isOpen,
  onClose,
  selectedTreatment,
  selectedDoctor,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Light-dismiss fallback for browsers without native closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="booking-modal-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className="m-auto w-[min(94vw,46rem)] rounded-3xl border border-white/80 bg-[#f9f8fd] p-0 text-slate-900 shadow-2xl"
    >
      <div className="relative overflow-hidden rounded-3xl p-5 sm:p-8">
        {/* Soft decorative top tint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br from-indigo-200/75 via-violet-200/70 to-rose-200/70 blur-3xl"
        />

        <div className="relative flex items-start justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div>
            <span className="inline-block rounded-full bg-indigo-100 px-3 py-0.5 text-xs font-bold tracking-wider text-indigo-800 uppercase">
              Quick Online Booking
            </span>
            <h1
              id="booking-modal-title"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-slate-900 sm:text-3xl"
            >
              Reserve Your Dental Visit
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Takes under 30 seconds • Zero prepayment required
            </p>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close booking dialog"
            autofocus
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-5">
          <AppointmentForm
            compact
            initialTreatment={selectedTreatment}
            initialDoctor={selectedDoctor}
          />
        </div>
      </div>
    </dialog>
  );
}
