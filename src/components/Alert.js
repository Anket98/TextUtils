import React from "react";

function Alert(props) {
    return (
   
        <div style={{height: '50px'}}>
    
       { props.alert && <div className= {`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
            <strong>{props.alert.type}</strong>: {props.alert.msg}
            {/* <strong>Holy guacamole!</strong> You should check in on some of those fields below. */}
            </div>  }
        </div>
        

    );
} 

export default Alert; 
