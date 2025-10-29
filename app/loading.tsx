export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="text-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-secondary/20 border-t-secondary mx-auto mb-4"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary/30 animate-spin animation-delay-75"></div>
        </div>
        <p className="text-gray-600 font-medium">Memuat halaman...</p>
        <div className="mt-2 w-24 h-1 bg-gray-200 rounded-full mx-auto overflow-hidden">
          <div className="h-full bg-secondary rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}
