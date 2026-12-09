import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {BODY, FUN, waitForFonts} from './fonts';
import {Body, BubbleField, C, Chip, Fade, Logo, SkyBG, Title, usePop} from './parts';
import {APP_NAME, Step, STEPS, URL} from './process-data';

// 시간표 (30fps): 시작 10초 + 항목마다 20초 + 마무리 10초
const INTRO = 300;
const STEP = 600;
const OUTRO = 300;
export const PROCESS_FRAMES = INTRO + STEPS.length * STEP + OUTRO;

// ── 시작 ──
const Intro: React.FC = () => {
	const a = usePop(6, 9);
	const b = usePop(30);
	const marks: [string, string][] = [
		['11월 26일', '첫 버전'],
		['12월 3일', '수업 4개 · 우리 반'],
		['12월 6일', '상상 놀이터 2'],
		['12월 8일', '방울 그림 다듬기'],
		['12월 9일', '지금 모습'],
	];
	return (
		<AbsoluteFill>
			<SkyBG />
			<BubbleField count={14} seed="p-intro" emoji />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 40}}>
				<div style={{transform: `scale(${a})`}}>
					<Logo scale={0.9} />
				</div>
				<Title size={84} color="#fff" style={{transform: `scale(${b})`, WebkitTextStroke: `10px ${C.ink}`, paintOrder: 'stroke fill'}}>
					AI와 함께 만든 과정
				</Title>
				<div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10}}>
					{marks.map(([d, t], i) => (
						<Mark key={d} delay={70 + i * 22} date={d} text={t} last={i === marks.length - 1} />
					))}
				</div>
				<IntroLine />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
const Mark: React.FC<{delay: number; date: string; text: string; last: boolean}> = ({delay, date, text, last}) => {
	const v = usePop(delay);
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: Math.min(1, v * 1.5), transform: `translateY(${(1 - v) * 30}px)`}}>
			<div style={{background: '#fff', border: `5px solid ${C.ink}`, borderRadius: 26, boxShadow: `0 8px 0 ${C.ink}`, padding: '12px 26px', textAlign: 'center'}}>
				<Title size={40} color={C.violet}>
					{date}
				</Title>
				<Body size={28}>{text}</Body>
			</div>
			{last ? null : <Title size={50} color="#fff" style={{WebkitTextStroke: `6px ${C.ink}`, paintOrder: 'stroke fill'}}>→</Title>}
		</div>
	);
};
const IntroLine: React.FC = () => {
	const v = usePop(190);
	return (
		<div style={{opacity: v, transform: `scale(${0.9 + v * 0.1})`, marginTop: 20}}>
			<Chip bg={C.sun} size={42}>
				고치기 전 → 고친 후, 바꾼 {STEPS.length}가지를 볼게요
			</Chip>
		</div>
	);
};

// ── 항목 하나: 전·후 나란히 + 요청과 이유 자막 ──
const Panel: React.FC<{src: string; label: string; date: string; text: string; after?: boolean; delay: number; focusY?: number}> = ({src, label, date, text, after, delay, focusY}) => {
	const f = useCurrentFrame();
	const v = usePop(delay);
	const pan = focusY === undefined ? 0 : interpolate(f, [delay + 30, STEP - 20], [0, 10], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<div style={{width: 860, display: 'flex', flexDirection: 'column', gap: 16, opacity: Math.min(1, v * 1.4), transform: `translateY(${(1 - v) * 50}px) scale(${0.92 + v * 0.08})`}}>
			<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
				<Chip bg={after ? C.sun : '#e9e6f5'} size={34}>
					{label}
				</Chip>
				<Body size={30} color="#5a5490">
					{date}
				</Body>
			</div>
			<div style={{height: 500, borderRadius: 28, border: `6px solid ${C.ink}`, boxShadow: `0 12px 0 ${after ? C.coral : '#9a96b8'}`, overflow: 'hidden', background: '#fff', position: 'relative'}}>
				<Img
					src={staticFile(`process/${src}.jpg`)}
					style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `50% ${(focusY ?? 0) + pan}%`}}
				/>
				{after ? null : <div style={{position: 'absolute', inset: 0, background: '#ffffff10'}} />}
			</div>
			<Body size={29} style={{minHeight: 84}}>
				<b style={{fontFamily: FUN, fontWeight: 400, color: after ? C.coral : '#7a76a0'}}>{after ? '내가 바꾼 것 ' : 'AI가 처음 준 것 '}</b>
				{text}
			</Body>
		</div>
	);
};

