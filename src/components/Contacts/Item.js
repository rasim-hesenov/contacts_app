import { useDispatch } from "react-redux"
import { deleteContact } from "../../features/contactsSlice"


function Item({item}) {

    const dispatch = useDispatch()

    const handleDelete = (id) =>{
     dispatch(deleteContact(id))
    }

  return (
    <li>
        <span>{item.name} <button onClick={()=>handleDelete(item.id)}>delete</button></span>
    </li>
  )
}

export default Item