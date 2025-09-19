import React, { useContext } from "react";
import NoteContext from "./context/notes/noteContext";
const About = () => {
    const contextData : any = useContext(NoteContext);
    return (
        <div>
            This is About Component
            <br />

           my name is {contextData.name} and he is in {contextData.class}
        </div>
    )
}
export default About;
