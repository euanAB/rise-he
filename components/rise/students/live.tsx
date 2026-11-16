"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Banner, demoToast } from "@/components/rise/bits"
import { ScreenFrame } from "@/components/rise/screen-frame"

export function LiveConnectionScreen() {
  return (
    <ScreenFrame
      title="Live connection"
      subtitle="A live link to the student records system is not agreed yet."
      secondaryActions={<Button variant="outline" onClick={() => demoToast("Export queued. It is permissioned and would be audited.")}>Export</Button>}
      primaryAction={<Button asChild><Link href="/students/upload">Import graduates</Link></Button>}
    >
      <div className="flex flex-col items-center gap-3 rounded-xl border bg-card px-6 py-16 text-center">
        <p className="font-medium">No live connection yet</p>
        <p className="max-w-md text-sm text-muted-foreground">A connector to the student records system is not agreed. Until it is, use a file.</p>
        <Button asChild variant="outline">
          <Link href="/students/upload">Go to upload</Link>
        </Button>
        <Banner>
          <span>File upload is the path for this demo. No vendor is connected.</span>
        </Banner>
      </div>
    </ScreenFrame>
  )
}
