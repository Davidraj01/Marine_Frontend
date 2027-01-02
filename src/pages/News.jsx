import { useEffect, useState } from "react";
import axios from "axios";
import SEO from "../components/SEO";
import { MBCT_API_BASE } from "../utils/contants";

const SITE_URL = "https://www.marinebiodiversityconservation.com";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function News() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    axios
      .get(`${MBCT_API_BASE}/api/public/news`)
      .then((res) => {
        if (!active) return;
        const items = Array.isArray(res.data?.items) ? res.data.items : [];
        setPosts(items);
      })
      .catch(() => {
        if (active) setError("Could not load the news. Please try again later.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const newsSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/news#webpage`,
    url: `${SITE_URL}/news`,
    name: "MBCT News — Marine Biodiversity Conservation Trust",
    description:
      "Latest news and research findings from the Marine Biodiversity Conservation Trust (MBCT).",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/news#news-${post.id}`,
        name: post.title,
      })),
    },
  };

  return (
    <>
      <SEO
        title="News — Marine Biodiversity Conservation Trust"
        description="Read the latest news and research findings from the Marine Biodiversity Conservation Trust (MBCT) on marine biodiversity, ocean conservation and coastal ecosystems."
        canonical={`${SITE_URL}/news`}
        schema={newsSchema}
      />

      <main className="min-h-screen bg-gradient-to-b from-[#00121a] via-[#002b3a] to-[#00121a] text-sky-100">
        <section className="max-w-5xl mx-auto px-6 pt-14 pb-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-cyan-300 mb-3">
            Marine Biodiversity Conservation Trust
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            MBCT News
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm md:text-base text-cyan-100">
            News and research findings from our work on marine biodiversity,
            ocean conservation and coastal ecosystems.
          </p>
        </section>

        <section className="max-w-4xl mx-auto px-6 pb-16">
          {loading && (
            <div className="flex items-center justify-center py-16 text-lg text-cyan-200">
              🌊 Loading news...
            </div>
          )}

          {!loading && error && (
            <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-6 text-center text-red-200">
              {error}
            </div>
          )}

          {!loading && !error && posts.length === 0 && (
            <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center text-cyan-100">
              <p className="text-lg font-semibold text-white">No news yet</p>
              <p className="mt-2 text-sm text-cyan-200">
                New stories from the Trust will appear here soon.
              </p>
            </div>
          )}

          {!loading && !error && posts.length > 0 && (
            <div className="space-y-8">
              {posts.map((post) => (
                <article
                  id={`news-${post.id}`}
                  key={post.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 shadow-lg backdrop-blur-sm"
                >
                  {post.publishedAt && (
                    <time
                      dateTime={post.publishedAt}
                      className="text-xs uppercase tracking-wider text-cyan-300"
                    >
                      {formatDate(post.publishedAt)}
                    </time>
                  )}
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    {post.title}
                  </h2>
                  {post.summary && (
                    <p className="mt-3 text-base font-medium text-cyan-100">
                      {post.summary}
                    </p>
                  )}
                  <div className="mt-4 space-y-4 text-sm md:text-base leading-relaxed text-cyan-50/90">
                    {String(post.body || "")
                      .split(/\n\s*\n/)
                      .map((paragraph) => paragraph.trim())
                      .filter(Boolean)
                      .map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
