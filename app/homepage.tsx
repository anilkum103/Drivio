"use client";

import { useEffect } from "react";
import { initializeInteractions } from "./interactions";

export default function Homepage() {
  useEffect(() => {
    const root = document.getElementById("homepage-content");
    if (root) return initializeInteractions(root);
  }, []);

  return null;
}
