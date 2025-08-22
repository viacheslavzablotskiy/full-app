import {writeFileSync} from 'fs'
import fetch from "node-fetch";

async function main() {
    const [users, posts, comments, albums, photos] = await Promise.all([
        fetch('https://jsonplaceholder.typicode.com/users').then(response => response.json()),
        fetch('https://jsonplaceholder.typicode.com/posts').then(response => response.json()),
        fetch('https://jsonplaceholder.typicode.com/comments').then(response => response.json()),
        fetch('https://jsonplaceholder.typicode.com/albums').then(response => response.json()),
        fetch('https://jsonplaceholder.typicode.com/photos').then(response => response.json())
    ])

    const db = {users, posts, comments, albums, photos}
    writeFileSync('db.json', JSON.stringify(db, null, 2))
    console.log('db is loaded');
    
}

main();