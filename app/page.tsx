"use client"

import { projects } from "@/config/data/projects";
import { career } from "@/config/data/work";
import { bitter, jbMono, nunito } from "@/config/fonts";
import clsx from "clsx";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { education } from "@/config/data/ed";
import { Button } from "@heroui/button";
import { bigLinks, links } from "@/config/data/socials";
import { useState } from "react";

const statusColors: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  "live": {
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
  },
  "partially-live": {
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    border: "border-yellow-200",
  },
  "unreleased": {
    bg: "bg-gray-100",
    text: "text-gray-700",
    border: "border-gray-200",
  },
  "deprecated": {
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
  },
};

export default function Home() {
  const getStatusColors = (status: string) =>
    statusColors[status] || statusColors["unreleased"];

  return (
    <section className="flex flex-col items-start sm:items-center justify-center gap-4 py-8 md:py-10">
      <div className={clsx("flex flex-col max-w-full sm:max-w-4xl justify-center gap-6 ",)}>

        <img src="/img.jpg" height={110} width={141} className="rounded-3xl"></img>
        <p className={clsx("text-xl font-serif")}>Shah M. Arhum - Software Engineer, music nerd and a general geek. Love video games.</p>

        <div className="flex flex-col gap-2 rounded-3xl text-justify">
          <h1 className="font-extrabold tracking-wide text-2xl sm:text-4xl">// phil's osophy</h1>
          <p className="text-base text-gray-700">
            {"Portfolio- /pɔːtˈfəʊliəʊ/."}
          </p>
          <p className="italic text-sm"> a set of pieces of creative work intended to demonstrate a person's ability to a potential employer. </p>
          <hr className="text-gray-400 mt-5" />

          <p>
            I actually recommend checking out my personal space compared to this; But to each their own.. Also, I now have a {" "}
            <a href="/resume" className="text-rose-600 hover:text-rose-800 hover:underline font-medium">
              dedicated page for my resume. check it out here.
            </a>
          </p>

          <br />

          <div className="flex flex-row gap-3 overflow-x-auto">
            {bigLinks.map((i) => {
              return (
                <Button
                  key={i.title}
                  variant="bordered"
                  as={"a"}
                  href={i.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(`py-6 px-5 mt-2 min-w-[200px] min-h-[120px] bg-gray-200 text-lg text-gray-800 font-black border-1 flex flex-col items-center justify-center gap-2 ${i.hoverStyle}`, nunito.className)}
                  radius={"lg"}
                >
                  <i.icon size={24} />
                  {i.title}
                </Button>
              )
            })}
          </div>
        </div>
        <br />

        <div className="flex flex-col gap-2 rounded-3xl">
          <h1 className="font-extrabold tracking-wide text-2xl sm:text-4xl">// work</h1>

          <div className="flex flex-col gap-4 text-justify">
            {career.map((item) => (
              <div
                key={`${item.orgName}-${item.startTime}`}
                className="flex flex-col group"
              >
                <p className="text-lg font-semibold">{item.title}</p>

                <div className="flex items-center gap-1">
                  <a
                    href={item.href as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-gray-800 hover:text-rose-600 flex items-center gap-1"
                  >
                    <span>{item.orgName}</span>
                    <ExternalLink
                      size={14}
                      className=""
                    />
                  </a>
                </div>

                <p className="text-xs text-gray-500">
                  {item.startTime}
                  {item.endTime ? ` – ${item.endTime}` : ""}
                </p>

                <p className="text-sm text-gray-700 mt-1">{item.body}</p>
              </div>
            ))}
          </div>

        </div>

        <br />

        <div className="flex flex-col gap-3 rounded-4xl">
          <h1 className="font-extrabold tracking-wide text-2xl sm:text-4xl mb-3">// selected projects</h1>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-left">
            {projects.map((item) => {
              const colors = getStatusColors(item.s);

              return (
                <div key={item.t} className="group relative min-w-0">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl border border-gray-300 bg-gray-200 transition-all duration-300 ease-out sm:translate-x-0 sm:translate-y-0 sm:opacity-0 sm:group-hover:translate-x-2 sm:group-hover:translate-y-2 sm:group-hover:opacity-100"
                  />
                  <article className="relative z-10 flex min-h-full min-w-0 flex-col rounded-2xl border border-gray-300 bg-white p-4 transition-transform duration-300 ease-out sm:group-hover:-translate-x-0.5 sm:group-hover:-translate-y-0.5 sm:p-5">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <a
                        href={item.l || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        id="po-trigger"
                        className="group/link inline-flex min-w-0 items-start gap-1 text-lg font-semibold leading-snug text-gray-900 hover:text-rose-600 sm:text-xl"
                      >
                        <span>{item.t}</span>
                        <ArrowUpRight
                          size={18}
                          className="mt-0.5 shrink-0 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                      </a>

                      <p
                        className={clsx(
                          "shrink-0 inline-flex items-center justify-center leading-none text-[10px] px-2 py-1.5 border rounded-full font-medium",
                          colors.bg,
                          colors.text,
                          colors.border,
                          jbMono.className
                        )}
                      >
                        {item.s.toUpperCase()}
                      </p>
                    </div>

                    <ProjectDescription des={item.des} />

                    {item.i.length > 0 && (
                      <div className="mt-auto flex flex-wrap gap-2 pt-4">
                        <div className="flex min-h-8 items-center rounded-xl border border-gray-200 bg-gray-50 px-2 py-1">
                          {item.i.map((img) => (
                            <img
                              key={img}
                              height={20}
                              width={20}
                              src={img}
                              alt=""
                              className="mr-2 last:mr-0"
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                </div>
              )
            }
            )}
          </div>
        </div>

        <br />

        <div className="flex flex-col gap-2 rounded-3xl">
          <h1 className="font-extrabold tracking-wide text-2xl sm:text-4xl">// education</h1>

          <div className="flex flex-col gap-7 text-justify">
            {education.map((item) => (

              <div key={`${item.school}-${item.graduatedIn}`} className="flex flex-col">
                <p className="text-lg font-semibold">{item.graduatedIn} @ {item.school}</p>
                <p className="text-xs text-gray-500">
                  {item.location ? `${item.location}` : ""}
                </p>
                <p className="text-sm text-gray-700 mt-1">{item.body}</p>
              </div>

            ))}
          </div>
        </div>

        <br />

        <div className="flex flex-col gap-2 rounded-3xl">
          <h1 className="font-extrabold tracking-wide text-2xl sm:text-4xl">// other links</h1>

          <br />

          <div className="flex flex-row gap-2 overflow-x-auto text-justify sm:justify-start justify-between">
            {links.map((item) => (
              <Button
                isIconOnly={false}
                key={item.title}
                variant="bordered"
                as={"a"}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                startContent={<item.icon />}
                className={clsx("py-5 max-w-[200px] bg-gray-200 text-sm text-gray-800 border-1 hover:border-fuchsia-400 hover:text-fuchsia-600 hover:bg-fuchsia-100", nunito.className)}
                radius={"lg"}
              >
                {item.title}
              </Button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

const ProjectDescription = ({ des }: { des: string[] }) => {
  const [expanded, setExpanded] = useState(false);
  const [summary, ...details] = des;
  const hasMore = details.length > 0;

  return (
    <div className="flex flex-col">
      {summary && (
        <p className="text-sm leading-6 text-gray-700">{summary}</p>
      )}

      {expanded && details.length > 0 && (
        <div className="mt-2 space-y-2 text-sm leading-6 text-gray-600">
          {details.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>
      )}

      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-1 inline-flex items-center gap-1 text-sm text-stone-500 hover:text-rose-600 hover:cursor-pointer italic"
        >
          <ArrowUpRight
            size={14}
            className={clsx("transition-transform", expanded && "rotate-180")}
          />
          {expanded ? "Collapse" : "Show more"}
        </button>
      )}
    </div>
  );
};