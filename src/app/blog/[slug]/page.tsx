import { notFound } from "next/navigation";

/**
 * Dynamic route prepared for future MDX engineering journal articles.
 * Currently returns 404 because no published articles exist yet.
 */
export default function BlogPostPage() {
  notFound();
}
