export function filterPosts(posts, criteria) {
    return posts.filter(({ title }) => {
        return title.includes(criteria);
    })
}