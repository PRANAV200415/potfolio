import { useId, useRef } from 'react';
import { ArrowRight, Mail, Phone, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function HireContact() {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const titleId = `hire-contact-title-${id}`;
  const messageId = `hire-contact-message-${id}`;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="mt-2 inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4338CA] transition-colors hover:border-indigo-300 hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
      >
        Interested in hiring me?
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={messageId}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-900/45"
      >
        <form method="dialog">
          <button
            type="submit"
            autoFocus
            aria-label="Close contact card"
            className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-md text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-700"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </form>

        <img
          src={`${import.meta.env.BASE_URL}hire-cat.jpg`}
          alt=""
          className="mx-auto mb-3 h-36 w-48 object-cover"
        />
        <h2 id={titleId} className="text-center text-xl font-bold tracking-tight">
          Let’s set up an interview
        </h2>
        <p id={messageId} className="mt-2 text-center text-sm leading-relaxed text-slate-600">
          Please feel free to email or call me to set up an interview.
        </p>

        <div className="mt-5 grid gap-2 text-sm font-medium">
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex min-h-11 items-center gap-3 rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-indigo-800 hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-indigo-700"
          >
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0 wrap-anywhere">{PROFILE.email}</span>
          </a>
          <a
            href={`tel:+91${PROFILE.phone}`}
            className="flex min-h-11 items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-indigo-700"
          >
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            +91 {PROFILE.phone}
          </a>
        </div>
      </dialog>
    </>
  );
}
