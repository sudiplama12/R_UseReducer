import { useReducer } from "react";
function reducer(state, action) {
  console.log(state,action)
  if(action.type === "Increment"){
    return state+1;
  }
  if(action.type ==="Decrement"){
    return state-1
  }
}

const App = () => {
  const [state, dispatch] = useReducer(reducer, 0);
  console.log(useReducer(reducer, 0));
  return (
    <div>
      <p>{state}</p>
      <button onClick={() => dispatch({ type: "Increment" })}>Increment</button>
     <button onClick={()=>dispatch({type:"Decrement"})}>Decrement</button>
    </div>
  );
};

export default App;
