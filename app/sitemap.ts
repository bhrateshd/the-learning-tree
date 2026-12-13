import type { MetadataRoute } from "next";
import { courseLessons, courses } from "@/lib/courses";
import { premiumCourses } from "@/lib/premium-courses";
import { interviewTopics, pageCount } from "@/lib/interview-questions";

const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").origin;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/learn",
    "/interview-questions",
    "/resources",
    "/pricing",
    "/premium",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const courseRoutes = courses.map((course) => ({
    url: `${siteUrl}/learn/${course.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const lessonRoutes = courses.flatMap((course) =>
    courseLessons(course).map((lesson) => ({
      url: `${siteUrl}/learn/${course.slug}/${lesson.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );

  const advancedLessonRoutes = premiumCourses.flatMap((course) =>
    course.lessons.map((lesson) => ({
      url: `${siteUrl}/premium/${course.slug}/${lesson.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );

  const interviewRoutes = interviewTopics.flatMap(({ slug, count }) =>
    Array.from({ length: pageCount(count) }, (_, index) => ({
      url: `${siteUrl}/interview-questions/${slug}/${index + 1}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );
  return [...staticRoutes, ...courseRoutes, ...lessonRoutes, ...advancedLessonRoutes, ...interviewRoutes];
}
