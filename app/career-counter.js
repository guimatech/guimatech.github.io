"use client";

import { useEffect, useState } from "react";

const CAREER_START = new Date(2015, 0, 1);

function getCareerDuration(now) {
  let years = now.getFullYear() - CAREER_START.getFullYear();
  let months = now.getMonth() - CAREER_START.getMonth();

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months };
}

export default function CareerCounter({ labels }) {
  const [duration, setDuration] = useState(null);

  useEffect(() => {
    function updateDuration() {
      setDuration(getCareerDuration(new Date()));
    }

    const frame = window.requestAnimationFrame(updateDuration);
    const timer = window.setInterval(updateDuration, 60 * 60 * 1000);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div className="career-counter" aria-label={labels.careerLabel}>
      {duration ? (
        <>
          <strong>
            {duration.years}
            <span> {labels.years}</span>
          </strong>
          <small>
            {duration.months}{" "}
            {duration.months === 1 ? labels.month : labels.months}{" "}
            {labels.since}
          </small>
        </>
      ) : (
        <small>{labels.since}</small>
      )}
    </div>
  );
}
