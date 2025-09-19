import React, { useContext, useEffect } from 'react'
import NoteContext from './context/notes/noteContext'
const Navbar = () => {
    const context: any = useContext(NoteContext);
    useEffect(() => {
        setTimeout(() => {
            context.update();
        }, 4000);
        // eslint-disable-next-line
    }, [])
    return (
        <div>
            This is Navbar Component
            <br />
            
          context API ==  {context.state.name} - {context.state.class}
        </div>
    )
}

export default Navbar;