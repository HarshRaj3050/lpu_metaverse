import { Iphone } from "../ui/iphone"

export default function Phone({ children, className = "", style }) {
  return (
    <div
      className={`inline-block w-[433px] align-middle leading-none ${className}`}
      style={{ aspectRatio: "433 / 882", ...style }}
    >
      <div className="relative size-full">
        <Iphone />
        {children && (
          <div
            className="absolute z-10 overflow-hidden"
            style={{
              left: "4.91%",
              top: "2.18%",
              width: "89.95%",
              height: "95.63%",
              borderRadius: "14.3% / 6.6%",
            }}
          >
            {children}
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 rounded-full bg-[#242424]"
          style={{
            left: "35.57%",
            top: "3.4%",
            width: "28.64%",
            height: "4.2%",
          }}
        >
          <span
            className="absolute right-[10%] top-1/2 size-[28%] -translate-y-1/2 rounded-full bg-[#3b3b3b]"
          />
        </div>
      </div>
    </div>
  )
}
