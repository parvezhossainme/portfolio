"use client";

import { Printer } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ResumePrintButton() {
  return (
    <Button variant="glitch" onClick={() => window.print()} className="no-print">
      <Printer className="size-4" />
      Download PDF
    </Button>
  );
}
