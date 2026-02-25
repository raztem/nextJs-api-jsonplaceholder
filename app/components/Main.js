
import Link from 'next/link';

const Main = ({post}) => {
  return (
   <div>
        <h1>Main page</h1><br/>
        <p>api from jsonplaceholder</p><br></br>
        {post.map((item) => (
          <div key={item.id} className="post">
            <h2>{item.title}</h2>
            <p>{item.body}</p>
            <Link href={`/post/${item.id}`}>Read more</Link>
          </div>
        ))}

    </div>
  );
}

export default Main;