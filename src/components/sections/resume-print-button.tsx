"use client";

import { Printer } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ResumePrintButton() {
  return (
    <Button variant="outline" size="sm" onClick={() => window.print()} className="no-print">
      <Printer className="size-3.5" />
      Download PDF
    </Button>
  );
}
