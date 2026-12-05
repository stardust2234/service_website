import { Link, useParams } from "react-router-dom";
import { marked } from "marked";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookingButton } from "@/components/BookingButton";
import PageMetadata from "@/components/PageMetadata";
import { articles } from "@/config/articles";

const relatedArticleSlugs: Record<string, string[]> = {
  "business-admin-tasks-to-delegate": ["what-to-delegate-first", "how-to-organise-business-receipts", "how-to-chase-unpaid-invoices"],
  "bookkeeper-vs-accountant": ["diy-bookkeeping-sole-traders", "how-to-organise-business-receipts", "how-to-chase-unpaid-invoices"],
  "how-to-chase-unpaid-invoices": ["business-admin-tasks-to-delegate", "bookkeeper-vs-accountant", "what-to-delegate-first"],
  "do-i-need-a-virtual-assistant": ["virtual-assistant-cost-uk", "business-admin-tasks-to-delegate", "what-to-delegate-first"],
  "diy-bookkeeping-sole-traders": ["how-to-organise-business-receipts", "bookkeeper-vs-accountant", "how-to-chase-unpaid-invoices"],
  "virtual-assistant-cost-uk": ["do-i-need-a-virtual-assistant", "what-to-delegate-first", "business-admin-tasks-to-delegate"],
  "what-to-delegate-first": ["business-admin-tasks-to-delegate", "do-i-need-a-virtual-assistant", "diy-bookkeeping-sole-traders"],
  "how-to-organise-business-receipts": ["diy-bookkeeping-sole-traders", "bookkeeper-vs-accountant", "business-admin-tasks-to-delegate"],
};

const formatArticleDate = (date?: string) => {
  if (!date) return null;

  const parsedDate = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsedDate.getTime())) return date;

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
};

const Article = () => {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <PageMetadata title="Article not found | Propel Up" description="The requested article could not be found." path={`/articles/${slug ?? ""}`} robots="noindex,follow" />
        <Navbar />
        <main className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-4xl font-bold text-foreground">Article not found</h1>
          <Link className="mt-8 inline-flex text-primary hover:underline" to="/articles">Back to articles</Link>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedArticles = (relatedArticleSlugs[article.slug] ?? [])
    .map((relatedSlug) => articles.find((item) => item.slug === relatedSlug))
    .filter((relatedArticle): relatedArticle is typeof article => Boolean(relatedArticle));

  return (
    <div className="min-h-screen bg-background">
      <PageMetadata
        title={`${article.title} | Propel Up`}
        description={article.description}
        path={`/articles/${article.slug}`}
        type="article"
        publishedTime={article.publishedDate}
        modifiedTime={article.updatedDate}
      />
      <Navbar />
      <main className="pt-28 pb-24">
        <article className="container mx-auto max-w-4xl px-4 md:px-6">
          <Link className="text-sm text-muted-foreground transition-colors hover:text-foreground" to="/articles">
            ← All articles
          </Link>
          <header className="mb-12 mt-10 border-b border-border pb-10">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary">Article {article.number}</p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">{article.title}</h1>
            {(article.publishedDate || article.updatedDate) && (
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                {article.publishedDate && <time dateTime={article.publishedDate}>Published {formatArticleDate(article.publishedDate)}</time>}
                {article.updatedDate && <time dateTime={article.updatedDate}>Updated {formatArticleDate(article.updatedDate)}</time>}
              </div>
            )}
          </header>
           <div className="article-content" dangerouslySetInnerHTML={{ __html: marked.parse(article.content) }} />
          <div className="mt-16 border-t border-border pt-8">
            <p className="mb-5 text-muted-foreground">Need a hand with the admin behind your business?</p>
            <div className="flex flex-wrap items-center gap-4">
              <BookingButton label="Book a free introduction" />
              <Link className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline" to="/tools">
                Try the Admin calculator <span className="ml-1" aria-hidden="true"></span>
              </Link>
               {article.disclaimer && (
            <p className="mt-6 text-sm italic text-muted-foreground">
              {article.disclaimer}
            </p>
          )}
            </div>
          </div>
          {relatedArticles.length > 0 && (
            <section className="mt-16 border-t border-border pt-10" aria-labelledby="related-articles-heading">
              <h2 id="related-articles-heading" className="text-2xl font-semibold tracking-tight text-foreground">
                You may also find useful
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {relatedArticles.map((relatedArticle) => (
                  <Link
                    key={relatedArticle.slug}
                    to={`/articles/${relatedArticle.slug}`}
                    className="group rounded-lg border border-border p-5 transition-colors hover:border-primary"
                  >
                    <p className="text-xs font-medium uppercase tracking-wider text-primary">Article {relatedArticle.number}</p>
                    <h3 className="mt-2 font-semibold text-foreground group-hover:text-primary">{relatedArticle.title}</h3>
                    <span className="mt-4 inline-block text-sm font-medium text-muted-foreground group-hover:text-primary">
                      Read article →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default Article;
