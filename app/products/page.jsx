import Link from "next/link"

export default  async function ListProducts() {
    return(
        <>
        <main>
            <h1>
                products page
            </h1>
            <h4>
                
                <Link href={`products/${3}`}>3</Link>
            </h4>
        </main>
        </>
    )
}