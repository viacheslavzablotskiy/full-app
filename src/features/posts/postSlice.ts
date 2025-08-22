export interface Post {
  userId: string
  id: string
  title: string
  body: string
}



export type NewPostAdd = Pick<Post, 'title' | 'body' | 'userId'>