import {useSelector} from "react-redux";

const Balance = () => {
    const balance = useSelector(state => state.balance)
    const quote = useSelector(state => state.quote)
    return (
        <div className={"text-center text-uppercase"}>
            <h1 className={"text-[white] font-black text-8xl"}>First World Bank</h1>
            <h3 className={"text-[whitesmoke] text-2xl"}>{quote}</h3>
            <h2 className={"text-[white] text-7xl"}>Balance = {balance}</h2>
        </div>
    );
};

export default Balance;