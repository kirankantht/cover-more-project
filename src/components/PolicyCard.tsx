
import styles from "./PolicyCard.module.css";
import type { Policy } from "../types/types";

type Props = {
  policy: Policy;
};

export default function PolicyCard({ policy }: Props) {
  const isAnnual = policy.type === "Annual";

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>Policy number: {policy.policyNumber}</h3>
        <div className={styles.actions}>
          <button className={styles.primary}>Make a claim</button>
          <button className={styles.secondary}>Manage my policy</button>
        </div>
      </div>

      <div className={styles.content}>
        <div>
          <p>
            <b>Destination:</b> {policy.destinations[0]?.name}
          </p>

          {isAnnual ? (
            <>
              <p>
                <b>Policy start date:</b> {policy.policyStart}
              </p>
              <p>
                <b>Maximum trip duration:</b> Up to {policy.maxTripDuration} days
              </p>
            </>
          ) : (
            <p>
              <b>Travel date:</b> {policy.policyStart} -{" "}
              {policy.policyEnd}
            </p>
          )}
        </div>

        <div>
          <p>
            <b>Plan:</b> {isAnnual ? "Annual Multi-trip" : "International comprehensive"}
          </p>
          <p>
            <b>Excess:</b> ${policy.excess}
          </p>
        </div>
      </div>

      <div className={styles.links}>
        <a href="#">View PDS</a>
        <a href="#">Certificate of Insurance</a>
      </div>
    </div>
  );
}