const Subtitle: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => {
	const f = useCurrentFrame();
	if (f < from || f > to) return null;
	const o = interpolate(f, [from, from + 8, to - 8, to], [0, 1, 1, 0]);
	const y = interpolate(f, [from, from + 10], [24, 0], {extrapolateRight: 'clamp'});
	return <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, display: 'flex', justifyContent: 'center', opacity: o, transform: `translateY(${y}px)`}}>{children}</div>;
};

const AskBubble: React.FC<{text: string; i: number; n: number}> = ({text, i, n}) => (
	<div style={{display: 'flex', alignItems: 'flex-end', gap: 22, maxWidth: 1700}}>
		<div style={{flex: 'none', width: 104, height: 104, borderRadius: '50%', background: '#c9f3e6', border: `5px solid ${C.ink}`, display: 'grid', placeItems: 'center', fontSize: 60}}>🧑‍🏫</div>
		<div style={{background: '#fff', border: `5px solid ${C.ink}`, borderRadius: '34px 34px 34px 6px', boxShadow: `0 10px 0 ${C.ink}`, padding: '18px 34px 22px'}}>
			<div style={{fontFamily: FUN, fontSize: 28, color: C.violet}}>
				💬 내가 AI에게 한 요청 {n > 1 ? `(${i + 1}/${n})` : ''}
			</div>
			<div style={{fontFamily: BODY, fontSize: 40, color: C.ink, lineHeight: 1.4, marginTop: 4}}>“{text}”</div>
		</div>
	</div>
);

const WhyBar: React.FC<{text: string}> = ({text}) => (
	<div style={{display: 'flex', alignItems: 'center', gap: 26, maxWidth: 1720, background: '#fff6c2', border: `5px solid ${C.ink}`, borderRadius: 34, boxShadow: `0 10px 0 ${C.ink}`, padding: '20px 36px'}}>
		<div style={{flex: 'none', fontFamily: FUN, fontSize: 40, color: C.ink, background: C.sun, border: `4px solid ${C.ink}`, borderRadius: 999, padding: '6px 24px'}}>💡 바꾼 이유</div>
		<div style={{fontFamily: BODY, fontSize: 40, color: C.ink, lineHeight: 1.4}}>{text}</div>
	</div>
);

const StepScene: React.FC<{s: Step; idx: number}> = ({s, idx}) => {
	const t = usePop(4);
	const arrow = usePop(56);
	const askStart = 80,
		whyStart = 440;
	const per = (whyStart - askStart) / s.asks.length;
	return (
		<Fade dur={STEP} inF={10} outF={10}>
			<SkyBG tone="soft" />
			<BubbleField count={7} seed={`p-${s.n}`} />
			<AbsoluteFill style={{alignItems: 'center'}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 30, transform: `scale(${t})`}}>
					<Chip bg="#fff" size={32}>
						{idx + 1} / {STEPS.length}
					</Chip>
					<Title size={66}>
						{s.emoji} {s.title}
					</Title>
				</div>
				<div style={{display: 'flex', alignItems: 'flex-start', gap: 40, marginTop: 22, position: 'relative'}}>
					<Panel src={s.before} label="고치기 전" date={s.beforeDate} text={s.first} delay={14} focusY={s.focusY} />
					<div style={{position: 'absolute', left: '50%', top: 300, transform: `translate(-50%, -50%) scale(${arrow})`, zIndex: 2}}>
						<div style={{width: 96, height: 96, borderRadius: '50%', background: C.coral, border: `5px solid ${C.ink}`, display: 'grid', placeItems: 'center', fontFamily: FUN, fontSize: 60, color: '#fff', boxShadow: `0 6px 0 ${C.ink}`}}>→</div>
					</div>
					<Panel src={s.after} label="고친 후" date={s.afterDate} text={s.changed} after delay={44} focusY={s.focusY} />
				</div>
			</AbsoluteFill>
			{s.asks.map((a, i) => (
				<Subtitle key={i} from={askStart + i * per} to={askStart + (i + 1) * per}>
					<AskBubble text={a} i={i} n={s.asks.length} />
				</Subtitle>
			))}
			<Subtitle from={whyStart} to={STEP}>
				<WhyBar text={s.why} />
			</Subtitle>
		</Fade>
	);
};

