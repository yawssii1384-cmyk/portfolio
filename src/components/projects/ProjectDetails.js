
"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categoryLabels } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";


/* Content Item */
function ContentItem({ item }) {
    if (item === null || item === undefined) return null;

    if (
        typeof item === "string" ||
        typeof item === "number"
    ) {
        return <span>{item}</span>;
    }

    if (Array.isArray(item)) {
        return (
            <div className="space-y-3">
                {item.map((child, index) => (
                    <ContentItem key={index} item={child} />
                ))}
            </div>
        );
    }

    if (typeof item === "object") {

        if ("area" in item && "items" in item) {
            return (
                <div className="space-y-3">
                    <h3 className="font-semibold text-heading">
                        {item.area}
                    </h3>

                    <ul className="space-y-2">
                        {Array.isArray(item.items) &&
                            item.items.map((child, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-3 text-gray-600"
                                >
                                    <span className="mt-1 text-accent">
                                        ✓
                                    </span>

                                    <span className="leading-7">
                                        <ContentItem item={child} />
                                    </span>
                                </li>
                            ))}
                    </ul>
                </div>
            );
        }

        const value =
            item.title ??
            item.name ??
            item.label ??
            item.text ??
            item.description;

        if (value !== undefined) {
            return <ContentItem item={value} />;
        }

        return null;
    }

    return null;
}


