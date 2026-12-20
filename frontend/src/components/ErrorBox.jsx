// OWNER: Madiha Shahid
// ErrorBox: jab server band ho ya fetch fail ho jaye to friendly message.
// (Demo mein miss server band kar ke check karengi: blank page nahi aana chahiye.)
// Props: message, onRetry (optional)

export function ErrorBox({ message, onRetry }) {
  // TODO (Madiha): achha design (red box, icon, "Try again" button)
  return (
    <div className="text-center text-red-400 py-10">
      <p>Oops! {message}</p>
      {onRetry && (
        <button onClick={onRetry} className="underline mt-2">
          Try again
        </button>
      )}
    </div>
  );
}
