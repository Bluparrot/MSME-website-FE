import NewsCard from "./NewsCard";
import { useMemo, useState } from "react";
import { Tag } from "lucide-react";

function NewsList({ news }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = [
    "All",
    "Partnership",
    "Training",
    "Event",
    "Achievement",
    "Technology",
    "Certification",
    "Export",
  ];

  const filteredNews = useMemo(() => {
    if (activeFilter === "All") {
      return news;
    }

    return news.filter((item) => item.category === activeFilter);
  }, [activeFilter, news]);

  return (
    <section className="news-page-main">

      
      <div className="news-page-filter-bar">
        <div className="container">
          <div className="news-page-toolbar">
            <div className="s">
              <Tag size={14} />
              <span
                style={{
                  fontSize: "12px",      // decrease font size
                  fontWeight: 400,       // normal weight (less bold)
                  marginLeft: "8px",     // spacing between icon/tag and text
                  letterSpacing: "0.5px" // optional: slightly cleaner look
                }}
              >
                Filter by:
              </span>
            </div>

            <div className="news-page-filters">
              {filters.map((label) => (
                <button
                  key={label}
                  type="button"
                  className={`news-page-filter ${
                    activeFilter === label ? "active" : ""
                  }`}
                  onClick={() => setActiveFilter(label)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* NORMAL WIDTH NEWS LIST */}
      <div className="container news-page-list">
        {filteredNews.map((item) => (
          <NewsCard key={item.id} data={item} />
        ))}

        {filteredNews.length === 0 && (
          <p className="news-page-empty">No news items found for this filter.</p>
        )}

        <div className="news-page-load-more">
          <button className="news-page-load-button" type="button">
            Load More News
          </button>
        </div>
      </div>

    </section>
  );
}

export default NewsList;
