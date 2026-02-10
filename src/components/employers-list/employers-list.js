import EmployersListItem from "../employers-list-item/employers-list-item";



function EmployersList({data, onDelete, onToggleIncrease, onToggleRise}){

    const elements = data.map((el)=>{
        const {id, ...elProps} = el;
        return(

            <EmployersListItem {...elProps} key={id} onDelete={()=>onDelete(id)} onToggleIncrease={()=>onToggleIncrease(id)} onToggleRise={()=>onToggleRise(id)}/>
        )
    })

    return(
        <ul className='app-list list-group'>
            {elements}
        </ul>
    )
}
export default EmployersList;

