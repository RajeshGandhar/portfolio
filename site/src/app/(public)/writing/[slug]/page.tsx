import { notFound } from "next/navigation";
import type { Metadata } from "next";

// No published articles yet.
// This template is ready for when blog posts are added via the admin CMS.
// When the DB is connected, this page will query Prisma for the post by slug.

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // When DB is connected:
  // const post = await prisma.blogPost.findUnique({ where: { slug, status: "PUBLISHED" } });
  // if (!post) return { title: "Not Found" };
  // return { title: post.seoTitle || post.title, description: post.seoDescription || post.excerpt };
  void params;
  return { title: "Not Found" };
}

export default async function BlogPostPage({ params }: Props) {
  // No published posts yet — all requests 404 until posts are created via admin
  void params;
  notFound();
}
