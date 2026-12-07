import Link from "next/link"
import { ThreadLoop } from "@/components/brand/thread-art"
import { Button } from "@/components/ui/button"
import { PAGE } from "@/components/story/layout"
import { NavRoom, StoryNav } from "@/components/story/nav"

export default function NotFound() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <NavRoom />
        <section className="overflow-hidden py-section text-center">
          <ThreadLoop draw className="w-full" />
          <div className={PAGE}>
            <h1 className="mt-6 type-hero text-balance">This page isn’t here.</h1>
            <Button size="xl" className="mt-10" nativeButton={false} render={<Link href="/" />}>
              Go home
            </Button>
          </div>
        </section>
      </main>
    </>
  )
}
