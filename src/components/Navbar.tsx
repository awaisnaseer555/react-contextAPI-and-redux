import { useContext, useEffect } from 'react'
import NoteContext from './context/notes/noteContext'
const Navbar = () => {
    const context: any = useContext(NoteContext);
    const updateContext = () => {
        context.updateState();
    };
    return (
        <>
            This is Navbar Component
            <br />
            
          context API ==  {context.state.name} - {context.state.class}
          <button onClick={updateContext}> Update Context</button>
        </>
    )
}

export default Navbar;