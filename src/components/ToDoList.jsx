
export function ToDoList(props){
    return (
        <div onClick={()=>props.onChecked(props.id)}>
            <li key={props.id}>{props.text}</li>
        </div>
    )
}