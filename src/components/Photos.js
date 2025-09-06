
import { Button } from 'react-bootstrap';


import { useEffect, useState } from 'react';
function Photos() {
  //create a state
  const [users,setUsers] =useState([]);
  //create useEffect
  useEffect( () =>{
    fetch('https://jsonplaceholder.typicode.com/users')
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
          <th>Url</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
        <tr key={user.id}>
          <td>{user.id}</td>
          <td>{user.title}</td>
          <td>{user.url}</td>
          <td><Button variant='info'>Edit</Button>
          <Button variant='danger'>Delete</Button>
            </td>
        </tr>
      )}
        
      </tbody>
    </table>
  );
}

export default Photos;
