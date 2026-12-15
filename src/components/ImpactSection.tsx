"use client";

import CountUp from "react-countup";

type Stat = {
  value: number;
  suffix?: string;
  label: string;
};

const stats: Stat[] = [
  {
    value: 3000,
    suffix: "+",
    label: "participants à la conférence de l’UAC",
  },
  {
    value: 20,
    suffix: "+",
    label: "jeunes suivis et accompagnés après nos évènements",
  },
  {
    value: 10,
    suffix: "+",
    label:
      "projets déjà en cours de réalisation, transformant des rêves en entreprises",
  },
  {
    value: 0,
    suffix: " frais",
    label: "l’accès à nos programmes est entièrement gratuit",
  },
];

export default function StatsSection() {
  return (
    <section className="bg-brand-mist section-y">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">

        <h2 className="title-section font-extrabold text-brand-violet mb-4">
          Notre impact en chiffres
        </h2>

        <p className="text-brand-royal mb-2">
          De l’idée à l’action !
        </p>

        <p className="text-gray-600 mb-12">
          Nous ne faisons pas rêver. Nous faisons agir.
        </p>

        <div className="bg-brand-violet rounded-3xl p-5 sm:p-8 md:p-10 shadow-lift">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="
                  bg-brand-mist
                  rounded-2xl
                  p-6
                  flex
                  flex-col
                  justify-center
                  items-center
                  text-center
                  min-h-[160px]
                  hover:-translate-y-1
                  transition-transform duration-300
                "
              >

                {/* Counter */}
                <h3 className="text-brand-magenta title-section font-semibold mb-2">

                  <CountUp
                    end={stat.value}
                    duration={3}
                    enableScrollSpy
                    scrollSpyDelay={200}
                  />

                  {stat.suffix}

                </h3>

                {/* Label */}
                <p className="text-brand-violet text-sm leading-relaxed">
                  {stat.label}
                </p>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}