import { useState } from "react";

function App() {
  return (
    <>
      {/* <div className="flex">
        <div className="w-1/3 bg-amber-300 py-5">row 1</div>
        <div className="w-1/3 bg-green-400 py-5">row 2</div>
      </div>
      <div className="flex">
        <div className="w-xl bg-red-300 py-5"></div>
      </div>
      <div>
        <div className="size-16 bg-green-500">box 1</div>
        <div className="w-[200px] py-5 bg-amber-600"></div>
      </div>
      <div className="w-1/2 py-5 bg-blue-500 md:w-full">flex element</div> */}

      <div className="flex gap-4">
        <div className="basis-64 bg-amber-200 py-5">01</div>
        <div className="basis-64 bg-amber-200 py-5">02</div>
        <div className="basis-128 bg-amber-200 py-5">03</div>
      </div>
      <div className="flex gap-5 rounded-full">
        <div className="basis-1/4 bg-green-300 py-5 my-5">box1</div>
        <div className="basis-1/4 bg-green-300 py-5 my-5">box2</div>
        <div className="basis-1/2 bg-green-300 py-5 my-5">box3</div>
      </div>
      <div className="flex gap-10 flex-col-reverse md:flex-row">
        <div className=" flex items-center justify-center bg-pink-400 text-white size-16 rounded-md ">
          01
        </div>
        <div className=" flex items-center justify-center bg-pink-400 text-white size-16 rounded-md ">
          02
        </div>
        <div className=" flex items-center justify-center bg-pink-400 text-white size-16 rounded-md ">
          03
        </div>
      </div>
      <div className="flex flex-row gap-5 pt-5 border border-black overflow-x-auto">
        <div className="w-[300px] bg-red-400 rounded-md py-5 shrink-0">01</div>
        <div className="w-[300px] bg-red-400 rounded-md py-5 shrink-0">02</div>
        <div className="w-[300px] bg-red-400 rounded-md py-5 shrink-0">03</div>
        <div className="w-[300px] bg-red-400 rounded-md py-5 shrink-0">04</div>
      </div>
    </>
  );
}

export default App;
