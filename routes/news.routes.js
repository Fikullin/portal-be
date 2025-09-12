const express = require('express');
const router = express.Router();
const newsController = require('../controllers/news.controller');

router.get('/news', newsController.fetchNews);
router.get('/top-headlines', newsController.fetchTopHeadlines);

module.exports = router;
