import Link from "next/link";
import { fetchData } from "@/app/lib/api";
import Main from "@/app/components/Main";

export default async function Home() {

  const post = await fetchData();
  return (
    <Main post={post}/>
  );
}
