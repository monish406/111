import Link from "next/link";
import SectionWrapper from "@/components/ui/SectionWrapper";

export const metadata = {
  title: "Blog | NexoraTech Solutions",
  description: "Insights on software engineering, cloud, and AI from the NexoraTech team.",
};

const posts = [
  {
    slug: "scaling-microservices",
    title: "5 Lessons Learned Scaling Microservices in Production",
    excerpt:
      "How we handled service discovery, observability, and rollout strategy for a high-traffic platform.",
    date: "June 2, 2026",
  },
  {
    slug: "ai-adoption-enterprise",
    title: "A Practical Guide to AI Adoption for Enterprises",
    excerpt:
      "Where to start, what to avoid, and how to measure ROI when introducing AI into your workflows.",
    date: "May 18, 2026",
  },
  {
    slug: "cloud-cost-optimization",
    title: "Cloud Cost Optimization: A Checklist for CTOs",
    excerpt:
      "Practical strategies we use to help clients cut cloud spend without sacrificing performance.",
    date: "April 27, 2026",
  },
];

export default function BlogPage() {
  return (
    <SectionWrapper>
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h1 className="section-heading">Insights &amp; Articles</h1>
        <p className="section-subheading mx-auto">
          Perspectives on software engineering, cloud architecture, and
          emerging technology.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="block rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg transition"
          >
            <p className="text-xs text-gray-400 mb-2">{post.date}</p>
            <h2 className="text-lg font-semibold text-dark mb-2">{post.title}</h2>
            <p className="text-gray-600 text-sm">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </SectionWrapper>
  );
}
