import React from 'react';
import {AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BODY, FUN} from './fonts';

export const C = {
	ink: '#2b2463',
	violet: '#7c6cf2',
	coral: '#ff6b8b',
	sun: '#ffd23f',
	mint: '#5fe0c0',
	paper: '#fffdf7',
	sky: '#eef4ff',
};

// 튀어나오는 움직임 (0 → 1)
export const usePop = (delay = 0, damping = 11) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: frame - delay, fps, config: {damping, stiffness: 140, mass: 0.7}});
};

// 장면 앞뒤를 부드럽게
export const Fade: React.FC<{dur: number; inF?: number; outF?: number; children: React.ReactNode}> = ({dur, inF = 8, outF = 8, children}) => {
	const f = useCurrentFrame();
	const o = Math.min(inF ? interpolate(f, [0, inF], [0, 1], {extrapolateRight: 'clamp'}) : 1, outF ? interpolate(f, [dur - outF, dur], [1, 0], {extrapolateLeft: 'clamp'}) : 1);
	return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

// 무지갯빛 비눗방울
export const Bubble: React.FC<{size: number; x: number; y: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({size, x, y, children, style}) => (
	<div
		style={{
			position: 'absolute',
			left: x - size / 2,
			top: y - size / 2,
			width: size,
			height: size,
			borderRadius: '50%',
			background:
				'radial-gradient(circle at 32% 28%, #ffffffee 0 9%, transparent 11%), radial-gradient(circle at 50% 50%, #ffffff18 55%, #c9f3ff55 72%, #ffc2e299 86%, #ffe66dcc 97%, #ffffffaa 100%)',
			boxShadow: 'inset 0 0 0 2px #ffffffaa',
			display: 'grid',
			placeItems: 'center',
			fontSize: size * 0.5,
			...style,
		}}
	>
		{children}
	</div>
);

// 천천히 떠오르는 방울들 (배경)
export const BubbleField: React.FC<{count?: number; seed?: string; emoji?: boolean}> = ({count = 16, seed = 'b', emoji = false}) => {
	const f = useCurrentFrame();
	const E = ['🌸', '⭐', '🐟', '🦋', '🎈', '🌈', '🐱', '🍓', '🚀', '🎵'];
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			{new Array(count).fill(0).map((_, i) => {
				const r = (k: string) => random(`${seed}-${i}-${k}`);
				const size = 50 + r('s') * 120;
				const speed = 0.6 + r('v') * 1.2;
				const y = 1080 + size - ((f * speed + r('y') * 1400) % (1080 + size * 2 + 200));
				const x = r('x') * 1920 + Math.sin(f / 40 + i) * 18;
				return (
					<Bubble key={i} size={size} x={x} y={y} style={{opacity: 0.9}}>
						{emoji ? <span style={{fontSize: size * 0.42, opacity: 0.85}}>{E[i % E.length]}</span> : null}
					</Bubble>
				);
			})}
		</AbsoluteFill>
	);
};

export const SkyBG: React.FC<{tone?: 'dusk' | 'day' | 'soft'}> = ({tone = 'dusk'}) => {
	const bg =
		tone === 'dusk'
			? 'linear-gradient(180deg, #6a5ae0 0%, #9d8cff 40%, #ffc9e6 80%, #ffe8c9 100%)'
			: tone === 'day'
				? 'linear-gradient(180deg, #8fd3ff 0%, #c9ecff 55%, #fff6dc 100%)'
				: 'linear-gradient(180deg, #f3efff 0%, #eef4ff 100%)';
	return <AbsoluteFill style={{background: bg}} />;
};

// 로고: 두근두근 상상 놀이터
export const Logo: React.FC<{scale?: number; num?: string}> = ({scale = 1, num}) => (
	<div
		style={{
			display: 'inline-flex',
			alignItems: 'center',
			gap: 22 * scale,
			background: C.paper,
			border: `${6 * scale}px solid ${C.ink}`,
			borderRadius: 44 * scale,
			padding: `${14 * scale}px ${40 * scale}px ${20 * scale}px`,
			boxShadow: `0 ${12 * scale}px 0 ${C.ink}`,
			transform: 'rotate(-2deg)',
			fontFamily: FUN,
			fontSize: 92 * scale,
			lineHeight: 1.1,
			whiteSpace: 'nowrap',
		}}
	>
		<span style={{color: C.violet}}>두근두근</span>
		<span style={{color: C.coral}}>상상 놀이터</span>
		{num ? (
			<Bubble size={110 * scale} x={0} y={0} style={{position: 'relative', left: 0, top: 0, border: `${4 * scale}px solid ${C.ink}`, color: '#fff', fontSize: 70 * scale, WebkitTextStroke: `${6 * scale}px ${C.ink}`, paintOrder: 'stroke fill'}}>
				{num}
			</Bubble>
		) : null}
	</div>
);

export const Title: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 86, color = C.ink, style}) => (
	<div style={{fontFamily: FUN, fontSize: size, color, lineHeight: 1.15, ...style}}>{children}</div>
);

export const Body: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 40, color = C.ink, style}) => (
	<div style={{fontFamily: BODY, fontSize: size, color, lineHeight: 1.45, ...style}}>{children}</div>
);

export const Chip: React.FC<{children: React.ReactNode; bg?: string; color?: string; size?: number}> = ({children, bg = C.sun, color = C.ink, size = 34}) => (
	<span
		style={{
			display: 'inline-block',
			fontFamily: FUN,
			fontSize: size,
			background: bg,
			color,
			border: `4px solid ${C.ink}`,
			borderRadius: 999,
			padding: `${size * 0.18}px ${size * 0.7}px`,
			boxShadow: `0 6px 0 ${C.ink}`,
			whiteSpace: 'nowrap',
		}}
	>
		{children}
	</span>
);

// 웹사이트 화면: 테두리 + 천천히 다가가는 움직임
export const Screen: React.FC<{
	src: string;
	dur: number;
	width: number;
	zoom?: number;
	focus?: [number, number];
	style?: React.CSSProperties;
}> = ({src, dur, width, zoom = 1, focus = [50, 50], style}) => {
	const f = useCurrentFrame();
	const z = zoom * interpolate(f, [0, dur], [1, 1.06]);
	const height = (width * 9) / 16;
	return (
		<div
			style={{
				width,
				height,
				borderRadius: 34,
				border: `7px solid ${C.ink}`,
				boxShadow: `0 14px 0 ${C.ink}, 0 40px 60px -20px #1b145099`,
				overflow: 'hidden',
				background: '#fff',
				position: 'relative',
				...style,
			}}
		>
			<Img
				src={staticFile(`shots/${src}.jpg`)}
				style={{
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					transform: `scale(${z})`,
					transformOrigin: `${focus[0]}% ${focus[1]}%`,
				}}
			/>
		</div>
	);
};
