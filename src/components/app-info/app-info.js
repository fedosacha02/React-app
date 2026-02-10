import './app-info.css'
const AppInfo =(props)=>{
    return(
        <div className='app-info'>
            <h1>облік співробітників</h1>
            <h2>Загальна кільскість співробітників: {props.employers}</h2>
            <h2>Премію отримають: {props.increased}</h2>
        </div>
    );
}

export default AppInfo