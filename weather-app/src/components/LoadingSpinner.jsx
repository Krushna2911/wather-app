export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center gap-3 py-12 text-blue-500">
      <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin" />
      <p className="text-sm text-gray-500">Fetching weather data…</p>
    </div>
  );
}