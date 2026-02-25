// import Link from "next/link";
import Post from "@/app/components/Post";
import { fetchDataById } from "@/app/lib/api";

const PostPage = async ({ params }) => {
  const { id } = await params;
  const post = await fetchDataById(id);
  
  return (
    <Post post={post} />
  );
}

export default PostPage;

