

export default function Home() {
  return (
    <div className="h-screen p-9 bg-black">
      <div className="grid grid-cols-2 w-full h-full">
        <div className=" bg-amber-400 px-2">
          <div className=" space-y-5 flex flex-col h-full w-full justify-center">
            <div>
              <h1 className="text-2xl capitalize font-bold text-red-400 hover:text-red-700 hover:-translate-y-2 cursor-pointer">Start App Now</h1>
            </div>
            <div className="text-sm opacity-60 capitalize">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center w-fullh-full bg-amber-200">
          <div className="w-100 h-100 border-2 border-amber-5 overflow-hidden">
            <img src="" alt="iamge for hero "  className="w-full h-full"/>
          </div>
        </div>
      </div>
    </div>

  );
}
