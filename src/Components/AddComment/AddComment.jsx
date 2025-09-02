import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { UserContext } from "../../Context/UserContext";

export default function AddComment({ refetch, postId }) {
  let { user } = useContext(UserContext);
  let { register, handleSubmit, reset } = useForm({});
  async function handleAddComment(values) {
    return await axios.post(
      `https://linked-posts.routemisr.com/comments`,
      { content: values.content, post: postId },
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }
  let { mutate } = useMutation({
    mutationFn: handleAddComment,
    onSuccess: () => {
      toast.success("Comment Added Successfully");
      refetch();
      reset();
    },
    onError: (err) => {
      toast.error(err.response.data.error);
    },
  });
  return (
    <>
      <form
        onSubmit={handleSubmit(mutate)}
        className="bg-white pt-3 rounded-xl"
      >
        <div className="flex my-2 justify-around items-center">
          <img
            className="w-11 h-11 rounded-full"
            src={user?.photo}
            alt={user?.name}
          />
          <div className="w-2xl">
            <input
              {...register("content")}
              type="text"
              id="content"
              placeholder="Comment..."
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>
          <div className="pl-3">
            <button
              type="submit"
              className="flex items-center justify-center rounded-md cursor-pointer  text-white bg-gray-900 hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
