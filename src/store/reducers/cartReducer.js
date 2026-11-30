const initialState = {
  cart: [],
  totalPrice: 0,
  cartId: null,
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_CART": {
      const productToAdd = action.payload;

      const existingProduct = state.cart.find(
        (item) => item.productId === productToAdd.productId,
      );

      let updatedCart;

      if (existingProduct) {
        updatedCart = state.cart.map((item) =>
          item.productId === productToAdd.productId
            ? {
                ...item,
                quantity:
                  (Number(item.quantity) || 0) +
                  (Number(productToAdd.quantity) || 1),
              }
            : item,
        );
      } else {
        updatedCart = [
          ...state.cart,
          {
            ...productToAdd,
            quantity: Number(productToAdd.quantity) || 1,
          },
        ];
      }

      const totalPrice = updatedCart.reduce(
        (total, item) =>
          total +
          Number(item.specialPrice || item.price) * Number(item.quantity),
        0,
      );

      return {
        ...state,
        cart: updatedCart,
        totalPrice,
      };
    }
    case "REMOVE_CART": {
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.productId !== action.payload.productId,
        ),
      };
    }
    default:
      return state;
  }
};
