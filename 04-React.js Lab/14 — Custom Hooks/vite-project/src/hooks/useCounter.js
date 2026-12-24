import { useState } from "react";


const useCounter = () => {
    const [count, setCount] = useState(0);


    const increase = () => {
        setCount(prevCount => prevCount +1);
    } ;

    return {count, increase};

};


export default useCounter;

