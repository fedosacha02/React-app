import {Component} from "react";
import './employers-list-item.css'
class EmployersListItem extends Component{
    constructor(props) {
        super(props);
        this.state ={
            increase: false,
            rise: false
        }
    }
    onIncrease = () =>{
        this.setState(({increase})=>({
            increase: !increase
        }))
    }

    onRise = () =>{
        this.setState(({rise})=>({
            rise: !rise
        }))
    }
    render() {
        const {name, salary, onDelete, onToggleIncrease, onToggleRise} = this.props;
        let increaseClasList =`list-group-item d-flex justify-content-between ${this.props.increase ? ' increase' : ''} ${this.props.rise ? ' like' : ''}`


        return (

            <li className={increaseClasList}>

                <span className="list-group-item-label"  data-toggle='rise' onClick={onToggleIncrease}>{name}</span>
                <input type="text" className="list-group-item-input" defaultValue={salary}/>
                <div className='d-flex justify-content-center align-items-center'>
                    <button type="button"
                            className="btn-cookie btn-sm "
                            data-toggle='increase'
                        onClick={onToggleRise}>
                        <i className="fas fa-cookie"></i>
                    </button>

                    <button type="button"
                            className="btn-trash btn-sm"
                            onClick={onDelete}>
                        <i className="fas fa-trash"></i>
                    </button>
                    <i className="fas fa-star"></i>
                </div>
            </li>
        );
    }
}

export default EmployersListItem;