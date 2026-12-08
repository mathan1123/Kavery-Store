export function ProductLoadNotice({ message = 'Loading products...' }: { message?: string }) {
  return (
    <div className="flex items-center justify-center p-8 text-sm text-muted animate-pulse">
      <span className="mr-2 inline-block h-2 w-2 rounded-full bg-brand"></span>
      {message}
    </div>
  );
}
