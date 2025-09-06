import { Button } from 'react-bootstrap';
import { useEffect, useState } from 'react';

function Users() {
  //create a state
  const [users,setUsers] =useState([]);

  //To add new datas
  const [newName, setNewName] =useState("");
  const [newEmail, setNewEmail] =useState("");
  const [newWebsite, setNewWebsite] =useState("");

  //create useEffect
  useEffect( () =>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response)=> response.json())
    .then((data)=> setUsers(data))
  },[]
)

function addUser (){
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();

    if(name && email && website){
        fetch('https://jsonplaceholder.typicode.com/users',
            {
                method: "POST",
                body: JSON.stringify(
                    {
                        name,
                        email,
                        website
                    }),
                    headers: {
                        "Content-Type": "application/json; charset=utf-8"
                    }
            }
        )
        .then((response) => response.json())
        .then(data =>{
            setUsers([...users,data]);
            alert("User Added Successfully!");
            setNewName("");
            setNewEmail("");
            setNewWebsite("");
        })
    }
}
  return (
    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Website</th>
          {/* <th>Address</th> */}
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
        <tr key={user.id}>
          <td>{user.id}</td>
          <td>{user.name}</td>
          <td>{user.email}</td>
          <td>{user.website}</td>
          {/* <td>{user.address.street},{user.address.city}</td> */}
          <td><Button variant='info'>Edit</Button>
          <Button variant='danger'>Delete</Button>
            </td>
        </tr>
      )}
        
      </tbody>
      <tfoot>
        <td></td>
        <td > <input type='text' placeholder='Enter name' value={newName} onChange={(e) => setNewName(e.target.value)}/></td>
        <td > <input type='email' placeholder='Enter Email' value={newEmail} onChange={(e) => setNewEmail(e.target.value)}/></td>
        <td ><input type='text' placeholder='Enter Website' value={newWebsite} onChange={(e) => setNewWebsite(e.target.value)}/></td>
        
        <td> <Button variant='success' onClick={addUser}>Add user</Button> </td>
      </tfoot>
    </table>
  );
}

export default Users;
