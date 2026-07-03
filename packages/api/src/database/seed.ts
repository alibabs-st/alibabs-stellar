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
      create: { email: ADMIN_EMAIL, password: adminHash, firstName: "Admin", lastName: "User", role: "admin", verified: true },
    }),
    db.user.upsert({
      where: { email: CURATOR_EMAIL },
      update: {},
      create: { email: CURATOR_EMAIL, password: curatorHash, firstName: "Curator", lastName: "User", role: "curator", verified: true },
    }),
  ]);

  // Seed sample workers so the listing page isn't empty
  const plumber = await db.category.findFirst({ where: { name: "Plumber" } })
  const electrician = await db.category.findFirst({ where: { name: "Electrician" } })
  const carpenter = await db.category.findFirst({ where: { name: "Carpenter" } })
  const dev = await db.category.findFirst({ where: { name: "Software Development" } })

  const sampleWorkers = [
    {
      name: "Chidi Okonkwo",
      bio: "Certified plumber with 8 years experience in Lagos. Specialize in pipe installations, borehole repairs, and emergency plumbing. Over 200 jobs completed.",
      hourlyRate: 3500,
      categoryId: plumber?.id,
      city: "Lagos", country: "Nigeria",
      avatar: "https://api.dicebear.com/7.x/personas/svg?seed=ChidiOkonkwo&backgroundColor=b6e3f4",
      phone: "+234 801 234 5678",
    },
    {
      name: "Emeka Nwosu",
      bio: "Master electrician based in Abuja. Residential and commercial wiring, solar panel installation, generator maintenance. Licensed and insured.",
      hourlyRate: 4000,
      categoryId: electrician?.id,
      city: "Abuja", country: "Nigeria",
      avatar: "https://api.dicebear.com/7.x/personas/svg?seed=EmekaNwosu&backgroundColor=c0aede",
      phone: "+234 802 345 6789",
    },
    {
      name: "Fatima Aliyu",
      bio: "Skilled carpenter from Kano. Custom furniture, kitchen cabinets, wardrobes, and office interiors. 6 years in the trade, known for clean finishes.",
      hourlyRate: 3000,
      categoryId: carpenter?.id,
      city: "Kano", country: "Nigeria",
      avatar: "https://api.dicebear.com/7.x/personas/svg?seed=FatimaAliyu&backgroundColor=ffd5dc",
      phone: "+234 803 456 7890",
    },
    {
      name: "Tunde Adeyemi",
      bio: "Full-stack developer with 5 years building production web apps. React, Node.js, PostgreSQL. Open to short and long-term contracts. Based in Lagos, works remotely.",
      hourlyRate: 8000,
      categoryId: dev?.id,
      city: "Lagos", country: "Nigeria",
      avatar: "https://api.dicebear.com/7.x/personas/svg?seed=TundeAdeyemi&backgroundColor=d1f7c4",
      phone: "+234 804 567 8901",
    },
    {
      name: "Blessing Eze",
      bio: "Plumber serving Port Harcourt and Rivers State. Fast response times, transparent pricing. Specialize in burst pipes, tank installations, and drainage.",
      hourlyRate: 3200,
      categoryId: plumber?.id,
      city: "Port Harcourt", country: "Nigeria",
      avatar: "https://api.dicebear.com/7.x/personas/svg?seed=BlessingEze&backgroundColor=ffd5dc",
      phone: "+234 805 678 9012",
    },
    {
      name: "Segun Balogun",
      bio: "Experienced painter covering Lagos Island and Mainland. Interior, exterior, textured walls, and epoxy floors. Quick turnaround, quality materials only.",
      hourlyRate: 2800,
      categoryId: (await db.category.findFirst({ where: { name: "Painter" } }))?.id,
      city: "Lagos", country: "Nigeria",
      avatar: "https://api.dicebear.com/7.x/personas/svg?seed=SegunBalogun&backgroundColor=b6e3f4",
      phone: "+234 806 789 0123",
    },
    {
      name: "Amara Okafor",
      bio: "UI/UX designer and brand identity specialist. 4 years working with startups across Africa. Figma, Adobe Suite, motion graphics. Fully remote.",
      hourlyRate: 6500,
      categoryId: (await db.category.findFirst({ where: { name: "Design & Creative" } }))?.id,
      city: "Enugu", country: "Nigeria",
      avatar: "https://api.dicebear.com/7.x/personas/svg?seed=AmaraOkafor&backgroundColor=ffd5dc",
      phone: "+234 807 890 1234",
    },
  ]

  for (const w of sampleWorkers) {
    if (!w.categoryId) continue
    const existing = await db.worker.findFirst({ where: { name: w.name } })
    if (existing) continue
    const location = await db.location.create({ data: { city: w.city, country: w.country } })
    await db.worker.create({
      data: {
        name: w.name,
        bio: w.bio,
        hourlyRate: w.hourlyRate,
        categoryId: w.categoryId,
        isActive: true,
        isVerified: true,
        locationId: location.id,
        avatar: w.avatar,
        phone: w.phone,
      },
    })
  }

  // Seed sample jobs
  const admin = await db.user.findFirst({ where: { email: ADMIN_EMAIL } })
  if (admin) {
    const plumberCat = await db.category.findFirst({ where: { name: "Plumber" } })
    const electricCat = await db.category.findFirst({ where: { name: "Electrician" } })
    const devCat = await db.category.findFirst({ where: { name: "Software Development" } })
    const designCat = await db.category.findFirst({ where: { name: "Design & Creative" } })

    const sampleJobs = [
      { title: "Fix burst pipe in kitchen", description: "Need an experienced plumber urgently. Pipe burst under the kitchen sink, water damage spreading. Must be available today in Lekki, Lagos.", budget: 15000, categoryId: plumberCat?.id, urgency: "urgent" as const, skills: ["plumbing", "pipe repair"] },
      { title: "Install solar inverter and batteries", description: "Looking for a certified electrician to install a 5KVA solar inverter with 4 batteries in Abuja. Supply not included, labour only.", budget: 45000, categoryId: electricCat?.id, urgency: "normal" as const, skills: ["solar", "electrical", "inverter"] },
      { title: "Build custom wardrobe for master bedroom", description: "Need a skilled carpenter to build a floor-to-ceiling wardrobe in Ikeja. Dimensions: 3m wide x 2.4m tall. Materials provided.", budget: 60000, categoryId: (await db.category.findFirst({ where: { name: "Carpenter" } }))?.id, urgency: "normal" as const, skills: ["carpentry", "furniture"] },
      { title: "React developer for fintech dashboard", description: "We need a React developer to build a dashboard for our Stellar-based payment platform. 2-3 week contract, remote. Must know TypeScript.", budget: 200000, categoryId: devCat?.id, urgency: "normal" as const, skills: ["React", "TypeScript", "Stellar"] },
      { title: "Logo and brand identity for new startup", description: "Early-stage startup looking for a designer to create a full brand identity — logo, colours, typography, and business card design.", budget: 80000, categoryId: designCat?.id, urgency: "low" as const, skills: ["branding", "logo design", "Figma"] },
    ]

    for (const j of sampleJobs) {
      if (!j.categoryId) continue
      const existing = await db.job.findFirst({ where: { title: j.title } })
      if (existing) continue
      await db.job.create({
        data: {
          title: j.title,
          description: j.description,
          budget: j.budget,
          categoryId: j.categoryId,
          postedById: admin.id,
          urgency: j.urgency,
          skills: j.skills,
          status: "open",
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      })
    }
  }

  console.log("✅ Seeded categories (trades + remote), admin, curator, sample workers, and jobs.");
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
