import Link from "next/link"

export default async function Navbar() {
    return (
        <>
            <nav className="w-full p-4 flex justify-center">
                <div className="flex justify-around w-[95%]">
                    <div className="font-bold text-2xl uppercase">
                        <h3>LOGO</h3>
                    </div>
                    <div className="flex items-center gap-3.5 text-1xl capitalize">
                        <Link href={"/"} className="cursor-pointer hover:text-amber-800 hover:uppercase hover:font-bold">Home</Link>
                        <Link href={"/about"} className="cursor-pointer hover:text-amber-800 hover:uppercase hover:font-bold">About</Link>
                        <Link href={"/products"} className="cursor-pointer hover:text-amber-800 hover:uppercase hover:font-bold">products</Link>
                    </div>
                </div>
            </nav>
        </>
    )
}