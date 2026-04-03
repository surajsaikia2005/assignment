import edudata from "../data/edudata.json";

export default function Education(){
    return(
        <>
            <h1>Education</h1>
            <div className="edu">
                {
                    edudata.map((md)=>{
                        return(
                            <div className="study">
                                <h2>{md.degree}</h2>
                                <p>{md.institute} <br/>
                                    {md.Duration}
                                </p>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}