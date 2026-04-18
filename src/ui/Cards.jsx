import Button from "./button"

function Cards({ img, title, text }) {
    return (
        <>
            <div className="border border-[#DDDDDD] bg-[#FFFAF2] w-full max-w-[496px] h-[498px] px-5 shadow-[1px_1px_20px_0px_rgba(0,0,0,0.08)] rounded-[10px] flex flex-col justify-center items-center gap-5">
                <img src={img} alt="" />
                <p className="text-[#322F2E] text-[42px] font-semibold max-[600px]:text-[34px] max-[450px]:text-[28px] text-center">{title}</p>
                <p className="text-[#322F2E] text-[16px] font-medium text-center">{text}</p>
                <Button text="Learn More" variant="white" />
            </div>
        </>
    )
}


export default Cards