import { useDispatch, useSelector } from "react-redux"
import { decrement, increment, incrementByValu } from "../redux/features/counter/counterSlice"



const Counter = () => {
    const count=useSelector((state)=>state.counter.count)
    const dispatch=useDispatch()
    
  return (
    <div className="flex justify-center items-center flex-col gap-6">
        <div onClick={()=>dispatch(incrementByValu(7))} className="text-2xl font-bold border-2 bg-red-500 text-black p-3">incrementByValue 7</div>
      <div onClick={()=>dispatch(increment())} className="text-2xl font-bold border-2 bg-red-500 text-black p-3">increment</div>
      <div><h2 className="font-bold text-3xl">{count}</h2></div>
      <div onClick={()=>dispatch(decrement())} className="text-2xl font-bold border-2 bg-blue-500 text-black p-3">decrement</div>
    </div>
  )
}

export default Counter


