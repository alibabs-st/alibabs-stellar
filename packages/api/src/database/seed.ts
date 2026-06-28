import { hash } from "argon2";
import { db } from "../db.js";

const tradesCategories = [
  { name: "Plumber", description: "Pipe fitting, repairs, and water system installations", icon: "🔧", workMode: "in_person" as const },
  { name: "Electrician", description: "Wiring, electrical installations, and repairs", icon: "⚡", workMode: "in_person" as const },
  { name: "Carpenter", description: "Woodwork, furniture making, and framing", icon: "🪚", workMode: "in_person" as const },
  { name: "Welder", description: "Metal fabrication, welding, and structural work", icon: "🔩", workMode: "in_person" as const },
  { name: "Mason", description: "Brickwork, concrete, and stonework", icon: "🧱", workMode: "in_person" as const },
  { name: "Painter", description: "Interior and exterior painting and finishing", icon: "🎨", workMode: "in_person" as const },
  { name: "Roofer", description: "Roof installation, repair, and waterproofing", icon: "🏠", workMode: "in_person" as const },
  { name: "HVAC Technician", description: "Heating, ventilation, and air conditioning systems", icon: "❄️", workMode: "in_person" as const },
  { name: "Landscaper", description: "Garden design, lawn care, and outdoor maintenance", icon: "🌿", workMode: "in_person" as const },
  { name: "General Contractor", description: "Full-service construction and project management", icon: "🏗️", workMode: "in_person" as const },
];

const remoteCategories = [
  { name: "Software Development", description: "Web, mobile, backend, and DevOps engineering", icon: "💻", workMode: "remote" as const },
  { name: "Design & Creative", description: "UI/UX, graphic design, branding, and illustration", icon: "🎨", workMode: "remote" as const },
  { name: "Writing & Content", description: "Copywriting, technical writing, blogging, and editing", icon: "✍️", workMode: "remote" as const },
  { name: "Digital Marketing", description: "SEO, social media, PPC advertising, and growth", icon: "📈", workMode: "remote" as const },
  { name: "Data & Analytics", description: "Data science, ML, business intelligence, and reporting", icon: "📊", workMode: "remote" as const },
  { name: "Video & Animation", description: "Video editing, motion graphics, and production", icon: "🎬", workMode: "remote" as const },
  { name: "Translation & Localization", description: "Document translation and software localization", icon: "🌐", workMode: "remote" as const },
];

// DEV ONLY — override via env vars in production
const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL ?? "admin@Alibabs.dev";
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? "Admin1234!";
const CURATOR_EMAIL =
  process.env.SEED_CURATOR_EMAIL ?? "curator@Alibabs.dev";
const CURATOR_PASSWORD = process.env.SEED_CURATOR_PASSWORD ?? "Curator1234!";

async function seed() {
  const [adminHash, curatorHash] = await Promise.all([
    hash(ADMIN_PASSWORD),
    hash(CURATOR_PASSWORD),
  ]);

  await db.$transaction([
    db.category.createMany({ data: [...tradesCategories, ...remoteCategories], skipDuplicates: true }),
    db.user.upsert({
      where: { email: ADMIN_EMAIL },
      update: {},
      create: {
        email: ADMIN_EMAIL,
        password: adminHash,
        firstName: "Admin",
        lastName: "User",
        role: "admin",
        verified: true,
      },
    }),
    db.user.upsert({
      where: { email: CURATOR_EMAIL },
      update: {},
      create: {
        email: CURATOR_EMAIL,
        password: curatorHash,
        firstName: "Curator",
        lastName: "User",
        role: "curator",
        verified: true,
      },
    }),
  ]);

  console.log("✅ Seeded categories (trades + remote), admin, and curator.");
  console.log(`   Admin:   ${ADMIN_EMAIL}`);
  console.log(`   Curator: ${CURATOR_EMAIL}`);
}

const reset = process.argv.includes("--reset");

async function main() {
  if (reset) {
    await db.$transaction([
      db.worker.deleteMany(),
      db.user.deleteMany(),
      db.category.deleteMany(),
      db.location.deleteMany(),
    ]);
    console.log("🗑️  Cleared all data.");
  }
  await seed();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
