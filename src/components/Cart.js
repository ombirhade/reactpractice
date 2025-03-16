import React from "react";
import { useDispatch, useSelector } from "react-redux";
import FoodAccordion from "./FoodAccordion";
import { clearCart } from "../utilities/cardSlice";

const Cart = () => {
  const itemList = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();
  const handlingClearbtn = () => {
    dispatch(clearCart());
  };
  return (
    <div className="container">
      <div className="row item-in-cart my-5">
        <div className="col-md-10 my-2">
          <div className="d-flex align-items-center">
            <h1 className="text-start text-capitalize">Items In Cart</h1>
            <h5 className="ms-2 d-flex">({itemList.length})</h5>
          </div>
        </div>
        <div className="col-md-2 my-2 d-flex justify-content-center">
          <button
            type="button"
            className="mx-3 w-100 btn btn-outline-dark rounded-0"
            onClick={handlingClearbtn}
          >
            Clear Cart
          </button>
        </div>
      </div>
      <div className="contents mt-3">
        {itemList.length === 0 ? (
          <div className="container">
            <div className="alert alert-danger" role="alert">
              <strong>Feeling hungry?</strong> Add some delicious dishes to your
              cart and satisfy your cravings
            </div>
          </div>
        ) : (
          <FoodAccordion data={itemList} showEatBtn={false} />
        )}
      </div>
    </div>
  );
};

export default Cart;
