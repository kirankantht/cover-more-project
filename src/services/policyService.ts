
import type { Policy } from "../types/types";

export const fetchPolicies = async (): Promise<Policy[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      import("../mock/policies.json").then((mod) => resolve(mod.default as Policy[]));
    }, 500);
  });
};

