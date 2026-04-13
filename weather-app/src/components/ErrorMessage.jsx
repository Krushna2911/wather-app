export default function ErrorMessage({ message }) {
  return (
    <div className="w-full max-w-xl mx-auto mt-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
      ⚠️ {message}
    </div>
  );
}