import { useRef, useState } from "react";
import { PiMoonBold } from "react-icons/pi";
import { toast, ToastContainer } from "react-toastify";
import { LuDot } from "react-icons/lu";

interface Todos {
  todo: string;
  location: string;
  date: string;
}

export default function TodosPage() {
  const inputTodo = useRef<HTMLInputElement>(null);
  const inputLocation = useRef<HTMLInputElement>(null);
  const inputDate = useRef<HTMLInputElement>(null);
  const [todos, setTodos] = useState<Todos[]>([]);

  const handleAddTodo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const todo = inputTodo?.current?.value ?? "";
    const location = inputLocation?.current?.value ?? "";
    const date = inputDate?.current?.value ?? "";

    let todoExist = false;

    todos?.forEach((item) => {
      if (item?.todo === todo && item?.date === date) todoExist = true;
    });

    if (todoExist) {
      toast.error("Todo sudah terbuat");
      return;
    }

    setTodos((prev) => [...prev, { todo, location, date }]);
    toast.success("Todo berhasil dibuat");
  };

  return (
    <>
      <ToastContainer />
      {console.log(todos)}
      <div className="relative">
        {/* Header Image */}
        <div className="bg-[url(/images/header.png)] h-50 bg-center">
          <div className="bg-linear-to-t from-[#5596FF] to-[#AC2DEB] h-50 opacity-50"></div>
        </div>
        <div className="absolute top-12 px-6 w-full">
          {/* Header Title */}
          <div className="flex items-center justify-between">
            <h1 className="text-[40px] tracking-widest text-white font-bold">
              TODO
            </h1>
            <PiMoonBold className="text-4xl text-white" />
          </div>
          {/* Todo Input */}
          <div className="flex justify-center">
          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-10">
            <form
              onSubmit={handleAddTodo}
              className="py-3.5 px-5 flex flex-col items-center gap-3"
            >
              {/* <input
                type='radio'
                name='radio-3'
                className='radio radio-neutral'
              /> */}
              <input
                ref={inputTodo}
                type="text"
                className="border-0 border-b-2 border-gray-300 focus:border-gray-300 focus:outline-none w-full"
                placeholder="Type todo"
                list="browsers"
              />
              <input
                ref={inputLocation}
                type="text"
                className="border-0 border-b-2 border-gray-300 focus:border-gray-300 focus:outline-none w-full"
                placeholder="Type location"
                list="browsers"
              />
              <input
                ref={inputDate}
                type="date"
                className="border-0 border-b-2 border-gray-300 focus:border-gray-300 focus:outline-none w-full"
                list="browsers"
              />
              <button className="btn bg-purple-900 text-white w-full">
                Add Toko
              </button>
            </form>
          </div>
          </div>

          {/* Todo List */}
          <div className="flex justify-center">
          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-10">
            {todos?.map((todo, index) => {
              return (
                <div
                  key={index}
                  className="p-6 flex items-center gap-6 border-b-2 border-gray-100"
                >
                  <input
                    type="radio"
                    name="radio-3"
                    className="radio radio-neutral"
                  />
                  <div>
                    <p className="font-bold">{todo?.todo}</p>
                    <p className="flex items-center text-xs text-gray-500">
                      {todo?.location} <LuDot />
                      {todo?.date}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Filter Section */}
            <div className="flex justify-center">
            <div className="px-6 py-5 flex items-center text-[12px] justify-between text-gray-500">
              <p>5 Items Left</p>
              <span>Clear Completed</span>
            </div>
            </div>
          </div>
          </div>
          <div className="flex justify-center">
          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-10">
            <div className="flex justify-around text-[12px] text-gray-500 py-3.75 px-20">
              <span>All</span>
              <span>Completed</span>
              <span>Active</span>
            </div>
          </div>
          </div>
        </div>
      </div>
    </>
  );
}
