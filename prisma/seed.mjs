// prisma/seed.mjs  (ESM)
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const slugify = (s) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const CAT_NAMES = ["Weddings", "Portraits", "Fashion", "Product", "Studio"];

const img = (seed) => `https://picsum.photos/seed/${seed}/1200/1600`;
const sampleImages = (slug) => [
  { url: img(`${slug}-1`), alt: `${slug} 1` },
  { url: img(`${slug}-2`), alt: `${slug} 2` },
  { url: img(`${slug}-3`), alt: `${slug} 3` },
];

try {
  // 1) upsert categories by slug
  const cats = [];
  for (let i = 0; i < CAT_NAMES.length; i++) {
    const name = CAT_NAMES[i];
    const slug = slugify(name);
    const cat = await prisma.category.upsert({
      where: { slug },
      update: { name, order: i },
      create: { name, slug, order: i },
    });
    cats.push(cat);
  }

  // 2) seed images only if a category has none
  for (const c of cats) {
    const count = await prisma.image.count({ where: { categoryId: c.id } });
    if (count === 0) {
      let order = 1;
      for (const { url, alt } of sampleImages(c.slug)) {
        await prisma.image.create({
          data: { categoryId: c.id, url, alt, order: order++ },
        });
      }
      console.log(`Seeded images for ${c.name}`);
    } else {
      console.log(`Skipping ${c.name} — already has ${count} images.`);
    }
  }

  console.log("✅ Seed complete");
} catch (err) {
  console.error(err);
  process.exit(1);
} finally {
  await prisma.$disconnect();
}