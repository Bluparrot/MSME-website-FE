import NewsHero from "../components/news/NewsHero";
import NewsList from "../components/news/NewsList";
import newsData from "../data/NewsData";

function NewsPage() {
  return (
    <>
      <NewsHero />
      <NewsList news={newsData} />
      <section className="news-page-subscribe">
        <div className="container news-page-subscribe-content">
          <h2>Stay Updated</h2>
          <p>
            Subscribe for new notifications, event announcements, and program
            updates directly in your inbox.
          </p>
          <form
            className="news-page-subscribe-form"
            onSubmit={(event) => event.preventDefault()}
          >
            <input type="email"/>
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}

export default NewsPage;
