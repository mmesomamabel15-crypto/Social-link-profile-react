function Button({key, name}) {
    return (
        <button key={key} className="bg-gray-700 border-none rounded-[5px] text-white py-[0.5em] px-[1em] text-center text-decoration-none inline-block text-[1rem] m-[0.5em_0.25em] cursor-pointer w-[80%]">
            {name}
        </button>
    )
}

export default Button;



