import { db } from "../database.js";

export function newBlogPost(
    post_id,
    post_datetime,
    post_user_id,
    post_title,
    post_content
  ) {
    return {
      post_id,
      post_datetime,
      post_user_id,
      post_title,
      post_content
    }
  }

  export async function create(post) {
    return db
      .query(
        `
          INSERT INTO blog_post (
            post_id,
            post_datetime,
            post_user_id,
            post_title,
            post_content
          ) 
          VALUES (?, ?, ?, ?, ?)
      `,
        [
            post.post_id,
            post.post_datetime,
            post.post_user_id,
            post.post_title,
            post.post_content
        ]
      )
      .then(([result]) => {
        return { ...post, id: result.insertId };
      });
  }

  export async function getAll() {
    // Execute a SQL query to select all bookings from the 'bookings' table
    // Use destructuring to extract the first element (results array) from the array returned by db.query
    const [allPostResults] = await db.query("SELECT * FROM blog_post ORDER BY post_datetime DESC");
    console.log(allPostResults);
    return allPostResults.map((postResult) =>
      newBlogPost(
        postResult.post_id,
        postResult.post_datetime,
        postResult.post_user_id,
        postResult.post_title,
        postResult.post_content
      )
    );
  }

  export async function getByID(post_id) {
    const [allPostResults] = await db.query(
      `SELECT * from blog_post WHERE post_id = ?`,
      post_id
    );
  
    if (allPostResults.length > 0) {
      const postResult = allPostResults[0];
  
      return Promise.resolve(
        newBlogPost(
          postResult.post_id,
          postResult.post_datetime,
          postResult.post_user_id,
          postResult.post_title,
          postResult.post_content
        )
      );
    } else {
      return Promise.reject("No results found");
    }
  }


  export async function deleteByID(post_id) {
    return db.query("DELETE FROM blog_post WHERE post_id = ?", post_id);
  }