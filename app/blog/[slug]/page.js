import { notFound } from "next/navigation";
import SectionWrapper from "@/components/ui/SectionWrapper";

const posts = {
  "scaling-microservices": {
    title: "5 Lessons Learned Scaling Microservices in Production",
    date: "June 2, 2026",
    content: `Scaling a microservices architecture is never just about adding
    more servers. In this article, we walk through the key lessons our team
    learned while scaling a high-traffic platform: service discovery,
    observability, rollout strategy, and how to keep deployments safe as team
    size grows.`,
  },
  "ai-adoption-enterprise": {
    title: "A Practical Guide to AI Adoption for Enterprises",
    date: "May 18, 2026",
    content: `Enterprises often struggle to move from AI pilots to
    production. This guide covers where to start, common pitfalls to avoid,
    and how to measure return on investment when introducing AI into core
    business workflows.`,
  },
  "cloud-cost-optimization": {
    title: "Cloud Cost Optimization: A Checklist for CTOs",
    date: "April 27, 2026",
    content: `Cloud bills can spiral quickly without the right guardrails.
    Here is the checklist our engineers use with clients to trim unnecessary
    spend while preserving performance and reliability.`,
  },
};

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const post = posts[params.slug];
  return {
    title: post ? `${post.title} | NexoraTech Blog` : "Post Not Found",
  };
}

export default function BlogPostPage({ params }) {
  const post = posts[params.slug];
  if (!post) return notFound();

  return (
    <SectionWrapper>
      <div className="max-w-2xl mx-auto">
        <p className="text-xs text-gray-400 mb-2">{post.date}</p>
        <h1 className="text-3xl font-bold text-dark mb-6">{post.title}</h1>
        <p className="text-gray-600 leading-relaxed whitespace-pre-line">
          {post.content}
        </p>
      </div>
    </SectionWrapper>
  );
}
