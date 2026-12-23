/** The car from the circuit, drawn from above and pointing right. */
export default function Car() {
  return (
    <g transform="scale(1.08)" className="racer">
      <path
        d="M-22 -16L-7 0L-22 16M18 -16L8 0L18 16M20 -14V14M-22 -14V14"
        stroke="#050811"
        strokeWidth="3.8"
        fill="none"
      />
      {[-1, 1].map((side) => (
        <g key={side} transform={"scale(1 " + side + ")"}>
          {[-22, 19].map((x) => (
            <g key={x}>
              <rect
                x={x - 8}
                y="11"
                width="16"
                height="10"
                rx="2.8"
                stroke="#74849d"
                fill="#080b10"
              />
              <path
                d={"M" + (x - 6) + " 13h12m-12 6h12"}
                stroke="#353e49"
                strokeWidth="1.4"
              />
            </g>
          ))}
          <path d="M-28 6L-10 12H5L14 5 29 3V0H-28Z" fill="#b01220" />
          <path d="M-23 6L-5 10H6L12 5 27 3V0H-25Z" fill="#ff463d" />
          <path d="M-19 5L-5 8H5L9 6H-5Z" fill="white" />
          <path d="M27 0L26 17H34L36 0Z" fill="#f73531" stroke="#800c10" />
          <path d="M31 2L30 16M26 17H35" stroke="#fff" strokeWidth="2" />
        </g>
      ))}
      <rect
        x="-34"
        y="-16"
        width="8"
        height="32"
        rx="1"
        fill="#ff312b"
        stroke="#211725"
      />
      <path stroke="white" d="M-31 -13V13M10 0H31" strokeWidth="2" />
      <path fill="#fc3429" d="M-27 0L-3 -6 15 0 -3 6Z" />
      <ellipse cx="2" rx="8" ry="5" fill="#0d1019" stroke="#ffada0" />
      <circle cx="1" r="3.6" fill="#ffcc32" />
      <path d="M3 -3V3" stroke="#253453" strokeWidth="2" />
      <rect x="-37" y="-3" width="3" height="6" fill="#ff6158" />
    </g>
  );
}
