import { useSelector, useDispatch } from "react-redux"
import {
    increaseBy1,
    increaseBy10,
    decreaseBy1,
    decreaseBy10,
    increaseByValue,
} from '../app/counterSlice'
import { useState } from "react";

const Counter = () => {
    const count = useSelector((state) => state.counter);
    const dispatch = useDispatch();
    const [value, setvalue] = useState("")
    return (
        <div>
            <h1>Counter : {count}</h1>
            <button onClick={()=>dispatch(increaseBy1())}>Increase to 1</button>
            <button onClick={()=>dispatch(increaseBy10())}>Increase to 10</button>
            <button onClick={()=>dispatch(decreaseBy1())}>Decrease to 1</button>
            <button onClick={()=>dispatch(decreaseBy10())}>Decrease to 10</button>
            <input type="number" value={value} onChange={(e) => setvalue(e.target.value)} />
            <button onClick={()=>dispatch(increaseByValue(Number(value)))}>Increase to given value</button>
        </div>
    )
}

export default Counter