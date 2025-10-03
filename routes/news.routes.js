const express = require('express');
const router = express.Router();
const newsController = require('../controllers/news.controller');
const { authenticateToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/news', newsController.fetchNews);
router.get('/top-headlines', newsController.fetchTopHeadlines);

// Protected routes for managing news with image upload
router.post('/news', authenticateToken, upload.single('imageFile'), newsController.createNews);
router.put('/news/:id', authenticateToken, upload.single('imageFile'), newsController.updateNews);
router.get('/news/:id', newsController.getNewsById);
router.delete('/news/:id', authenticateToken, newsController.deleteNews);

module.exports = router;
