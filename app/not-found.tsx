import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-6 lg:px-10">
      <h1 className="display text-[clamp(2.75rem,8vw,7.5rem)] text-white">This frame is empty</h1>
      <p className="mt-6 text-lg text-gray-300">The page you wanted isn&apos;t here.</p>
      <div className="mt-8 flex gap-6 text-lg">
        <Link href="/work" className="text-[#ff8a4d] hover:text-white">See the work</Link>
        <Link href="/" className="text-[#ff8a4d] hover:text-white">Go home</Link>
      </div>
    </div>
  );
}