// ── 마무리 ──
const Outro: React.FC = () => {
	const a = usePop(6);
	const b = usePop(120);
	return (
		<AbsoluteFill>
			<SkyBG />
			<BubbleField count={16} seed="p-out" emoji />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 34}}>
				<Title size={70} color="#fff" style={{transform: `scale(${a})`, WebkitTextStroke: `10px ${C.ink}`, paintOrder: 'stroke fill', textAlign: 'center'}}>
					AI가 처음 준 것에서 시작해
					<br />
					1학년 눈높이로 하나씩 고쳤어요
				</Title>
				<div style={{display: 'flex', gap: 22}}>
					{STEPS.map((s, i) => (
						<Thumb key={s.n} s={s} delay={36 + i * 12} />
					))}
				</div>
				<div style={{opacity: b, transform: `translateY(${(1 - b) * 30}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
					<Logo scale={0.62} />
					<Chip bg={C.sun} size={38}>
						🔗 {URL}
					</Chip>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
const Thumb: React.FC<{s: Step; delay: number}> = ({s, delay}) => {
	const v = usePop(delay);
	return (
		<div style={{width: 270, transform: `scale(${v}) rotate(${(1 - v) * 8}deg)`, textAlign: 'center'}}>
			<div style={{height: 160, borderRadius: 20, border: `5px solid ${C.ink}`, overflow: 'hidden', boxShadow: `0 8px 0 ${C.ink}`, background: '#fff'}}>
				<Img src={staticFile(`process/${s.after}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `50% ${s.focusY ?? 0}%`}} />
			</div>
			<Body size={28} color="#fff" style={{marginTop: 10, fontFamily: FUN, WebkitTextStroke: `5px ${C.ink}`, paintOrder: 'stroke fill'}}>
				{s.emoji} {s.title.replace('놀이터 2 · ', '')}
			</Body>
		</div>
	);
};

waitForFonts(
	[APP_NAME, URL, 'AI와 함께 만든 과정 11월 26일 12월 3일 6일 8일 9일 방울 그림 다듬기 첫 버전 수업 4개 · 우리 반 상상 놀이터 2 지금 모습 고치기 전 → 고친 후, 바꾼 가지를 볼게요 내가 AI에게 한 요청 바꾼 이유 AI가 처음 준 것 내가 바꾼 것 에서 시작해 1학년 눈높이로 하나씩 고쳤어요 “” () / 0123456789', ...STEPS.flatMap((s) => [s.title, s.first, s.changed, s.why, ...s.asks])].join(' '),
);

export const Process: React.FC = () => (
	<AbsoluteFill style={{background: C.sky}}>
		<Audio src={staticFile('music-process.wav')} volume={0.6} />
		<Sequence durationInFrames={INTRO}>
			<Fade dur={INTRO} inF={0} outF={10}>
				<Intro />
			</Fade>
		</Sequence>
		{STEPS.map((s, i) => (
			<Sequence key={s.n} from={INTRO + i * STEP} durationInFrames={STEP}>
				<StepScene s={s} idx={i} />
			</Sequence>
		))}
		<Sequence from={INTRO + STEPS.length * STEP} durationInFrames={OUTRO}>
			<Fade dur={OUTRO} outF={24}>
				<Outro />
			</Fade>
		</Sequence>
	</AbsoluteFill>
);
