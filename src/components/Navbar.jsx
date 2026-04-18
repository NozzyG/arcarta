import Button from '../ui/button'
import logo from '../assets/logo.svg'
import txt1 from '../assets/header/txt1.svg'
import txt2 from '../assets/header/txt2.svg'
import txt3 from '../assets/header/txt3.svg'
import txt4 from '../assets/header/txt4.svg'
import header_img from '../assets/header_img.svg'
import Text from '../ui/Text'

function Navbar() {

    const links = [
        { text: 'What is arcarta?' },
        { text: 'Solutions' },
        { text: 'Resources' },
        { text: 'FAQs' },
        { text: 'Contact' },
        { text: 'Login' }
    ]

    const images = [
        { img: txt1 },
        { img: txt2 },
        { img: txt3 },
        { img: txt4 }
    ]

    return (
        <>
            <header className='bg-[#FFF8EE]'>
                <nav className='flex justify-between px-16 max-[750px]:px-10  max-[500px]:px-5 pt-10 items-center'>
                    <img src={logo} className='max-[500px]:w-[110px]' alt="" />

                    <div className='flex gap-12 items-center'>
                        {
                            links.map((link) => (
                                <p className='cursor-pointer text-[14px] text-[#322F2E] font-semibold max-[1090px]:hidden'>{link.text}</p>
                            ))
                        }
                        <Button text='Get Started' variant='brown' />
                    </div>
                </nav>

                <div>
                    <div className='pt-40 px-6'>
                        <div className='flex justify-center max-[800px]:mb-10'>
                            <Text text='New' />
                            <p className='text-[#4D4D4D] text-[13px] font-semibold bg-[#F9EDE2] px-12 max-[400px]:px-8 py-[4px] rounded-[50px] ml-[-10px]'>The Art Market Report</p>
                        </div>
                        <div className='flex flex-col items-center gap-5'>
                            <p className='text-[#322F2E] text-[110px] max-[900px]:text-[90px] max-[600px]:text-[70px] max-[450px]:text-[50px] font-semibold'>Rely on us</p>
                            <p className='text-[21px] text-[#322F2E] font-medium w-full max-w-[524px] text-center leading-[33px] max-[900px]:text-[18px] max-[600px]:text-[16px]'>Our Customer Due Diligence platform helps you avoid fines or losing clients due to AML while protecting you from cybercrime.</p>
                            <Button text='Learn More' />
                        </div>
                    </div>

                    <div className='flex flex-col gap-5 pb-10 pt-20'>
                        <div className='flex justify-around px-8 max-[1106px]:flex-wrap'>
                            {
                                images.map((image) => (
                                    <img src={image.img} alt='' />
                                ))
                            }
                        </div>

                        <div className='flex gap-2 items-center justify-center'>
                            <p className='text-[#C47344] text-[16px] font-semibold'>What is arcarta?</p>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-[#C47344]">
                                <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm4.28 10.28a.75.75 0 0 0 0-1.06l-3-3a.75.75 0 1 0-1.06 1.06l1.72 1.72H8.25a.75.75 0 0 0 0 1.5h5.69l-1.72 1.72a.75.75 0 1 0 1.06 1.06l3-3Z" clipRule="evenodd" />
                            </svg>
                        </div>

                        <div className=''>
                            <img src={header_img} alt="" />
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Navbar