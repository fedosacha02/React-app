import {Component} from "react";
import './app.css'
import AppInfo from "../app-info/app-info";
import SearchPanel from "../search-panel/search-panel";
import AppFilter from "../app-filter/app-filter";
import EmployersList from "../employers-list/employers-list";
import EmployeesAddForm from "../employers-add-form/employers-add-form";
class App extends Component{
    constructor(props) {
        super(props);
        this.state ={
            data : [
                {
                    name:'John',
                    salary: 1000,
                    rise: true,
                    increase: false,
                    id: 1
                },
                {
                    name:'Jack',
                    salary: 1000,
                    rise: false,
                    increase: true,
                    id: 2
                }
            ],
            term: 'J'
        }
        this.maxId = this.state.data.length;
    }

    deleteItem = (id) =>{
        this.setState(({data})=>{


            return {
                data: data.filter(item => item.id !== id)
            }
        })
    }

    addItem = (name, salary)=>{
        console.log(name, salary)
        const newItem ={
            name,
            salary,
            increase: false,
            rise: false,
            id: ++this.maxId
        }
        this.setState(({data})=>{
            const newArr = [...data, newItem];
            return {
                data: newArr
            }
        })
    }
    onToggleIncrease = (id) =>{
        this.setState(({data})=>({
                data: data.map(item =>{
                    if(item.id===id){
                        return {...item, increase: !item.increase}
                    }
                    return item
                })
            })
        )
    }
    onToggleRise = (id) =>{
        this.setState(({data})=>({
                data: data.map(item =>{
                    if(item.id===id){
                        return {...item, rise: !item.rise}
                    }
                    return item
                })
            })
        )
    }

    onUpdateSearch = (term) => {
        this.setState({term})
    }

    searchEmp = (items, term) => {
        if(!term) return items;
        return items.filter(item => 
            item.name.toLowerCase().includes(term.toLowerCase())
        )
        
    }
    render() {
        const {data, term} = this.state;
        const employers = data.length;
        const increased = data.filter(item => item.increase).length;
        const visibleData = this.searchEmp(data, term)
        return(
            <div className='app'>
                <AppInfo increased = {increased} employers = {employers}/>

                <div className="search-panel">
                    <SearchPanel onUpdateSearch = {this.onUpdateSearch}/>
                    <AppFilter />
                </div>
                <EmployersList data={visibleData} onDelete ={this.deleteItem} onToggleIncrease={this.onToggleIncrease} onToggleRise={this.onToggleRise}/>
                <EmployeesAddForm onAdd = {this.addItem}/>

            </div>
        )
    }
}

export default App;