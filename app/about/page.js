import SectionWrapper from "@/components/ui/SectionWrapper";
import { Target, Eye, Users } from "lucide-react";

export const metadata = {
  title: "About Us | NexoraTech Solutions",
  description:
    "Learn about NexoraTech Solutions - our mission, vision, and the team behind our software engineering excellence.",
};

export default function AboutPage() {
  return (
    <>
      <SectionWrapper className="bg-gray-50">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="section-heading">About NexoraTech Solutions</h1>
          <p className="section-subheading mx-auto">
            We are a full-service IT software company helping businesses
            design, engineer, and scale digital products since 2012.
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Target className="text-primary" size={26} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-600">
              To empower businesses with reliable, scalable, and secure
              software that drives measurable growth.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Eye className="text-primary" size={26} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To be the most trusted technology partner for companies
              navigating digital transformation.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Users className="text-primary" size={26} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Our Team</h3>
            <p className="text-gray-600">
              120+ engineers, designers, and product strategists working
              across 3 global offices.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-gray-50">
        <div className="text-center mb-10">
          <h2 className="section-heading">Our Journey</h2>
        </div>
        <div className="space-y-8 max-w-2xl mx-auto">
          {[
            { year: "2012", text: "NexoraTech founded with a team of 4 engineers." },
            { year: "2016", text: "Expanded into cloud consulting and DevOps services." },
            { year: "2019", text: "Opened offices in Bengaluru and Austin." },
            { year: "2023", text: "Launched our dedicated AI & ML engineering practice." },
            { year: "2026", text: "Serving 60+ clients across 12 countries." },
          ].map((item) => (
            <div key={item.year} className="flex gap-4">
              <div className="w-16 shrink-0 font-bold text-primary">{item.year}</div>
              <p className="text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
