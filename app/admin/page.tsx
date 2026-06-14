import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import DashboardClient from "@/components/admin/DashboardClient";

export const metadata = {
  title: "Admin Dashboard | TrustView Security",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminDashboardPage() {
  // 1. Verify User Authentication Session
  const session = await auth();
  
  if (!session) {
    redirect("/admin/login");
  }

  let inquiries: any[] = [];
  let products: any[] = [];
  let categories: any[] = [];

  try {
    // 2. Fetch Dashboard metrics
    inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
    });

    products = await prisma.product.findMany({
      select: {
        id: true,
        name: true,
        price: true,
        category: {
          select: {
            name: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    categories = await prisma.category.findMany({
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            products: true,
          },
        },
      },
      orderBy: { name: "asc" },
    });
  } catch (error) {
    console.log("Database connection failed. Serving empty admin dashboard metrics.");
    // Suppress errors and render empty states during static build compilation
  }

  return (
    <DashboardClient
      inquiries={inquiries}
      products={products}
      categories={categories}
    />
  );
}
