import footer_img from '../assets/footer_img.svg'
import footer_logo from '../assets/footer_logo.svg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faXTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons'

function Footer() {

    const icons = [
        { icon: faXTwitter },
        { icon: faInstagram },
        { icon: faYoutube }
    ]

    return (
        <>
            <div className='flex justify-center py-40 max-[900px]:py-20 px-10 max-[500px]:px-5'>
                <div className='flex items-center justify-center max-[880px]:flex-col max-[880px]:h-auto max-[880px]:pb-10 max-[800px]:items-center max-[800px]:px-7  max-[800px]:py-16 gap-20 bg-[#FAF7F3] w-full max-w-[1200px] h-[413px] rounded-xl'>
                    <img src={footer_img} alt="" />
                    <div className='flex flex-col gap-8 max-[800px]:items-center'>
                        <p className='text-[#1A1918] text-[40px] font-semibold max-[640px]:text-[35px] max-[418px]:text-[28px]'>Art world insight.</p>
                        <p className='text-[#322F2E] text-[20px] max-[640px]:text-[18px] max-[418px]:text-[16px] font-medium leading-[32px] w-full max-w-[544px] max-[800px]:text-center'>Receive our newsletter direct to your inbox to follow updates to legislation and the EU art-market's response.</p>
                        <div className='relative flex items-center'>
                            <input type="text" placeholder='Your email' className='bg-white w-full max-w-[380px] rounded-xl py-3 pl-8 shadow-[0px_1px_12px_0px_rgba(0,0,0,0.1)] text-xl max-[650px]:text-lg max-[500px]:pl-5 font-medium' />
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-10 absolute right-42 max-[1028px]:hidden">
                                <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm4.28 10.28a.75.75 0 0 0 0-1.06l-3-3a.75.75 0 1 0-1.06 1.06l1.72 1.72H8.25a.75.75 0 0 0 0 1.5h5.69l-1.72 1.72a.75.75 0 1 0 1.06 1.06l3-3Z" clipRule="evenodd" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div className='pb-20 flex justify-between items-center px-16 max-[616px]:pb-12 max-[591px]:px-10'>
                <img src={footer_logo} className='max-[570px]:w-[100px]' alt="" />

                <div className='flex gap-5 max-[449px]:gap-2 items-center'>
                    <p className='text-sm text-[#D3D3D3] font-normal max-[410px]:hidden'>Privacy & Terms</p>

                    {
                        icons.map((icon) => (
                            <FontAwesomeIcon icon={icon.icon} className='text-2xl max-[600px]:text-xl' />
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default Footer