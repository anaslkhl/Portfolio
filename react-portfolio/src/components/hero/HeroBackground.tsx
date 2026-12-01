import portrait from '../../assets/images/profile.png'

export default function HeroBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden bg-transparent">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_74%_38%,rgba(139,203,250,0.06),transparent_48%),radial-gradient(ellipse_at_92%_78%,rgba(139,203,250,0.04),transparent_35%),linear-gradient(135deg,rgba(9,13,19,0.42)_0%,rgba(21,29,39,0.32)_54%,rgba(9,13,19,0.58)_100%)]" />
      <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(196,203,212,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(196,203,212,0.08)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:linear-gradient(90deg,transparent_0%,black_45%,black_100%)]" />
      <div className="absolute inset-y-0 left-[7.5%] hidden w-px bg-[#273442]/65 lg:block" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#090D13]/75 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#090D13]/95 to-transparent" />
      <img src={portrait} alt="" className="absolute -right-[22%] bottom-0 h-[78%] w-[90%] object-contain object-bottom opacity-[0.48] saturate-[0.94] brightness-[0.78] contrast-[1.06] drop-shadow-[0_28px_50px_rgba(0,0,0,0.38)] [mask-image:linear-gradient(90deg,transparent_0%,black_30%,black_85%,transparent_100%)] sm:-right-[12%] sm:h-[88%] sm:w-[68%] sm:opacity-[0.62] lg:-right-[2%] lg:h-[80%] lg:w-[36%] lg:opacity-[0.78]" />
      <div className="absolute inset-y-[12%] right-[6%] hidden w-px bg-gradient-to-b from-transparent via-[#B9C8D8]/25 to-transparent lg:block" />
    </div>
  )
}
