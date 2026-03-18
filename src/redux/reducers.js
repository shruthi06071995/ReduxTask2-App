import { combineReducers } from "redux";
import { ADD_TO_CART, REMOVE_FROM_CART, REMOVE_ITEM } from "./action";

const initialState = {
    cart: [],
};

const cartReducer = (state = initialState.cart, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            const exist = state.find((item) => item.id === action.payload.id);

            if (exist) {
                return state.map((item) =>
                    item.id === action.payload.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                );
            }

            return [...state, { ...action.payload, qty: 1 }];

        case REMOVE_FROM_CART:
            return state.map((item) =>
                item.id === action.payload
                    ? { ...item, qty: item.qty - 1 }
                    : item
            ).filter(item => item.qty > 0);

        case REMOVE_ITEM:
            return state.filter((item) => item.id !== action.payload);

        default:
            return state;
    }
};

export default combineReducers({
    cart: cartReducer,
});