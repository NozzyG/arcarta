function Button({ text, variant = 'brown' }) {
    const style = {
        white: 'border border-[#E1DED9] cursor-pointer rounded-[50px] px-[28px] py-[13px] text-[#333] font-semibold text-[14px]',
        brown: 'bg-[#C47344] cursor-pointer rounded-[50px] px-[28px] py-[13px] text-white font-semibold text-[14px]'
    }
    return (
        <button className={style[variant]}>{text}</button>
    )
}

export default Button