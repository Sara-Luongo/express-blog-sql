//import posts from '../data/blogPosts.js'
import connection from '../db.js';


async function index(request, response) {
    try {
        const [rows] = await connection.query(
            'SELECT * FROM posts'
        );
        response.json({
            error: null,
            results: rows
        });
    } catch (error) {
        console.error(error)
        response.status(500)

    };
};

async function show(request, response) {
    const { id } = request.params
    try {
        const query = `
    SELECT *
    FROM posts
    WHERE posts.id=?;
    `
        const [rows] = await connection.execute(query, [id]);
        const posts = rows[0];

        const queryTags = `SELECT *
        FROM post_tag
        join posts
        on post_tag.post_id=posts.id
        WHERE post_tag.post_id= ?`
        const [tags] = await connection.execute(queryTags, [id])
        posts.tags = tags
        response.json({
            error: null,
            results: posts
        });
    } catch (error) {
        console.error(error)
        response.status(500)

    };
}

function create(request, response) {
    const { title, content, image, tags, prep_time, } = request.body;

    let newId = 1
    if (posts.length > 0) {
        newId = posts[posts.length - 1].id + 1
    };
    const newSlug = title.toLowerCase().trim().replaceAll(" ", "-");

    const newPost = {
        id: newId,
        title,
        content,
        image,
        prep_time,
        tags,
        slug: newSlug,
        published: true
    };

    posts.push(newPost)

    response.status(201)
    response.json({
        results: 'nuovo post creato',
        response: newPost
    })
}
/*=========================================UPDATE============================================================================*/
function update(request, response) {
    const post = request.findPost

    const { title, content, image, tags, prep_time } = request.body;
    const newSlug = title.toLowerCase().trim().replaceAll(" ", "-");


    post.title = title;
    post.content = content;
    post.image = image;
    post.prep_time = prep_time;
    post.tags = tags;
    post.slug = newSlug;


    response.json({
        message: `post con id: ${post.id} modificato con successo`,
        response: post

    })
}

async function destroy(request, response) {
    const { id } = request.params
    try {
        const query = `
    DELETE
    FROM posts
    WHERE posts.id=?;
    `
        const [rows] = await connection.execute(query, [id]);
        response.json({
            error: null,
            results: 'post eliminato'
        });
    } catch (error) {
        console.error(error)
        response.status(500)
    }
}

export {
    index,
    show,
    create,
    update,
    destroy
}