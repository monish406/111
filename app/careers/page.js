import SectionWrapper from "@/components/ui/SectionWrapper";
import { Briefcase, MapPin, Clock } from "lucide-react";

export const metadata = {
  title: "Careers | NexoraTech Solutions",
  description: "Join NexoraTech Solutions and build impactful software with a global team.",
};

const openings = [
  { title: "Senior Full-Stack Engineer", location: "Bengaluru / Remote", type: "Full-time" },
  { title: "DevOps Engineer", location: "Remote", type: "Full-time" },
  { title: "Product Designer (UI/UX)", location: "Mumbai", type: "Full-time" },
  { title: "AI/ML Engineer", location: "Austin, TX", type: "Full-time" },
  { title: "QA Automation Engineer", location: "Remote", type: "Contract" },
];

export default function CareersPage() {
  return (
    <>
      <SectionWrapper className="bg-gray-50">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="section-heading">Join Our Team</h1>
          <p className="section-subheading mx-auto">
            We&apos;re always looking for talented engineers, designers, and
            strategists to help us build great software.
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-3xl mx-auto space-y-4">
          {openings.map((job) => (
            <div
              key={job.title}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition gap-4"
            >
              <div>
                <h3 className="text-lg font-semibold text-dark flex items-center gap-2">
                  <Briefcase size={18} className="text-primary" /> {job.title}
                </h3>
                <div className="flex gap-4 text-sm text-gray-500 mt-2">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} /> {job.type}
                  </span>
                </div>
              </div>
              <a href="/contact" className="btn-outline whitespace-nowrap">
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
