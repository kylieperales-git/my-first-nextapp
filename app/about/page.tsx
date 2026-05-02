import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-4">About</h1>
      <p className="text-gray-600 mb-8">
        This is my first Next.js app. I am making a change to this now on May 2nd.It was created with{" "}
        <code className="bg-gray-100 px-1 rounded">create-next-app</code> and
        styled with Tailwind CSS.
      </p>
      <Link
        href="/"
        className="text-blue-600 hover:text-blue-800 underline transition-colors"
      >
        &larr; Back to Home
      </Link>
    </main>
  );
}
