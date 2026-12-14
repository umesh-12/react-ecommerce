export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box">
      <p>⚠️ {message}</p>
      {onRetry && (
        <button className="btn btn-secondary" onClick={onRetry}>Try again</button>
      )}
    </div>
  );
}