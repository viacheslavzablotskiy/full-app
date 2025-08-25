import type {FetchBaseQueryError, QueryReturnValue, FetchBaseQueryMeta} from "@reduxjs/toolkit/query";
import type { Post } from "../features/posts/postSlice";
import { apiSlice } from "./apiSlice";
import type { RootState } from "./store";


export const postApi = apiSlice.injectEndpoints({ // this useless(because backend shuold answers for that script)(just example for observation)
    endpoints: builder => ({
        postUpdateNew: builder.mutation<Post, Post>({
            async queryFn(arg: Post, api, extraOptions, baseQuery) {
                console.log('[queryFn START]', { arg, userId: 1});
            const state = api.getState() as RootState;
            console.log(state);

            const post = apiSlice.endpoints.getPostById
                .select(String(arg.id))(state).data;
            const currentUser = state.auth.userId;
            console.log(currentUser);
            
            

            if (!post) {
                return { error: { status: 404, data: 'Post not found' } };
            }

            if (String(post.userId) !== String(currentUser)) {
                return { error: { status: 403, data: 'Forbidden: cannot edit this post' } };
            }

            return ( await baseQuery({
                url: `posts/${arg.id}`,
                method: 'PUT',
                body: arg
            })) as QueryReturnValue<Post, FetchBaseQueryError, FetchBaseQueryMeta>
            }, invalidatesTags: ['Post']
        })
    })
})


export const { usePostUpdateNewMutation } = postApi