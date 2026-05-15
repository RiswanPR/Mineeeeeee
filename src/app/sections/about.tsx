import Reveal from "@/components/animations/reveal";

export default function About() {
  return (
    <section className="relative px-6 py-40 text-white">

      <div className="mx-auto max-w-7xl">

        <Reveal>

          <p
            className="
              mb-6 text-sm uppercase
              tracking-[0.3em]
              text-zinc-500
            "
          >
            About Me
          </p>

          <h2
            className="
              max-w-4xl text-4xl
              font-black leading-tight
              tracking-[-0.04em]
              md:text-6xl
            "
          >
            I create futuristic digital experiences
            with cinematic visuals and premium user
            interactions.
          </h2>

        </Reveal>

        {/* Stats */}
        <div className="mt-24 grid gap-8 md:grid-cols-3">

          <Reveal>

            <div
              className="
                rounded-3xl border border-white/10
                bg-white/5 p-8 backdrop-blur-xl
              "
            >
              <h3 className="text-5xl font-black">
                20+
              </h3>

              <p className="mt-4 text-zinc-400">
                Projects Built
              </p>
            </div>

          </Reveal>

          <Reveal>

            <div
              className="
                rounded-3xl border border-white/10
                bg-white/5 p-8 backdrop-blur-xl
              "
            >
              <h3 className="text-5xl font-black">
                2+
              </h3>

              <p className="mt-4 text-zinc-400">
                Years Learning Development
              </p>
            </div>

          </Reveal>

          <Reveal>

            <div
              className="
                rounded-3xl border border-white/10
                bg-white/5 p-8 backdrop-blur-xl
              "
            >
              <h3 className="text-5xl font-black">
                UI
              </h3>

              <p className="mt-4 text-zinc-400">
                Focused Creative Developer
              </p>
            </div>

          </Reveal>

        </div>

      </div>

    </section>
  );
}