import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-primary">
      <div className="container-custom py-16 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to Build Something Great?
        </h2>
        <p className="text-blue-100 max-w-xl mx-auto mb-8">
          Let&apos;s discuss your project and turn your idea into a
          production-ready product.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-lg bg-white px-8 py-3 font-semibold text-primary transition hover:bg-gray-100"
        >
          Contact Us Today <ArrowRight className="ml-2" size={18} />
        </Link>
      </div>
    </section>
  );
}
