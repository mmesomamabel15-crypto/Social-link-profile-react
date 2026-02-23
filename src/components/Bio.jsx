
function Bio({name, location, hobbies}) {
    return (
        <div className="flex flex-col items-center gap-[30px]">
            <div className="flex flex-col items-center gap-[5px]">
                <h2 className="text-white" >{name}</h2>

                <p className="text-green-500 text-[12px]" >{location}</p>
            </div>

            <h4 className="text-white text-[12px]">{hobbies}</h4>
        </div>
    )
}

export default Bio;



