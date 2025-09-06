

import { useEffect, useState } from 'react';
function Posts() {
  //create a state
  const [users,setUsers] =useState([]);
  //create useEffect
  useEffect( () =>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response)=> response.json())
    .then((data)=> setUsers(data))
  },[]
)
  return (
    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Body</th>
          
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
        <tr key={user.id}>
          <td>{user.id}</td>
          <td>{user.title}</td>
          <td>{user.body}</td>
          
        </tr>
      )}
        
      </tbody>
    </table>
  );
}

export default Posts;
