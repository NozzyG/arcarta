import categories from "../data/cardData"
import Cards from "../ui/Cards"
import laptop from '../assets/laptop.svg'
import Button from "../ui/button"
import Text from "../ui/Text"

function Main() {
    return (
        <>
            <div className="flex justify-center gap-10 px-5 flex-wrap py-30 bg-gradient-to-b from-[#F9EEE3] to-[#FFFFFF]">
                {
                    categories.map((category) => (
                        <Cards
                            key={category.id}
                            img={category.img}
                            title={category.title}
                            text={category.text}
                            btn={category.btn}
                        />
                    ))
                }
            </div>

            <div className="flex justify-center max-[880px]:flex-col gap-20 items-center py-20">
                <div className="w-full max-w-[220px] h-[260px] bg-[#32686F] flex flex-col justify-center gap-4 text-white px-5 rounded-[10px] shadow-[1px_1px_12px_0px_rgba(0,0,0,0.55)]">
                    <p className="font-normal text-[14px]">01</p>
                    <img src={laptop} className="w-[64px] h-[37px]" alt="" />
                    <p className="text-[28px] font-semibold">Compliance Quiz</p>
                    <div className="flex justify-between border-t border-[rgba(255,255,255,0.18)] pt-3">
                        <p className="text-[14px] font-medium">Begin</p>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>

                    </div>
                </div>

                <div className="flex flex-col items-start gap-6 pl-6">
                    <Text text='New' />
                    <p className="text-[#322F2E] text-[53px] font-semibold w-full max-w-[465px] leading-tight max-[600px]:text-[40px] max-[500px]:text-[33px]">Does Anti-money Laundering affect you?</p>
                    <p className="font-medium text-[21px] max-[600px]:text-[18px] max-[500px]:text-[16px] text-[#322f2e] leading-[33px] w-full max-w-[416px]">A short, interactive quiz to check if your art business is affected by 5AMLD regulation.</p>
                    <Button text='Take the Quiz' variant="white" className="hover:variant='brown'" />
                </div>
            </div>
        </>
    )
}
export default Main