import { PrismaClient, Role, UserStatus } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting GOV-ORDER AI Database Seed...");

  // 1. Seed Government Departments
  const departments = [
    {
      code: "DEP-PERS",
      name: "Department of Personnel & Training",
      description: "Personnel policies, civil service regulations, administrative reforms",
      contactEmail: "dopt@gov.in",
      contactPhone: "+91-11-23092475",
      websiteUrl: "https://dopt.gov.in"
    },
    {
      code: "DEP-FIN",
      name: "Department of Financial Services",
      description: "Financial regulations, banking circulars, pension schemes",
      contactEmail: "dfs@nic.in",
      contactPhone: "+91-11-23748721",
      websiteUrl: "https://financialservices.gov.in"
    },
    {
      code: "DEP-MEITY",
      name: "Ministry of Electronics and Information Technology",
      description: "Digital India initiatives, cybersecurity guidelines, e-governance standards",
      contactEmail: "meity@gov.in",
      contactPhone: "+91-11-24360199",
      websiteUrl: "https://meity.gov.in"
    },
    {
      code: "DEP-MHA",
      name: "Ministry of Home Affairs",
      description: "Internal security, disaster management guidelines, border notifications",
      contactEmail: "mha@nic.in",
      contactPhone: "+91-11-23092011",
      websiteUrl: "https://mha.gov.in"
    },
    {
      code: "DEP-MHRD",
      name: "Ministry of Education",
      description: "Higher education policies, scholarship notifications, national curricular mandates",
      contactEmail: "education@gov.in",
      contactPhone: "+91-11-23782290",
      websiteUrl: "https://education.gov.in"
    }
  ];

  for (const dep of departments) {
    await prisma.department.upsert({
      where: { code: dep.code },
      update: {},
      create: dep
    });
  }
  console.log(`✅ Seeded ${departments.length} Government Departments.`);

  // 2. Seed Document Categories
  const categories = [
    { name: "Executive Orders", code: "CAT-ORD", description: "Directives from administrative heads with immediate legal authority", icon: "FileText" },
    { name: "Official Circulars", code: "CAT-CIR", description: "Internal instructions and procedural clarifications for departmental officers", icon: "Bell" },
    { name: "Public Notifications", code: "CAT-NOTIF", description: "General public announcements, scheme guidelines, and regulations", icon: "Megaphone" },
    { name: "Gazette Notifications", code: "CAT-GAZ", description: "Statutory orders and constitutional amendments published officially", icon: "Scroll" },
    { name: "Policy Directives", code: "CAT-POL", description: "National strategic frameworks and long-term governance blueprints", icon: "Shield" }
  ];

  for (const cat of categories) {
    await prisma.documentCategory.upsert({
      where: { code: cat.code },
      update: {},
      create: cat
    });
  }
  console.log(`✅ Seeded ${categories.length} Document Categories.`);

  // 3. Seed Users for each of the 5 roles (development credentials)
  const defaultPasswordHash = await bcrypt.hash("GovOrder@2026", 10);
  const meityDept = await prisma.department.findUnique({ where: { code: "DEP-MEITY" } });

  const seedUsers = [
    {
      email: "superadmin@govorder.gov.in",
      name: "Sanjay Verma (IAS)",
      role: Role.SUPER_ADMIN,
      phone: "+91-9811122334",
      status: UserStatus.ACTIVE,
      languagePreference: "en"
    },
    {
      email: "deptadmin@govorder.gov.in",
      name: "Dr. Ananya Sharma",
      role: Role.DEPARTMENT_ADMIN,
      departmentId: meityDept?.id,
      phone: "+91-9822233445",
      status: UserStatus.ACTIVE,
      languagePreference: "hi"
    },
    {
      email: "officer@govorder.gov.in",
      name: "Rajesh Kumar (Director)",
      role: Role.OFFICER,
      departmentId: meityDept?.id,
      phone: "+91-9833344556",
      status: UserStatus.ACTIVE,
      languagePreference: "en"
    },
    {
      email: "translator@govorder.gov.in",
      name: "Harpreet Singh (Official Linguist)",
      role: Role.TRANSLATOR,
      departmentId: meityDept?.id,
      phone: "+91-9844455667",
      status: UserStatus.ACTIVE,
      languagePreference: "pa"
    },
    {
      email: "citizen@govorder.gov.in",
      name: "Pooja Patel",
      role: Role.CITIZEN,
      phone: "+91-9855566778",
      status: UserStatus.ACTIVE,
      languagePreference: "gu"
    }
  ];

  for (const u of seedUsers) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        email: u.email,
        name: u.name,
        passwordHash: defaultPasswordHash,
        role: u.role,
        departmentId: u.departmentId,
        phone: u.phone,
        status: u.status,
        languagePreference: u.languagePreference,
        emailVerified: new Date()
      }
    });
  }
  console.log(`✅ Seeded ${seedUsers.length} role-based demonstration accounts.`);

  console.log("🚀 GOV-ORDER AI Database Seed Completed Successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
