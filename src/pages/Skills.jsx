import skill from "../data/skills.json";
import { useState, useEffect } from "react";

export default function Skills(){
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        setLoading(false);
      });
  }, []);


    return(
        <>
            <div>
            <h1>Skills</h1>
            <div className="skillcard">
                {
                    skill.map((skills,index)=>{
                        return(
                            <div key={index}>
                                {skills}
                            </div>
                        )
                    })
                }
            </div>

            <div>
                <h1 className="uapi">Users list(From Api)</h1>
                {loading ? (
                    <p>Loading users...</p>
                ) : (
                    <div className="dataapi">
                    {users.map((user) => (
                        <div className="idapi" key={user.id}>
                            <strong>{user.name}</strong>
                            <p>@{user.username}</p>
                            <p>{user.email}</p>
                        </div>
                    ))}
                    </div>
                )}


            </div>
            </div>
        </>
    )
}