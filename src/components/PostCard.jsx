import { deleteDoc, doc } from "firebase/firestore"
import { auth, db } from "../firebase/config"

export const PostCard = ({post, toggle, setToggle}) => {

  const isAuth = JSON.parse(localStorage.getItem("isAuth"))

  async function handleDelete() {
    const documentRef = doc(db, "posts", post.id)
    await deleteDoc(documentRef);
    setToggle(!toggle)
  }

  return (
    <div className="card">
      <p className="title">{post.title}</p>
      <p className="description">{post.description}</p>
      <p className="control">
        <span className="author">{post.author?.name}</span>
        {isAuth && auth.currentUser?.uid === post.author?.id && (
          <span onClick={handleDelete} className="delete">
            <i className="bi bi-trash3"></i>
          </span>
        )}
      </p>
    </div>
  )
}
