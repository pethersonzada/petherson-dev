"use client";
import dynamic from "next/dynamic";
// Case-specific chunks stay out of the global layout and home bundle.
// Keep server-rendered content for navigation, accessibility and printing.
export const ArchitectureMap=dynamic(()=>import("./ArchitectureMap"));
export const DemoBevans=dynamic(()=>import("./DemoBevans"));
export const ProjectGallery=dynamic(()=>import("./ProjectGallery"));
export const EngineeringLab=dynamic(()=>import("./EngineeringLab"));
