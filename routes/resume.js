const express = require('express')
const router = express.Router()
const resumeController = require('../controllers/resume')

router.get('/', resumeController.getIndex)
router.get('/signup', resumeController.getSignup)
router.post('/signup', resumeController.postSignup)
router.post('/login', resumeController.postLogin)
router.get('/login', resumeController.getLogin)
router.get('/home', resumeController.getHome)

module.exports = router
