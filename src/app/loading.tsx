export default function Loading() {
  return (
    <main className="flex min-h-[320px] items-center justify-center bg-white px-[20px]">
      <div className="flex items-center gap-[12px] font-serifDisplay text-[18px] font-[900] text-[#3f7f7d]">
        <span className="h-[24px] w-[24px] animate-spin rounded-full border-[3px] border-[#d7e8e6] border-t-[#3f7f7d]" aria-hidden="true" />
        <span>Loading content...</span>
      </div>
    </main>
  );
}
