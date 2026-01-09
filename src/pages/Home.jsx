import { collection, getDocs } from "firebase/firestore";
import { PostCard, SkeletonCard } from "../components";
import { db } from "../firebase/config";
import { useEffect, useRef, useState } from "react";

export const Home = () => {

  const postRef = useRef(collection(db, "posts"));
  // const [posts, setPosts] = useState([false, false]);
  const [posts, setPosts] = useState(new Array(2).fill(false));
  const [toggle, setToggle] = useState(false)

  useEffect(() => {
    async function getPosts() {
      const result = await getDocs(postRef.current);
      const mappedPosts = result.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPosts(mappedPosts);
    }
    getPosts();
  },[postRef, toggle])
  
  return (
    <section>
      {posts ? (
        posts.map((post, index) => (
        <PostCard key={post.id} post={post} toggle={toggle} setToggle={setToggle} />
      ))
      ) : (
        <SkeletonCard key={index} />
      )}
    </section>
  )
}
