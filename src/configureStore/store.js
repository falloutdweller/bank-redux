import {accountReducer} from "../reducer/accountReducer.js";
import {legacy_createStore as createStore} from "redux";

const initialState = {
    balance: 0,
    quote: "Time to cash out."
}

export const store = createStore(accountReducer, initialState);