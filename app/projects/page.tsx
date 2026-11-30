import { FlaskConical } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import ProjectCards from "@/components/ProjectCards";

export default function ProjectsPage() {
  return (
    <PageWrapper>
      <div className="min-h-screen bg-[#FAFFFD] text-zinc-900 dark:bg-[#1A2B2F] dark:text-zinc-100">
        <main className="max-w-6xl mx-auto px-4 py-10">
          <div className="flex items-center gap-2 mb-3">
            <FlaskConical className="h-5 w-5" aria-hidden />
            <h1 className="text-xl font-semibold tracking-tight">Projects</h1>
          </div>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 max-w-3xl mb-6">
            Selected research projects spanning force-based manipulation, neurosymbolic open-world agents, and benchmarking domains.
          </p>
          <ProjectCards />
        </main>
      </div>
    </PageWrapper>
  );
}
