const db = require('../models');

exports.fetchNews = async (req, res) => {
  try {
    const query = req.query.q || '';
    const category = req.query.category || '';
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    let whereClause = {};

    if (query) {
      whereClause = {
        [db.Sequelize.Op.or]: [
          { title: { [db.Sequelize.Op.iLike]: `%${query}%` } },
          { description: { [db.Sequelize.Op.iLike]: `%${query}%` } }
        ]
      };
    }

    if (category && category !== 'all') {
      whereClause.category = category;
    }

    const { count, rows } = await db.News.findAndCountAll({
      where: whereClause,
      order: [['publishedAt', 'DESC']],
      limit: limit,
      offset: offset
    });

    const articles = rows.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description,
      url: item.url,
      image: item.image,
      publishedAt: item.publishedAt,
      source: { name: item.source },
      category: item.category
    }));

    res.json({
      status: 'ok',
      articles: articles,
      totalResults: count,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      limit: limit
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.fetchTopHeadlines = async (req, res) => {
  try {
    const topHeadlines = await db.News.findAll({
      limit: 3,
      order: [['publishedAt', 'DESC']]
    });

    const articles = topHeadlines.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description,
      url: item.url,
      image: item.image,
      publishedAt: item.publishedAt,
      source: { name: item.source }
    }));

    res.json({
      status: 'ok',
      articles: articles,
      totalResults: articles.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.fetchRecentNews = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 3;

    const recentNews = await db.News.findAll({
      limit: limit,
      order: [['publishedAt', 'DESC']]
    });

    const articles = recentNews.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description,
      url: item.url,
      image: item.image,
      publishedAt: item.publishedAt,
      source: { name: item.source },
      category: item.category
    }));

    res.json({
      status: 'ok',
      articles: articles,
      totalResults: articles.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createNews = async (req, res) => {
  try {
    const { title, description, url, image, source, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    let imagePath = image;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    const news = await db.News.create({
      title,
      description,
      url,
      image: imagePath,
      source: source || 'ITQON News',
      category: category || 'umum'
    });

    res.status(201).json({
      message: 'News created successfully',
      news: {
        id: news.id,
        title: news.title,
        description: news.description,
        url: news.url,
        image: news.image,
        publishedAt: news.publishedAt,
        source: { name: news.source },
        category: news.category
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateNews = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, url, image, source, category } = req.body;

    const news = await db.News.findByPk(id);
    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }

    let imagePath = image || news.image;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    await news.update({
      title: title || news.title,
      description: description || news.description,
      url: url || news.url,
      image: imagePath,
      source: source || news.source,
      category: category || news.category
    });

    res.json({
      message: 'News updated successfully',
      news: {
        id: news.id,
        title: news.title,
        description: news.description,
        url: news.url,
        image: news.image,
        publishedAt: news.publishedAt,
        source: { name: news.source },
        category: news.category
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getNewsById = async (req, res) => {
  try {
    const { id } = req.params;

    const news = await db.News.findByPk(id);
    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }

    res.json({
      id: news.id,
      title: news.title,
      description: news.description,
      url: news.url,
      image: news.image,
      publishedAt: news.publishedAt,
      source: { name: news.source },
      category: news.category
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteNews = async (req, res) => {
  try {
    const { id } = req.params;

    const news = await db.News.findByPk(id);
    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }

    await news.destroy();

    res.json({ message: 'News deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
