import React from "react";
const seq = (n) => Array.from({ length: n }, (_, i) => i);
function Plate({ x, y, w, h, dark, children }) {
  const d = w * 0.5;
  return (
    <g
      transform={"translate(" + x + " " + y + ")"}
      stroke={dark ? "#151515" : "#898989"}
      strokeWidth=".85"
      strokeLinejoin="round"
    >
      <path
        d={`M${-w} 0v${h}l${w} ${d}v${-h}Z`}
        fill={dark ? "#373737" : "url(#metal)"}
      />
      <path
        d={`M${w} 0v${h}l${-w} ${d}v${-h}Z`}
        fill={dark ? "#161616" : "#e1e1e1"}
      />
      <path
        d={`M${-w} 0L0 ${-d} ${w} 0 0 ${d}Z`}
        fill={dark ? "#202020" : "#fff"}
      />
      {children}
    </g>
  );
}
export default function Loom({ tier }) {
  return (
    <svg
      className="loom"
      viewBox="0 0 1200 380"
      aria-label={
        "Bitloom encoding model weights into the " + tier + "-bit tier"
      }
      role="img"
    >
      <defs>
        <pattern id="grid" width="64" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M0 0L64 32M0 32L64 0"
            fill="none"
            stroke="#d8d8d8"
            strokeWidth=".8"
            strokeDasharray="2 3"
          />
        </pattern>
        <linearGradient id="metal">
          <stop stopColor="#eee" />
          <stop offset="1" stopColor="#fafafa" />
        </linearGradient>
        <radialGradient id="fade">
          <stop offset=".45" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="vignette">
          <ellipse cx="600" cy="200" rx="620" ry="207" fill="url(#fade)" />
        </mask>
        <filter id="blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation=".11" />
        </filter>
      </defs>
      <g mask="url(#vignette)">
        <path fill="url(#grid)" d="M0 0H1200V380H0z" />
        {[-1, 1].map((k) => (
          <g
            key={k}
            transform={"translate(600 220) scale(" + k + " 1)"}
            stroke="#969696"
            fill="none"
          >
            {seq(7).map((i) => (
              <path key={i} d={`M60 ${20 + i * 10}l124 -62h105l185 -92.5`} />
            ))}
            {seq(4).map((i) => (
              <path key={i} d={`M${50 + i * 14} -30l-90 -45v-50l-160 -80`} />
            ))}
            <path d="M82 36l104 52h84l88 44m-290 -88 112 56h76l124 62M315 20l136 68h102" />
            {seq(3).map((i) => (
              <circle
                key={i}
                cx={205 + i * 36}
                cy={-42 + i * 30}
                r="4"
                fill="white"
                stroke="#111"
              />
            ))}
          </g>
        ))}
      </g>
      {[
        [600, 242, 180],
        [264, 205, 115],
        [936, 205, 115],
      ].map(([x, y, w]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${w} ${w / 2})`}
          d="M-1 0L0 -1 1 0 0 1Z"
          fill="#111"
          opacity=".21"
          filter="none"
          style={{ filter: "url(#blur)" }}
        />
      ))}
      <Plate x={600} y={211} w={171} h={13} />
      <Plate x={600} y={198} w={161} h={12} dark />
      {[-1, 1].map((k) => (
        <g key={k} transform={"translate(600 198) scale(" + k + " 1)"}>
          {seq(22).map((i) => (
            <path
              key={i}
              transform={`translate(${10 + 6.8 * i} ${76 - 3.4 * i})`}
              d="M0 0v14l8 4"
              stroke="#aaa"
              strokeWidth="3"
              fill="none"
            />
          ))}
        </g>
      ))}
      <Plate x={600} y={170} w={148} h={24}>
        {seq(17).map((i) => (
          <path
            key={i}
            d={`M${-137 + i * 5} ${12 + i * 2.5}v13`}
            stroke="#333"
            strokeWidth="2"
          />
        ))}
        {seq(3).map((i) => (
          <circle
            key={i}
            cx={101 + i * 10}
            cy={35 - i * 5}
            r="2.4"
            fill={i === 2 ? "#09935d" : "#333"}
            stroke="none"
          />
        ))}
      </Plate>
      {seq(4).map((i) => (
        <Plate key={i} x={600} y={158 - 10 * i} w={143} h={7} dark />
      ))}
      <Plate x={600} y={105} w={153} h={20}>
        <path d="M-141 0L0 -70.5 141 0 0 70.5Z" fill="none" stroke="#ccc" />
        <g transform="matrix(1 .5 -1 .5 0 -5)" stroke="none">
          <g fill="#141414">
            {seq(3).map((i) => (
              <rect
                key={i}
                x={-36 + i * 26}
                y={-30}
                width="20"
                height="60"
                transform="skewY(-16)"
              />
            ))}
          </g>
        </g>
        <text
          transform="matrix(1 -.5 0 1 54 64)"
          fontSize="11"
          stroke="none"
          fontWeight="600"
          letterSpacing="2"
        >
          BITLOOM
        </text>
      </Plate>
      {[264, 936].map((x) => (
        <g key={x}>
          <Plate x={x} y={198} w={109} h={10} />
          <Plate x={x} y={190} w={100} h={6} dark />
          <g key={x === 936 ? tier : 0} className="planes">
            {seq(x === 264 ? 8 : tier).map((i) => (
              <Plate key={i} x={x} y={181 - i * 11} w={89} h={6}>
                {i === (x === 264 ? 8 : tier) - 1 && (
                  <g transform="matrix(1 .5 -1 .5 0 -38)" stroke="none">
                    {seq(12).map((j) =>
                      seq(12).map((l) => (
                        <rect
                          key={j * 12 + l}
                          x={j * 6.45}
                          y={l * 6.45}
                          width="5"
                          height="5"
                          fill="#151515"
                          opacity={
                            x === 264
                              ? 0.12 + 0.88 * Math.sin(j * 23 + l * 16) ** 2
                              : (j * 7 + l * 3) % 8 < tier
                                ? 0.9
                                : 0.09
                          }
                        />
                      )),
                    )}
                  </g>
                )}
              </Plate>
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}
