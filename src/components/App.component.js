import React, { Component } from "react"; 
import Box from "./box.component.js";
import 'bootstrap/dist/css/bootstrap.min.css';

class App extends Component {
    state = {
        boxes : [] //boxes : [1, 2, 3, 4, 5]
    };
    // getSingleBox = () => {
    //     return (
    //         <div>
    //             <Box/>
    //             <br/>
    //         </div>
    //     );
    // }

    // getBoxes = () => {
    //     //const { boxes } = this.state; // obj destructuring

    //     return this.state.boxes.map(() => (
    //         <div>
    //             <Box/>
    //             <br/>
    //         </div>
    //     ));
    // }

    createBox = () => {
        const { boxes } = this.state;
        this.setState( {boxes : [...boxes, 0]}); // spread operator
    }

    onDelete = id => {
        function filterArr (number, index) { 
            if (id === index) {
                return false;
            }
            else {
                return true;
            }
        }
        const updatedBoxs = this.state.boxes.filter(filterArr); // array filtering
        this.setState( {boxes : updatedBoxs} );
    }

    onIncreament = id => {
        const arr = [...this.state.boxes];
        arr[id]++;
        this.setState( {boxes : arr} );
    }

    onDecreament = id => {
        const arr = [...this.state.boxes];
        arr[id]--;
        this.setState( {boxes : arr} );
    }

    render() { 
        return (
            <div style={ {marginLeft: "10px", marginTop: "5px"} }>
                <button  className="btn btn-success ms-0.7" onClick={this.createBox}> Add Box </button>

                <br/>
                <br/>

                {this.state.boxes.map((number, index) => (
                    // passing props par to child
                    <div key = {index}> 
                        <Box 
                            num = {number} 
                            id = {index}
                            onDelete = {this.onDelete}
                            onIncreament = {this.onIncreament}
                            onDecreament = {this.onDecreament}
                        />

                        <br/>
                    </div>
                ))}
            </div>
        );
    }
}

export default App;
