import express from 'express';

import { getAllBooks, getBook, createBooks, updateBook, deleteBook } from "../controllers/booksController.js";


const router = express.Router();

router.get('/', getAllBooks);
router.post('/', createBooks);
router.get('/:id', getBook);
router.put('/:id', updateBook);
router.delete('/:id', deleteBook);

export default router;