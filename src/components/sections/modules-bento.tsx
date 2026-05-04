import Image from "next/image";
import { COURSES } from "@/lib/content";

export function ModulesBento() {
  return (
    <section
      id="lista-professioni"
      className="relative bg-white px-4 pb-16 pt-4 sm:px-6 sm:pb-24 sm:pt-6 md:pb-28"
      aria-label="Elenco delle 10 professioni"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course) => (
            <article
              key={course.id}
              className="flex flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)]"
            >
              <div className="relative aspect-[4/3] w-full bg-[var(--color-muted)]">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  unoptimized={course.image.startsWith("http")}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-semibold tabular-nums text-[var(--color-accent)]">
                    {String(course.order).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-[var(--color-ink)] md:text-xl">
                    {course.title}
                  </h3>
                </div>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-[var(--color-muted-foreground)] md:text-[0.95rem]">
                  {course.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
