// Static news data
const staticNews = [
  {
    title: "Berita Terbaru Indonesia Hari Ini",
    description: "Update terkini tentang perkembangan terbaru di Indonesia dan dunia internasional.",
    url: "#",
    image: "https://via.placeholder.com/400x200?text=Berita+1",
    publishedAt: new Date().toISOString(),
    source: { name: "ITQON News" }
  },
  {
    title: "Teknologi AI Berkembang Pesat",
    description: "Perkembangan kecerdasan buatan yang mengubah berbagai aspek kehidupan manusia.",
    url: "#",
    image: "https://via.placeholder.com/400x200?text=Berita+2",
    publishedAt: new Date().toISOString(),
    source: { name: "ITQON News" }
  },
  {
    title: "Olahraga Nasional Meningkat",
    description: "Prestasi atlet Indonesia di berbagai cabang olahraga internasional.",
    url: "#",
    image: "https://via.placeholder.com/400x200?text=Berita+3",
    publishedAt: new Date().toISOString(),
    source: { name: "ITQON News" }
  },
  {
    title: "Ekonomi Digital Indonesia",
    description: "Transformasi ekonomi melalui platform digital dan e-commerce.",
    url: "#",
    image: "https://via.placeholder.com/400x200?text=Berita+4",
    publishedAt: new Date().toISOString(),
    source: { name: "ITQON News" }
  },
  {
    title: "Pendidikan di Era Digital",
    description: "Inovasi dalam sistem pendidikan dengan teknologi modern.",
    url: "#",
    image: "https://via.placeholder.com/400x200?text=Berita+5",
    publishedAt: new Date().toISOString(),
    source: { name: "ITQON News" }
  },
  {
    title: "Lingkungan dan Keberlanjutan",
    description: "Upaya pelestarian lingkungan dan energi terbarukan di Indonesia.",
    url: "#",
    image: "https://via.placeholder.com/400x200?text=Berita+6",
    publishedAt: new Date().toISOString(),
    source: { name: "ITQON News" }
  }
];

exports.fetchNews = async (req, res) => {
  try {
    const query = req.query.q || '';
    let filteredNews = staticNews;

    if (query) {
      filteredNews = staticNews.filter(article =>
        article.title.toLowerCase().includes(query.toLowerCase()) ||
        article.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    res.json({
      status: 'ok',
      articles: filteredNews,
      totalResults: filteredNews.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.fetchTopHeadlines = async (req, res) => {
  try {
    // Return first 3 articles as top headlines
    const topHeadlines = staticNews.slice(0, 3);

    res.json({
      status: 'ok',
      articles: topHeadlines,
      totalResults: topHeadlines.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
