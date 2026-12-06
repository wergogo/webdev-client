"use client";

import { ReactNode, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa6";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import * as client from "../client";
import type { Course } from "../../store/coursesStore";
import { useEnrollmentsStore } from "../../store/enrollmentsStore";
import { useAccountContext } from "../../account/AccountContext";

export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const [course, setCourse] = useState<Course | undefined>(undefined);
  const [showCourseNav, setShowCourseNav] = useState(true);
  const enrollments = useEnrollmentsStore((state) => state.enrollments);
  const setEnrollments = useEnrollmentsStore((state) => state.setEnrollments);
  const [checked, setChecked] = useState(false);
  const { currentUser } = useAccountContext();
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try {
        setCourse(await client.findCourseById(courseId));
      } catch {
        setCourse(undefined);
      }
    };
    load();
  }, [courseId]);

  useEffect(() => {
    if (!currentUser) return;
    const load = async () => {
      try {
        setEnrollments(await client.findMyEnrollments());
      } finally {
        setChecked(true);
      }
    };
    load();
  }, [currentUser, setEnrollments]);

  const enrolled =
    !!currentUser &&
    enrollments.some(
      (enrollment) =>
        enrollment.user === currentUser._id && enrollment.course === courseId,
    );
  const blocked = !!currentUser && checked && !enrolled;

  useEffect(() => {
    if (!currentUser) router.push("/account/signin");
    else if (blocked) router.push("/dashboard");
  }, [currentUser, blocked, router]);

  if (!currentUser || !checked || blocked) return null;
  return (
    <div id="wd-courses">
      <h2 className="text-2xl font-semibold text-red-600">
        <FaAlignJustify
          className="me-4 mb-1 inline cursor-pointer text-xl"
          onClick={() => setShowCourseNav(!showCourseNav)}
          title="Toggle course navigation"
        />
        <Breadcrumb course={course} />
        <span id="wd-course-id" className="ms-2 text-base font-normal text-neutral-500">
          ({course?._id})
        </span>
      </h2>
      <hr className="my-3" />
      <div className="flex gap-4">
        {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
