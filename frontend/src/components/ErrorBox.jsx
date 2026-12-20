// OWNER: Madiha Shahid
// ErrorBox: friendly message when the server is down or a fetch fails
// (so the user never sees a blank page or a crash).
// Props: message, onRetry (optional)

export function ErrorBox({ message, onRetry }) {
  return (
    <div className="max-w-md mx-auto my-10 text-center bg-surface border border-line rounded-xl px-6 py-10">
      {/* Round icon with "!" */}
      <div className="w-12 h-12 mx-auto mb-4 rounded-full border border-primary text-primary flex items-center justify-center font-display text-2xl">
        !
      </div>

      <h3 className="text-xl text-ink">Oops, something went wrong</h3>
      <p className="text-sm text-muted mt-2">{message}</p>

      {/* The button is shown only when an onRetry function is passed */}
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-6 border border-primary text-primary hover:bg-primary hover:text-page text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition"
        >
          Try again
        </button>
      )}
    </div>
  );
}
