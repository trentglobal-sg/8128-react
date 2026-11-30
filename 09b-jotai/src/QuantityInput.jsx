import { useAtom } from "jotai";
import { countAtom } from "./countStore";
export default function QuantityInput() {

    const [count, setCount] = useAtom(countAtom)

    return <div>
        <label>Quantity:</label>
        <input type="text"
            value={count}
            onChange={event => setCount(event.target.value)} 
    />
    </div>
}