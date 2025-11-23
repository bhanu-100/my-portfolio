import fs from "fs";
import path from "path";
import matter from "gray-matter";

// This function should run only on the server
export function getAllBlogs() {
  const blogsDir = path.join(process.cwd(), "src", "blogs");

  try {
    // Read all markdown or MDX files
    const files = fs
      .readdirSync(blogsDir)
      .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));

    const blogs = files.map((filename) => {
      const filePath = path.join(blogsDir, filename);
      const fileContent = fs.readFileSync(filePath, "utf-8");

      const { data } = matter(fileContent);

      return {
        title: data.title || "Untitled Post",
        description: data.description || "",
        slug: data.slug || filename.replace(/\.mdx?$/, ""),
        date: data.date ? new Date(data.date).toISOString().split("T")[0] : "1970-01-01",
        tags: Array.isArray(data.tags) ? data.tags : [],
      };
    });

    // Sort blogs by date (newest first)
    return blogs.sort((a, b) => new Date(b.date) - new Date(a.date));

  } catch (error) {
    console.error(`Error reading blogs from ${blogsDir}:`, error);
    return [];
  }
}
