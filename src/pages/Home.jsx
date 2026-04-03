import suraj from "../assets/1.JPG";
import { useState } from "react";
function Counter(){
    const [count, setCount] = useState(0);
    return (
        <div className="counter">
            <p>Count: {count}</p>
            <button onClick={()=>{setCount(count+1)}}>Click Me</button>
        </div>
    )
}
export default function Home (){
    return(
        <>
            <h1>Suraj saikia</h1>
            <h2> B.tech Student</h2>
            <img className="image" src={suraj} alt="suraj" />
            <p className="about">Hi, I'm Suraj. I'm a second-year B.Tech student with a deep passion for computer science and software development. I am constantly exploring new technologies and expanding my skill set, from building custom Python applications to developing accessible web platforms. As an aspiring software engineer, I thrive on tackling complex problems and turning them into clean, efficient code. I'm currently seeking opportunities to apply my foundational knowledge to real-world challenges and continue growing as a developer.</p>
            <Counter />
        </>
    )
}