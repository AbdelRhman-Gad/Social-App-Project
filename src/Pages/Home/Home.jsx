import React, { useContext, useState } from "react";
import "./Home.css";
// import userPhoto from "../../assets/images/user.webp";
import axios from "axios";
import { Link } from "react-router";
import CreatePost from "../../Components/CreatePost/CreatePost";
import PostOptions from "../../Components/PostOptions/PostOptions";
import { UserContext } from "../../Context/UserContext";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../Components/Loading/Loading";
import Pagination from "../../Components/Pagination/Pagination";
import AddComment from "../../Components/AddComment/AddComment";
export default function Home() {
  let { user } = useContext(UserContext);
  let [pageNumber, setPageNumber] = useState("1");
  // let [postsList, setPostsList] = useState([]);
  // useEffect(() => {
  //   getAllPosts();
  // }, []);

  let { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["posts", pageNumber],
    queryFn: getAllPosts,
  });
  let postsList = data?.data.posts;

  async function getAllPosts() {
    return await axios.get(
      `https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt&page=${pageNumber}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    // if (data.message == "success") {
    //   setPostsList(data.posts);
    // }
    // //console.log(data);
  }
  let arr = new Array(20);
  arr = arr.fill(0);
  if (isError) {
    return <h2>{error.response.data.error}</h2>;
  }
  return (
    <>
      <div className="w-3/4 mx-auto">
        <CreatePost refetch={refetch} />
        {isLoading
          ? arr.map(() => {
              return <Loading />;
            })
          : postsList.map((post) => {
              let {
                _id,
                body,
                image,
                user: { name, photo },
                createdAt,
                comments,
              } = post;
              let userPostId = post.user._id; // id of the user who added the post
              let userLoginId = user._id; // user login id
              return (
                <div
                  key={_id}
                  className="postCard my-6 p-4 rounded-xl bg-white"
                >
                  <div className="postCard-Body">
                    <div className="postCard-Avatar flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <img
                          className="w-10 h-10 rounded-full"
                          src={photo}
                          alt=""
                        />
                        <div className="font-medium dark:text-white">
                          <div className="font-semibold">{name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(createdAt).toLocaleDateString()}{" "}
                            {new Date(createdAt).toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                      {userPostId == userLoginId && (
                        <PostOptions
                          refetch={refetch}
                          postId={_id}
                          postBody={body}
                          postImage={image}
                        />
                      )}
                    </div>
                    <div className="my-5 overflow-hidden">{body}</div>
                    <img className="w-full rounded-md" src={image} alt={body} />
                  </div>
                  <div className="postCard-Footer my-5">
                    <div className="flex justify-between text-gray-500 dark:text-gray-400">
                      <h2>{comments.length} Comments</h2>
                      <Link
                        to={"/postdetails/" + _id}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        See Post
                      </Link>
                    </div>
                  </div>

                  {comments.length > 0 && (
                    <div className="postComment-Section bg-gray-50 p-4 rounded-xl border border-gray-200">
                      <div className="postCard-Avatar">
                        <div className="flex items-center gap-4">
                          <img
                            className="w-10 h-10 rounded-full"
                            src={
                              comments[
                                comments.length - 1
                              ].commentCreator.photo.endsWith("undefined")
                                ? ""
                                : comments[comments.length - 1].commentCreator
                                    .photo
                            }
                            alt=""
                          />
                          <div className="font-medium dark:text-white">
                            <div className="font-semibold">
                              {
                                comments[comments.length - 1].commentCreator
                                  .name
                              }
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {new Date(
                                comments[comments.length - 1].createdAt
                              ).toLocaleDateString()}{" "}
                              {new Date(
                                comments[comments.length - 1].createdAt
                              ).toLocaleTimeString()}
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="ms-14 pt-3 text-md">
                        {comments[comments.length - 1].content}
                      </p>
                    </div>
                  )}
                  <div className="addComment-section">
                    <AddComment refetch={refetch} postId={_id} />
                  </div>
                </div>
              );
            })}
        <Pagination pageNumber={pageNumber} setPageNumber={setPageNumber} />
      </div>
    </>
  );
}
