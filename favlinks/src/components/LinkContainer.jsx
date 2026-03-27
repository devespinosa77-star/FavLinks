import Table from './Table'
import Form from './Form'
import { useState } from 'react'

function LinkContainer() {
    const [favLinks, setFavLinks] = useState([])

    const handleRemove = (index) => {
    }
    
    const handleSubmit = (favLink) => {
        // logic to set state and add new favLink to favLinks array in state
        setFavLinks([...favLinks, favLink])    // creates a new array that contains what was in the old array 
    }

    return (
        <div>
            <h1>My Favorite Links</h1>
            <p>Add a new link with a name and URL to the table.</p>
            <Table linkData={favLinks}/>
            <h1>Add New</h1>
            <Form submitNewLink={handleSubmit}/> 
        </div>
    )
}
export default LinkContainer