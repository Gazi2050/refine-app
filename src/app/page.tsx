"use client";

import { Suspense } from "react";

import { WelcomePage } from "@refinedev/core";
import { Button } from "@components/ui/button";

export default function IndexPage() {
  return (
    <Suspense>
      {/* <WelcomePage /> */}
      <Button>Button</Button>
    </Suspense>
  );
}
