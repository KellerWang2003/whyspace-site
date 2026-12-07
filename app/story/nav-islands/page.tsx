import { redirect } from "next/navigation"

// Keller picked A, the floating bar, for the homepage's nav (Dec 6). This old compare address goes to the story.
// Safe to delete.
export default function StoryNavIslands() {
  redirect("/story")
}
