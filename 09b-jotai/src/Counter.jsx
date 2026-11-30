import { useAtom } from "jotai";
import { countAtom } from "./countStore";

export default function Counter() {

    // useAtom takes in one parameter, the atom that
    // the component wants to use
    // it returns two values in an array
    // index 0: the current value of the atom
    // index 1: a function to update the value of the atom
    const [count, setCount] = useAtom(countAtom);

    return <>
        <div style={{
            border: "1px solid black",
            padding: "10px",
            width: "50px",
            height: "50px"
        }}>
            {count}
        </div>
        <button onClick={() =>
            setCount(count + 1)
        }>+</button>
        <button
            onClick={() => {
                if (count > 0) {
                    setCount(count - 1)
                }

            }}
        >-</button>
    </>
}