import { Suspense } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";

interface HealthResponse {
  status: string;
}

function HealthContent() {
  const { data } = useSuspenseQuery<HealthResponse>({
    queryKey: ["health"],
    queryFn: async () => {
      const res = await fetch("/api/health");
      return res.json();
    },
  });

  return (
    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
      Health check: {data.status}
    </h1>
  );
}

export function Health() {
  return (
    <Suspense fallback={<h1 className="text-4xl font-bold text-gray-900 dark:text-white">Loading...</h1>}>
      <HealthContent />
    </Suspense>
  );
}
