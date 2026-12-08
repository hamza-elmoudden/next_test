
export default async function ProductePage({ params }){
    const { id } = (await params)


    return (
        <>
        <main>
            <h1>Product Detailes</h1>
            <p> prod id : {id}</p>
        </main>
        </>
    )
}