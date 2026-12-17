
import Image from "next/image";
import Link from "next/link";
import { categoryLabels } from "@/data/projects";

export default function ProjectCard({ project }) {
    const {
        id,
        title,
        description,
        technologies = [],
        image,
        liveUrl,
        githubUrl,
        category,
        status,
    } = project;

    return (
        <article className="group flex h-full min-h-[520px] flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            {/* Project Image */}
            <Link
                href={`/projects/${id}`}
                className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden bg-accent-soft"
            >
                {image ? (
                    <Image
                        src={image}
                        alt={`${title} project preview`}
                        width={800}
                        height={500}
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex aspect-[16/10] w-full items-center justify-center px-4 text-center font-display text-2xl font-semibold text-accent">
                        {title}
                    </div>
                )}
            </Link>

            {/* Card Content */}
            <div className="flex flex-1 flex-col p-5">

                {/* Category & Status */}
                <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-muted">
                        {categoryLabels[category] || category}
                    </span>

                    {status === "in-progress" && (
                        <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent">
                            In Progress
                        </span>
                    )}
                </div>

                {/* Title */}
                <h3 className="mt-2 font-display text-xl font-semibold text-heading transition-colors group-hover:text-accent">
                    <Link href={`/projects/${id}`}>
                        {title}
                    </Link>
                </h3>

                {/* Description */}
                <p className="mt-2 line-clamp-3 min-h-[72px] text-sm leading-6 text-muted">
                    {description}
                </p>

                {/* Technologies */}
                {technologies.length > 0 && (
                    <div className="mt-4">
                        <p className="mb-2 text-xs font-semibold text-heading">
                            Technologies Used
                        </p>

                        <ul
                            className="flex flex-wrap gap-1.5"
                            aria-label={`${title} technologies`}
                        >
                            {technologies.map((technology, index) => (
                                <li
                                    key={`${technology}-${index}`}
                                    className="rounded-md bg-paper px-2 py-1 text-xs text-muted"
                                >
                                    {technology}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Links */}
                <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-line pt-4 mt-5 text-sm font-medium">
                    <Link
                        href={`/projects/${id}`}
                        className="text-accent underline-offset-4 transition hover:underline"
                    >
                        View Project
                    </Link>

                    {liveUrl && (
                        <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted transition hover:text-accent"
                        >
                            Live Demo
                        </a>
                    )}

                    {githubUrl && (
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted transition hover:text-accent"
                        >
                            GitHub
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
