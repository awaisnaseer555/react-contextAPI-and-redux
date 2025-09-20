import React, { useState } from "react";
import NoteContext from "./noteContext";
const NoteState = ({children}) => {
    const data = {
        name: "Awais Naseer",
        class: "BSCS",
        
    }
    const [state, setState] = useState(data);

    const updateState = () => {
        setState({
            name: "Mohammad Awais Naseer",
            class: "MSCS - Software Engineering"
        })
    }
    return (
        <NoteContext.Provider value={{state, updateState}}>
            {children}
        </NoteContext.Provider>
    )

};
export default NoteState;