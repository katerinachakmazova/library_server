const db = require('../../db');

class BooksController {
  async getBooks(req, res) {
    try {
      const books = await db.query(`
      SELECT title, description, id 
      FROM books
      ORDER BY id;`);
      res.json(books.rows);
    } catch (error) {
      console.log(error);
    }
  }
  async getBookById(req, res) {
    try {
      const {
        params: { id },
      } = req;
      const book = await db.query(
        `
        SELECT books.title, books.description, image,books.id, gen.title as genre, shel.title as shelf
        FROM books
        JOIN genres as gen
        ON gen.id=books.genre_id
        JOIN shelves as shel
        ON shel.id=books.shelf_id
        WHERE books.id=$1`,
        [id]
      );
      if (book.rows.length > 0) {
        res.json(book.rows[0]);
      } else {
        res.status(404);
        res.send('Book is not found');
      }
    } catch (error) {
      console.log(error);
    }
  }
  async createBook(req, res) {
    try {
      const { title, description,genre, shelf} = req.body;
      const newBook = await db.query(
        `
        INSERT INTO books (title, description,genre_id, shelf_id)
        VALUES 
        ($1, $2, (SELECT id FROM genres WHERE title=$3), (SELECT id FROM shelves WHERE title=$4))
         RETURNING *`,
        [title, description,genre, shelf]
      );
      res.json(newBook.rows[0]);
    } catch (error) {
      console.log(error);
    }
  }
  async updateBook(req, res) {
    try {
      const {title, description,genre, shelf, id} = req.body;
      const updatedBook = await db.query(
        `
        UPDATE books SET title=$1, description=$2, 
        genre_id=(SELECT id FROM genres WHERE title=$3), 
        shelf_id=(SELECT id FROM shelves WHERE title=$4)
        WHERE id=$5
        RETURNING *`,
        [title, description,genre, shelf, id]
      );
      if (updatedBook.rows.length > 0) {
        res.json(updatedBook.rows[0]);
      } else {
        res.status(404);
        res.send('Book is not found');
      }
    } catch (error) {
      console.log(error);
    }
  }
  async deleteBook(req, res) {
    try {
      const {
        params: { id },
      } = req;
      const delBook = await db.query(
        `
        DELETE from books
        WHERE id=$1
        RETURNING *; `,
        [id]
      );
      if (delBook.rows.length > 0) {
        res.json(delBook.rows[0]);
      } else {
        res.status(404);
        res.send('Book is not found');
      }
    } catch (error) {
      console.log(error)
    }
  }
}

module.exports = new BooksController();
