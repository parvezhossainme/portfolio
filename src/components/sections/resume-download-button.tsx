import { Download } from 'lucide-react';

import { Button } from '@/components/ui/button';

export function ResumeDownloadButton() {
  return (
    <Button asChild variant="outline" size="sm" className="no-print">
      <a href="/cv/md-parvez-hossain-cv.pdf" download="MD-Parvez-Hossain-CV.pdf">
        <Download className="size-3.5" />
        Download PDF
      </a>
    </Button>
  );
}
