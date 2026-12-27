type BlogPageProps = { params: Promise<{ category: string; slug: string }> };

export default async function BlogPage({ params }: BlogPageProps) {
  const { category, slug } = await params;
  return (
    <main>
      <h1>Blog Details</h1>
      <p>Category: {category}</p>
      <p>Slug: {slug}</p>
    </main>
  );
}
