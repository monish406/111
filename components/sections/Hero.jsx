import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20 sm:py-28">
      <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary mb-5">
            Trusted IT Partner Since 2012
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-dark mb-6">
            Engineering Smart <span className="text-primary">Software Solutions</span> for Modern Businesses
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-xl">
            NexoraTech helps startups and enterprises design, build, and scale
            reliable web, mobile, cloud, and AI-driven products — from idea to
            production.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Start a Project <ArrowRight className="ml-2" size={18} />
            </Link>
            <Link href="/portfolio" className="btn-outline">
              <PlayCircle className="mr-2" size={18} /> View Our Work
            </Link>
          </div>

          <div className="mt-10 flex gap-10 text-center">
            <div>
              <p className="text-2xl font-bold text-dark">120+</p>
              <p className="text-sm text-gray-500">Projects Delivered</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-dark">60+</p>
              <p className="text-sm text-gray-500">Global Clients</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-dark">98%</p>
              <p className="text-sm text-gray-500">Client Retention</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl bg-primary/10 p-4">
            <div className="rounded-2xl bg-white p-6 shadow-xl">
              <div className="flex gap-2 mb-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <pre className="text-sm text-gray-700 overflow-x-auto">
{`function deploy(app) {
  build(app);
  test(app);
  release(app);
  return "Live in production 🚀";
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
