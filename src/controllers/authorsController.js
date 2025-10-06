const db = require('../../db');

class AuthorsController {
  async getAuthors(req, res) {
    try {
      const authors = await db.query(`
      SELECT full_name, email, id FROM authors
      ORDER BY id;`);
      res.json(authors.rows);
    } catch (error) {
      console.log(error);
    }
  }
  async getAuthorById(req, res) {
    try {
      const {
        params: { id },
      } = req;
      const author = await db.query(
        `
        SELECT full_name, email, authors.id, nat.title as nationality
        FROM authors
        JOIN nationalities as nat
        ON authors.nationality_id = nat.id
        WHERE authors.id=$1`,
        [id]
      );
      if (author.rows.length > 0) {
        res.json(author.rows[0]);
      } else {
        res.status(404);
        res.send('Author is not found');
      }
    } catch (error) {
      console.log(error);
    }
  }
  async createAuthor(req, res) {
    try {
      const { full_name, email, nationality } = req.body;
      const newAuthor = await db.query(
        `
        INSERT INTO authors (full_name, email, nationality_id)
        VALUES 
        ($1, $2, (SELECT id 
        FROM nationalities
         WHERE description=$3))
         RETURNING *`,
        [full_name, email, nationality]
      );
      res.json(newAuthor.rows[0]);
    } catch (error) {
      console.log(error);
    }
  }
  async updateAuthor(req, res) {
    try {
      const { full_name, email, nationality, id } = req.body;
      const updatedAuthor = await db.query(
        `
        UPDATE authors SET full_name=$1, email=$2, nationality_id=(
        SELECT id 
        FROM nationalities 
        WHERE description=$3)
        WHERE id=$4
        RETURNING *`,
        [full_name, email, nationality, id]
      );
      if (updatedAuthor.rows.length > 0) {
        res.json(updatedAuthor.rows[0]);
      } else {
        res.status(404);
        res.send('Author is not found');
      }
    } catch (error) {
      console.log(error);
    }
  }
  async deleteAuthor(req, res) {
    try {
      const {
        params: { id },
      } = req;
      const delAuthor = await db.query(
        `
        DELETE from authors
        WHERE id=$1
        RETURNING *; `,
        [id]
      );
      if (delAuthor.rows.length > 0) {
        res.json(delAuthor.rows[0]);
      } else {
        res.status(404);
        res.send('Author is not found');
      }
    } catch (error) {
      console.log(error)
    }
  }
}

module.exports = new AuthorsController();
