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

export default function CareerCounter() {
  const [duration, setDuration] = useState(() => getCareerDuration(new Date()));

  useEffect(() => {
    const timer = window.setInterval(
      () => {
        setDuration(getCareerDuration(new Date()));
      },
      60 * 60 * 1000,
    );

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className="career-counter"
      aria-label="Tempo de carreira em programação"
    >
      <strong>
        {duration.years}
        <span> anos</span>
      </strong>
      <small>
        {duration.months} {duration.months === 1 ? "mês" : "meses"} desde
        TopSoft
      </small>
    </div>
  );
}
