import React, { useContext, useRef } from "react";
import { UserContext } from "../../Context/UserContext";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";

export default function CreatePost({ refetch }) {
  let { user } = useContext(UserContext);
  let { handleSubmit, register } = useForm();
  let fileInput = useRef();
  let { mutate } = useMutation({
    mutationFn: handleCreatePost,
    onSuccess: () => {
      toast.success("Post Created Successfully");
      refetch();
    },
    onError: (err) => {
      toast.error(err.response.data.error);
    },
  });
  async function handleCreatePost(obj) {
    //console.log(value); // body input
    //console.log(fileInput.current.files[0]); // image input

    let formdata = new FormData();
    formdata.append("body", obj.body);
    formdata.append("image", fileInput.current.files[0]);
    return await axios.post(
      `https://linked-posts.routemisr.com/posts`,
      formdata,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    //   if (data.message == "success") {
    //     toast.success("Post Created Successfully");
    //     refetch();
    //     // setTimeout(() => {
    //     //   window, location.reload();
    //     // }, 900); //delay for the toast
    //   }
    //   //console.log(data);
  }
  return (
    <>
      <form onSubmit={handleSubmit(mutate)} className="bg-white p-6 rounded-xl">
        <div className="flex my-2 justify-around items-center">
          <img
            className="w-11 h-11 rounded-full"
            src={user?.photo}
            alt={user?.name}
          />
          <div className="w-2xl">
            <input
              {...register("body")}
              type="text"
              id="body"
              placeholder="Post Something..."
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>
          <label htmlFor="uploadFile">
            <i className="fa-solid fa-image fa-2x text-gray-900 hover:text-gray-600 cursor-pointer"></i>
          </label>
          <input ref={fileInput} type="file" id="uploadFile" hidden />
        </div>
        <div className="pt-3 flex items-center justify-center">
          <button
            type="submit"
            className="cursor-pointer w-full text-white bg-gray-900 hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Create Post
          </button>
        </div>
      </form>
    </>
  );
}
