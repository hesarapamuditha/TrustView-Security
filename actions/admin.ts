"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 1. Inquiry Actions
export async function updateInquiryStatus(id: string, status: string) {
  try {
    await prisma.inquiry.update({
      where: { id },
      data: { status },
    });
    revalidatePath("/admin");
    return { success: true, message: "Inquiry status updated successfully." };
  } catch (error) {
    console.error("Failed to update inquiry status:", error);
    return { success: false, message: "Failed to update inquiry status." };
  }
}

export async function deleteInquiry(id: string) {
  try {
    await prisma.inquiry.delete({
      where: { id },
    });
    revalidatePath("/admin");
    return { success: true, message: "Inquiry deleted successfully." };
  } catch (error) {
    console.error("Failed to delete inquiry:", error);
    return { success: false, message: "Failed to delete inquiry." };
  }
}

// 2. Product Actions
export async function createProduct(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const price = parseFloat(formData.get("price") as string);
    const categoryId = formData.get("categoryId") as string;
    const featured = formData.get("featured") === "true";
    const specsString = formData.get("specs") as string;
    
    // Parse comma separated specs
    const specs = specsString
      ? specsString.split(",").map((s) => s.trim()).filter((s) => s.length > 0)
      : [];

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    await prisma.product.create({
      data: {
        name,
        slug,
        description,
        price,
        categoryId,
        specs,
        featured,
      },
    });

    revalidatePath("/admin");
    revalidatePath("/shop");
    return { success: true, message: "Product created successfully." };
  } catch (error) {
    console.error("Failed to create product:", error);
    return { success: false, message: "Failed to create product." };
  }
}

export async function deleteProduct(id: string) {
  try {
    await prisma.product.delete({
      where: { id },
    });
    revalidatePath("/admin");
    revalidatePath("/shop");
    return { success: true, message: "Product deleted successfully." };
  } catch (error) {
    console.error("Failed to delete product:", error);
    return { success: false, message: "Failed to delete product." };
  }
}

// 3. Category Actions
export async function createCategory(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    await prisma.category.create({
      data: {
        name,
        slug,
      },
    });

    revalidatePath("/admin");
    revalidatePath("/shop");
    return { success: true, message: "Category created successfully." };
  } catch (error) {
    console.error("Failed to create category:", error);
    return { success: false, message: "Failed to create category." };
  }
}
