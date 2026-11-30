import { useAtom } from "jotai"
import { countAtom } from "./countStore"

export default function DisplayPrice() {

    // we never use setCount
    // because this component is display-only
    const [count] = useAtom(countAtom);

    return <>
        <div>
            Total Price: ${count * 10};
        </div>
    </>
}