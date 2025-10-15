// src/components/PortfolioSection.tsx
import SectionHeader from "@/components/SectionHeader";
import { prisma } from "@/lib/prisma";
import PortfolioClient from "./PortfolioClient";

export const revalidate = 0;

type CatRow = {
  id: string;
  name: string;
  slug: string;
  _count: { photos?: number; images?: number };
};

export default async function PortfolioSection() {
  let cats: CatRow[] = [];
  let uses: "photo" | "image" = "photo";

  try {
    // Try Photo schema
    cats = (await prisma.category.findMany({
      orderBy: { order: "asc" },
      select: {
        id: true,
        name: true,
        slug: true,
        _count: { select: { photos: true } },
      },
    })) as any;
    uses = "photo";
  } catch {
    // Fall back to Image schema
    cats = (await prisma.category.findMany({
      orderBy: { order: "asc" },
      select: {
        id: true,
        name: true,
        slug: true,
        _count: { select: { images: true } },
      },
    })) as any;
    uses = "image";
  }

  type Item = {
    id: string;
    url: string;
    alt: string;
    categorySlug: string;
    categoryName: string;
  };

  let items: Item[] = [];
  if (uses === "photo") {
    const rows = await prisma.photo.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      select: {
        id: true,
        url: true,
        title: true,
        category: { select: { slug: true, name: true } },
      },
    });
    items = rows.map((r) => ({
      id: r.id,
      url: r.url,
      alt: r.title ?? "",
      categorySlug: r.category.slug,
      categoryName: r.category.name,
    }));
  } else {
    const rows = await prisma.image.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      select: {
        id: true,
        url: true,
        alt: true,
        category: { select: { slug: true, name: true } },
      },
    });
    items = rows.map((r) => ({
      id: r.id,
      url: r.url,
      alt: r.alt ?? "",
      categorySlug: r.category.slug,
      categoryName: r.category.name,
    }));
  }

  const categories = cats.map((c) => ({
    slug: c.slug,
    name: c.name,
    count: (uses === "photo" ? c._count.photos : c._count.images) ?? 0,
  }));

  return (
    <section id="portfolio" className="section">
      <SectionHeader eyebrow="Portfolio" title="Browse by category" subtitle="" />
      <PortfolioClient categories={categories} items={items} />
    </section>
  );
}