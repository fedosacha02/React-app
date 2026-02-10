import './app-filter.css'
function AppFilter(){
    return(
        <div className="btn-group">
            <button className='btn btn-light'>Всі співробітники</button>
            <button className='btn btn-outline-light'>На підвищення</button>
            <button className='btn btn-outline-light'>ЗП більше 1000</button>
        </div>
    );
}

export default AppFilter;