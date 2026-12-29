"use client";
import dynamic from "next/dynamic";
/** Own chunk for the form libraries. Still server-rendered, so nothing shifts. */
export const LazyEnquiryForm = dynamic(() => import("./EnquiryForm").then((m) => m.EnquiryForm));
