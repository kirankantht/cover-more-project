import { useEffect, useState } from "react";
import type { Policy } from "../types/types";
import { fetchPolicies } from "../services/policyService";
import PolicyCard from "./PolicyCard";

export default function PoliciesList() {
  const [policies, setPolicies] = useState<Policy[]>([]);

  useEffect(() => {
    fetchPolicies().then((data) => {
      const filteredSorted = data
        .filter((p) => p.status === "Active")
        .sort(
          (a, b) =>
            new Date(a.policyStart).getTime() -
            new Date(b.policyStart).getTime()
        );

      setPolicies(filteredSorted);
    });
  }, []);

  return (
    <div>
      {policies.map((policy) => (
        <PolicyCard key={policy.policyNumber} policy={policy} />
      ))}
    </div>
  );
}