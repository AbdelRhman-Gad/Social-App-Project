// import React, { useEffect, useState } from "react";
import "./PostDetails.css";
// import userPhoto from "../../assets/images/user.jpg";
import { useParams } from "react-router";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../Components/Loading/Loading";
export default function PostDetails() {
  let { postId } = useParams();
  let { data, isLoading } = useQuery({
    queryKey: ["postDetails", postId],
    queryFn: getPostDetails,
  });
  // let [post, setPost] = useState(null);
  // useEffect(() => {
  //   getPostDetails();
  // }, []);
  async function getPostDetails() {
    return await axios.get(
      `https://linked-posts.routemisr.com/posts/${postId}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    // setPost(data.post);
    //console.log(data);
  }
  let post = data?.data.post;

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        post && (
          <div className="postCard my-6 p-4 rounded-xl bg-white">
            <div className="postCard-Body">
              <div className="postCard-Avatar">
                <div className="flex items-center gap-4">
                  <img
                    className="w-10 h-10 rounded-full"
                    src={post.user.photo}
                    alt=""
                  />
                  <div className="font-medium dark:text-white">
                    <div className="font-semibold">{post.user.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(post.createdAt).toLocaleDateString()}{" "}
                      {new Date(post.createdAt).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
              <p className="my-5">{post.body}</p>
              <img
                className="w-full rounded-md"
                src={post.image}
                alt={post.body}
              />
            </div>
            <div className="postCard-Footer my-5">
              <div className="flex justify-between text-gray-500 dark:text-gray-400">
                <h2>{post.comments.length} Comments</h2>
              </div>
            </div>
            {post.comments.map((comment) => {
              return (
                <div
                  key={comment._id}
                  className="my-3 postComment-Section bg-gray-50 p-4 rounded-xl border border-gray-200"
                >
                  <div className="postCard-Avatar">
                    <div className="flex items-center gap-4">
                      <img
                        className="w-10 h-10 rounded-full"
                        src={comment.commentCreator.photo}
                        // onError={(e) =>
                        //   (e.currentTarget.src = `../../assets/images/user.jpg`)
                        // }
                        alt=""
                      />
                      <div className="font-medium dark:text-white">
                        <div className="font-semibold">
                          {comment.commentCreator.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(comment.createdAt).toLocaleDateString()}{" "}
                          {new Date(comment.createdAt).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="ms-14 pt-3 text-md">{comment.content}</p>
                </div>
              );
            })}
          </div>
        )
      )}
    </>
  );
}
