import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { NewPostAdd, Post } from "../features/posts/postSlice";
import type { User } from "../features/users/UserSlice";
import type { Album } from "../features/albumSlice/AlbumSlise";
import type { Photo } from "../features/Photos/PhotoSlice";
import type { PartialTypeFormForAuth } from "../features/users/UserSlice";
import type { AddNewComment, Comment} from "../features/comments/CommentSlice";


export const apiSlice = createApi({
    reducerPath: 'jsonPlaceholderApi',
    baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:3001/'}),
    tagTypes: ['User', 'Post', 'Comment', 'Album', 'Photo'],
    endpoints: builder => ({
        getPosts: builder.query<Post[], void>({
            query: () => 'posts', providesTags: ['Post']
        }),
        getPostById: builder.query<Post, string>({
            query: (id) => `posts/${id}`, providesTags: ['Post']
        }),
        getUsers: builder.query<User[], void>({
            query: () => 'users', providesTags: ['User']
        }),
        getComments: builder.query<Comment[], void>({
            query: () => 'comments', providesTags: ['Comment']
        }),
        getAlbums: builder.query<Album[], void>({
            query: () => 'albums'
        }),
        getPhotos: builder.query<Photo[], void>({
            query: () => 'photos'
        }),
        addNewUser: builder.mutation<User, PartialTypeFormForAuth>({
          query: newUser => ({
            url: 'users',
            method: 'POST',
            body: newUser,
          }), invalidatesTags: ['User']
        }),
        addNewPosts: builder.mutation<Post, NewPostAdd>({
            query: NewPost => ({
                url: 'posts',
                method: 'POST',
                body: NewPost
            }), invalidatesTags: ['Post']
        }),
        addNewComment: builder.mutation<Comment, AddNewComment>({
            query: NewComment => ({
                url: 'comments',
                method: 'POST',
                body: NewComment
            }), invalidatesTags: ['Comment']
        }),
        updateComment: builder.mutation<Comment, Comment>({
            query: ({id, ...put}) => ({
                url: `comments/${id}`,
                method: 'PUT',
                body: put
            }), invalidatesTags: ['Comment']
        }),
        updatePost: builder.mutation<Post, Post>({
            query: ({id, ...put}) => ({
                url: `posts/${id}`,
                method: 'PUT',
                body: put
            }), invalidatesTags: ['Post']
        }),
        updateUser: builder.mutation<User, PartialTypeFormForAuth>({
            query: data => ({
                url: `users/${data.id}`,
                method: 'PATCH',
                body: data
            }), invalidatesTags: ['User']
        }),
        deleteComment: builder.mutation<void, string>({
            query: id => ({
                url: `comments/${id}`,
                method: 'DELETE',
            }), invalidatesTags: ['Comment']
        }),
        deletePost: builder.mutation<void, string>({
            query: id => ({
                url: `posts/${id}`,
                method: 'DELETE',
            }), invalidatesTags: ['Post']
        })
    })
})

export const {
  useGetPostsQuery,
  useGetUsersQuery,
  useGetCommentsQuery,
  useGetAlbumsQuery,
  useGetPhotosQuery,
  useAddNewUserMutation,
  useAddNewPostsMutation,
  useUpdateCommentMutation,
  useUpdatePostMutation,
  useDeleteCommentMutation,
  useDeletePostMutation,
  useAddNewCommentMutation,
  useUpdateUserMutation,
  useGetPostByIdQuery,
} = apiSlice;