/* Project Details */
export default function ProjectDetails({
                                           project,
                                           relatedProjects = [],
                                       }) {
    const {
        title,
        category,
        description,
        overview,
        image,
        gallery = [],
        technologies = [],
        features = [],
        responsibilities = [],
        status,
        liveUrl,
        githubUrl,
    } = project || {};


    /* Gallery */
    const allImages = useMemo(
        () => [...new Set([image, ...gallery].filter(Boolean))],
        [image, gallery]
    );

    const [selectedImage, setSelectedImage] = useState(
        allImages[0] || ""
    );

    useEffect(() => {
        setSelectedImage(allImages[0] || "");
    }, [allImages]);


    /* Project Not Found */
    if (!project) {
        return (
            <div className="mx-auto max-w-7xl px-4 py-20 text-center">
                <h2 className="text-xl font-semibold">
                    Project not found
                </h2>

                <Link
                    href="/projects"
                    className="mt-5 inline-block text-accent hover:underline"
                >
                    Back to Projects
                </Link>
            </div>
        );
    }


    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

            {/* Back Link */}
            <Link
                href="/projects"
                className="mb-8 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-accent"
            >
                <span>←</span>
                Back to Projects
            </Link>


            {/* Project Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                <div>
                    <span className="mb-3 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
                        {categoryLabels[category] || category}
                    </span>

                    <h1 className="text-3xl font-bold text-heading sm:text-4xl">
                        {title}
                    </h1>

                    {description && (
                        <p className="mt-4 max-w-3xl leading-8 text-gray-600">
                            {description}
                        </p>
                    )}
                </div>

                <span
                    className={`w-fit shrink-0 rounded-full px-4 py-2 text-sm font-medium ${
                        status === "in-progress"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-green-100 text-green-700"
                    }`}
                >
                    {status === "in-progress"
                        ? "Ongoing Development"
                        : "Completed"}
                </span>
            </div>


            {/* Project Gallery */}
            {allImages.length > 0 && (
                <section className="mb-12">

                    {/* Main Image */}
                    <div className="relative aspect-[16/9] min-h-[250px] w-full overflow-hidden rounded-2xl bg-gray-100 sm:min-h-[350px] lg:min-h-[450px]">
                        <Image
                            src={selectedImage || allImages[0]}
                            alt={`${title} preview`}
                            fill
                            priority
                            sizes="(min-width: 1152px) 1088px, 100vw"
                            className="object-contain"
                        />
                    </div>

                    {/* Thumbnails */}
                    {allImages.length > 1 && (
                        <div
                            className="mt-4 flex w-full gap-3 overflow-x-auto pb-3"
                            aria-label="Select project image"
                        >
                            {allImages.map((src, index) => {
                                const isSelected =
                                    selectedImage === src;

                                return (
                                    <button
                                        key={`${src}-${index}`}
                                        type="button"
                                        onClick={() =>
                                            setSelectedImage(src)
                                        }
                                        aria-label={`View image ${index + 1}`}
                                        aria-pressed={isSelected}
                                        className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:h-24 sm:w-36 ${
                                            isSelected
                                                ? "border-accent opacity-100"
                                                : "border-line opacity-60 hover:opacity-100"
                                        }`}
                                    >
                                        <Image
                                            src={src}
                                            alt={`${title} thumbnail ${index + 1}`}
                                            fill
                                            sizes="144px"
                                            className="object-cover"
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </section>
            )}


            {/* Project Content */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

                {/* Main Content */}
                <div className="space-y-10 lg:col-span-2">

                    {/* Overview */}
                    {overview && (
                        <section>
                            <h2 className="mb-4 text-2xl font-bold text-heading">
                                Project Overview
                            </h2>

                            <p className="leading-8 text-gray-600">
                                {overview}
                            </p>
                        </section>
                    )}


                    {/* Features */}
                    {features.length > 0 && (
                        <section>
                            <h2 className="mb-5 text-2xl font-bold text-heading">
                                Key Features
                            </h2>

                            <div className="space-y-5">
                                {features.map((feature, index) => (
                                    <ContentItem
                                        key={index}
                                        item={feature}
                                    />
                                ))}
                            </div>
                        </section>
                    )}


                    {/* Responsibilities */}
                    {responsibilities.length > 0 && (
                        <section>
                            <h2 className="mb-5 text-2xl font-bold text-heading">
                                My Responsibilities
                            </h2>

                            <div className="space-y-5">
                                {responsibilities.map((item, index) => (
                                    <ContentItem
                                        key={index}
                                        item={item}
                                    />
                                ))}
                            </div>
                        </section>
                    )}
                </div>


                {/* Sidebar */}
                <aside className="h-fit space-y-8 rounded-2xl border border-line p-6">

                    {/* Technologies */}
                    {technologies.length > 0 && (
                        <section>
                            <h2 className="mb-4 text-xl font-bold text-heading">
                                Technologies Used
                            </h2>

                            <ul className="flex flex-wrap gap-2">
                                {technologies.map((technology, index) => (
                                    <li
                                        key={`${technology}-${index}`}
                                        className="rounded-lg bg-paper px-3 py-2 text-sm text-muted transition hover:bg-accent-soft hover:text-accent"
                                    >
                                        {technology}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}


                    {/* Project Links */}
                    {(liveUrl || githubUrl) && (
                        <section>
                            <h2 className="mb-4 text-xl font-bold text-heading">
                                Project Links
                            </h2>

                            <div className="flex flex-col gap-3">

                                {liveUrl && (
                                    <a
                                        href={liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-lg bg-accent px-5 py-3 text-center font-medium text-white transition hover:opacity-90"
                                    >
                                        Live Demo
                                    </a>
                                )}

                                {githubUrl && (
                                    <a
                                        href={githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-lg border border-line px-5 py-3 text-center font-medium text-heading transition hover:bg-gray-50"
                                    >
                                        View on GitHub
                                    </a>
                                )}
                            </div>
                        </section>
                    )}
                </aside>
            </div>


            {/* Related Projects */}
            {relatedProjects.length > 0 && (
                <section className="mt-16">

                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-heading">
                            Related Projects
                        </h2>

                        <Link
                            href="/projects"
                            className="text-sm font-medium text-accent transition hover:underline"
                        >
                            View All Projects
                        </Link>
                    </div>

                    <div className="grid auto-rows-fr grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {relatedProjects.map((item) => (
                            <ProjectCard
                                key={item.id}
                                project={item}
                            />
                        ))}
                    </div>
                </section>
            )}

        </main>
    );
}
