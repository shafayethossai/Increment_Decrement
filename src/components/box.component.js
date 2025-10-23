import React, { Component } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

class Box extends Component {
    state = {     // obj
        color1 : 'btn btn-danger',
        color2 : 'btn btn-primary',
        color3 : 'btn btn-dark'
    };

    constructor ( props ) { // receiving props
        super(props);
    }
    /* In props
    
    1. num
    2. id
    3. onDelete
    4. onIncreament
    5. onDecreament */

    increament = () => { // property
        // if (this.state.number === 10) {
        //     const newclassName = "btn btn-warning";
        //     const newState = { number: this.state.number, color2: newclassName};
        //     this.setState(newState); //  updating state's value
        // }
        // else {
        //     const NewNumber = this.state.number + 1;
        //     const NewState = { number : NewNumber, color1 : "btn btn-danger" };
        //     this.setState(NewState);
        // }

        this.props.onIncreament(this.props.id);
    }

    decreament = () => { // property
        // if (this.state.number === 0) {
        //     const newclassName = "btn btn-warning";
        //     const newState = { number: this.state.number, color1: newclassName};
        //     this.setState(newState); //  updating state's value
        // }
        // else {
        //     const NewNumber = this.state.number - 1;
        //     const NewState = { number : NewNumber, color2 : "btn btn-primary" };
        //     this.setState(NewState);
        // }
        this.props.onDecreament(this.props.id);
    }

    Delete = () => {
        const { id } = this.props;
        this.props.onDelete(id);
    }

    render() { // property
        return ( // returning 1 element( div )
            <div >
                <button type="button" className = {this.state.color1} onClick={this.decreament}> Decreament </button>

                <span className='p-2'> {this.props.num} </span>

                <button type="button" className = {this.state.color2} onClick={this.increament}> Increament </button>

                <button type="button" style={ {marginLeft: "10px"} } className = {this.state.color3} onClick={this.Delete}> Delete </button>
            </div>
        );
    }
}
 
export default Box;