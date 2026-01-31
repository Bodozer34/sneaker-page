import React from "react";

function Content() {
  return (
    <div className="flex  lg:basis-[50%] items-center ">
      <div className="">
        <div className="py-5">
          <p className="text-Dark-grayish-blue tracking-widest font-bold text-xs">
            SNEAKER COMPANY
          </p>
          <h1 className=" text-3xl text-Black font-bold pt-3 w-80">
            Fall Limited Edition Sneakers
          </h1>
        </div>

        <p className="text-Dark-grayish-blue text-xs leading-5 lg:max-w-[70%]">
          These low-profile sneakers are your perfect casual wear companion.
          Featuring a durable rubber outer sole, they’ll withstand everything
          the weather can offer.
        </p>
        <div className="pt-5 pb-3 flex gap-4 items-center">
          <p className="text-Black text-2xl font-bold tracking-normal">
            $125.00
          </p>
          <p className="bg-Black text-sm font-bold px-2 rounded-md">50%</p>
        </div>
        <p className="text-Dark-grayish-blue font-bold text-xs line-through">
          $250.00
        </p>
        <div className="flex flex-col lg:flex-row gap-3 mt-5">
          <div className="bg-Light-grayish-blue flex gap-10 p-2 rounded-lg">
            <button>
              <img src="/images/icon-minus.svg" alt="" />
            </button>
            <p className="text-Black font-bold text-sm">0</p>
            <button>
              <img src="/images/icon-plus.svg" alt="" />
            </button>
          </div>
          <button className="bg-Orange flex justify-center items-center px-14 gap-2 rounded-lg">
            <img className="w-3 brightness-10" src="/images/icon-cart.svg" alt="cart" />
            <p className="text-Black text-xs font-bold">Add to cart</p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Content;
