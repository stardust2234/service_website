import {
  articleRequiredFields,
  missingFields,
  parseFrontmatter,
} from "./frontmatter.mjs";

type ArticleFrontmatter = {
  number: string;
  title: string;
  description: string;
  slug: string;
  published: boolean;
  publishedDate?: string;
  updatedDate?: string;
  category: string;
  disclaimer?: string;
};

export type Article = ArticleFrontmatter & {
  content: string;
};

const articleFiles = import.meta.glob("../content/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

function normalizeArticleDate(value: string | undefined, field: string) {
  if (!value) return undefined;

  const trimmedValue = value.trim();
  const isoMatch = trimmedValue.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const displayMatch = trimmedValue.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  const isoDate = isoMatch
    ? trimmedValue
    : displayMatch
      ? `${displayMatch[3]}-${displayMatch[2]}-${displayMatch[1]}`
      : undefined;

  if (!isoDate) {
    throw new Error(`Invalid ${field}: expected DD-MM-YYYY or YYYY-MM-DD, received ${value}`);
  }

  const parsedDate = new Date(`${isoDate}T00:00:00Z`);
  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== isoDate
  ) {
    throw new Error(`Invalid ${field}: received ${value}`);
  }

  return isoDate;
}

export const articles: Article[] = Object.entries(articleFiles)
  .map(([, source]) => {
    const { data, content } = parseFrontmatter(source) as {
      data: Partial<ArticleFrontmatter>;
      content: string;
    };
    const publishedDate = normalizeArticleDate(data.publishedDate, "publishedDate");
    const updatedDate = normalizeArticleDate(data.updatedDate, "updatedDate");

    // Draft/placeholder files are not included until all required metadata exists.
    if (data.published !== true) return null;

    const missing = missingFields(
      { ...data, publishedDate },
      articleRequiredFields,
    );
    if (missing.length > 0) {
      throw new Error(`Published article is missing metadata: ${missing.join(", ")}`);
    }

    const article: Article = {
      number: data.number,
      title: data.title,
      description: data.description,
      slug: data.slug,
      published: data.published,
      publishedDate,
      updatedDate,
      category: data.category,
      disclaimer: data.disclaimer || undefined,
      content,
    };

    return article;
  })
  .filter((article): article is Article => article !== null)
  .sort((first, second) => first.number.localeCompare(second.number));
