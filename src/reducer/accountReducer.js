import {DEPOSIT, WITHDRAW} from "../actions/accountActtions.js";
import {PUT_QUOTE} from "../actions/quoteAction.js";

/*
type State = {
    balance: number,
    owner: string,
    accNumber: number
}
 */

export const accountReducer = (state, action) => {
    switch (action.type) {
        case DEPOSIT:
            return {...state, balance: state.balance + action.payload};
        case WITHDRAW:
            return {...state, balance: state.balance < action.payload ? state.balance: state.balance - action.payload};
        case PUT_QUOTE:
            return {...state, quote: action.payload};
        default:
            return state;
    }
}