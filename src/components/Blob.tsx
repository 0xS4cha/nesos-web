import { useAnimationFrame, useInView, useReducedMotion, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { blend, outline, shapeOf, type Shape } from "../lib/companion";
import { colors, type ColorName } from "../strings";

export type Friend = { name: string; color: ColorName };

type Props = { friend: Friend; gazeX?: MotionValue<number>; gazeY?: MotionValue<number>; label?: string; className?: string };

export function Blob({ friend, gazeX, gazeY, label, className }: Props) {
  const svg = useRef<SVGSVGElement>(null), body = useRef<SVGPathElement>(null), eyes = useRef<(SVGRectElement | null)[]>([]);
  const isSeen = useInView(svg, { margin: "20%" });
  const isStill = useReducedMotion();
  const target = shapeOf(friend.name);
  const shape = useRef<Shape>(target);

  const draw = (time: number) => {
    const { spacing, height, tilt } = shape.current;
    body.current?.setAttribute("d", outline(shape.current, isStill ? 0 : time * 0.5));
    const open = !isStill && time % 3.7 > 3.57 ? 2 : height;
    eyes.current.forEach((eye, index) => {
      const x = (gazeX?.get() ?? 0) * 4.2 + (index ? 1 : -1) * spacing, y = -1.5 + (gazeY?.get() ?? 0) * 4;
      eye?.setAttribute("y", String(-open / 2));
      eye?.setAttribute("height", String(open));
      eye?.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${((tilt * 180) / Math.PI).toFixed(2)})`);
    });
  };
  useAnimationFrame((time, delta) => {
    if (!isSeen || isStill) return;
    shape.current = blend(shape.current, target, 1 - Math.exp(-delta / 110));
    draw(time / 1000);
  });
  useEffect(() => {
    if (!isStill) return;
    shape.current = shapeOf(friend.name);
    draw(0);
  }, [friend.name, isStill]);

  const { spacing, height, tilt } = target;
  return (
    <svg ref={svg} viewBox="-22 -20 44 40" className={`overflow-visible ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={!label}>
      <path ref={body} d={outline(target, 0)} fill={colors[friend.color]} className="transition-[fill] duration-300" />
      {[-1, 1].map((side, index) => (
        <rect
          key={side} ref={(eye) => { eyes.current[index] = eye; }} x={-1.8} y={-height / 2} width={3.6} height={height} rx={1.8}
          fill={friend.color === "black" ? "#fff" : "#12121a"} className="transition-[fill] duration-300"
          transform={`translate(${side * spacing} -1.5) rotate(${(tilt * 180) / Math.PI})`}
        />
      ))}
    </svg>
  );
}
