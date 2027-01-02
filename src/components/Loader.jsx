const Loader = () => (
  <div
    role="status"
    className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 pointer-events-none"
  >
    <div className="h-16 w-16 rounded-full border-4 border-white/20 border-t-white animate-spin" />
    <p className="font-space text-white text-lg animate-pulse">Loading satellite...</p>
  </div>
)

export default Loader