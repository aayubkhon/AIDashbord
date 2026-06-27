import { OverviewSection } from "@/libs/sections/OverviewSection";
import { getStats } from "@/libs/server/documents.service";

// Stat'lar bazadan o'qiladi, shuning uchun sahifa dinamik.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Baza ko'tarilmagan bo'lsa ham sahifa ochilishi kerak — xatoni yutamiz.
  let stats = { documents: 0, chunks: 0 };
  let dbError = false;

  try {
    stats = await getStats();
  } catch {
    dbError = true;
  }

  return <OverviewSection stats={stats} dbError={dbError} />;
}
