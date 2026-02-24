import { Calendar, ArrowRight } from "lucide-react";

function splitDateParts(value) {
  const clean = value.replace(/,/g, "").trim();
  const parts = clean.split(/\s+/);
  const yearToken = parts.find((token) => /\d{4}/.test(token));
  const year = yearToken?.match(/\d{4}/)?.[0] || "----";

  if (parts.length < 2) {
    return { month: "DATE", day: "--", year };
  }

  const startsWithNumber = /^\d/.test(parts[0]);
  if (startsWithNumber) {
    return {
      month: parts[1].toUpperCase(),
      day: parts[0].replace(/[^\d-]/g, ""),
      year,
    };
  }

  const dayToken = parts[1].match(/\d+/)?.[0] || "--";
  return {
    month: parts[0].toUpperCase(),
    day: dayToken,
    year,
  };
}

function NewsCard({ data }) {
  const { title, date, category, summary, highlights } = data;
  const { month, day, year } = splitDateParts(date);
  const categoryClass = category.toLowerCase().replace(/\s+/g, "-");

  return (
    <article className="news-page-card">
      <aside className="news-page-date">
        <span className="news-page-date-icon" aria-hidden="true">
          <Calendar size={10} />
        </span>
        <span className="news-page-date-month">{month}</span>
        <span className="news-page-date-day">{day}</span>
        <span className="news-page-date-year">{year}</span>
      </aside>

      <div className="news-page-content">
        <p className={`news-page-category news-page-category-${categoryClass}`}>
          {category}
        </p>
        <h3>{title}</h3>
        <p className="news-page-summary">{summary}</p>

       <div className="news-page-highlights">
        <p>KEY HIGHLIGHTS</p>
        <ul>
          {highlights.map((point, index) => (
            <li key={`${title}-${index}`} className="highlight-item">
              <ArrowRight size={14} className="highlight-icon" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>


        <button className="news-page-read" type="button">
          Read Full Article <span className="arrow-right-news">
            <ArrowRight size={14} />
            </span>
        </button>
      </div>
    </article>
  );
}

export default NewsCard;
