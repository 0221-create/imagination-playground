import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {waitForFonts} from './fonts';
import {Body, Bubble, BubbleField, C, Chip, Fade, Logo, Screen, SkyBG, Title, usePop} from './parts';

// 장면 시간표 (30fps)
const T = {
	open: [0, 135],
	who: [135, 330],
	good: [330, 570],
	one: [570, 990],
	two: [990, 1440],
	cls: [1440, 1650],
	end: [1650, 1800],
} as const;
export const TRAILER_FRAMES = 1800;

// ── 1. 시작: 로고 ──
const Opening: React.FC = () => {
	const f = useCurrentFrame();
	const p = usePop(8, 9);
	const s = usePop(38);
	const n1 = usePop(62),
		n2 = usePop(74);
	const zoom = interpolate(f, [0, 135], [1.0, 1.08]);
	return (
		<AbsoluteFill>
			{/* 배경: 사이트 머리 그림의 3D 상상 놀이터 */}
			<AbsoluteFill style={{overflow: 'hidden'}}>
				<Img src={staticFile('opening-bg.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, transformOrigin: '50% 60%'}} />
			</AbsoluteFill>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, #ffffff00 0%, #ffffff22 45%, #ffffff00 70%)'}} />
			<BubbleField count={10} seed="open" emoji />
			<AbsoluteFill style={{alignItems: 'center', paddingTop: 120, flexDirection: 'column', gap: 40}}>
				<div style={{transform: `scale(${p})`}}>
					<Logo scale={1.15} />
				</div>
				<div style={{opacity: s, transform: `translateY(${(1 - s) * 30}px)`}}>
					<Chip bg="#fff" size={46}>
						초등 1학년 「상상」 수업 놀이터
					</Chip>
				</div>
				<div style={{display: 'flex', gap: 40, marginTop: 4}}>
					{[
						['1', n1],
						['2', n2],
					].map(([t, v]) => (
						<Bubble key={t as string} size={150} x={0} y={0} style={{position: 'relative', left: 0, top: 0, transform: `scale(${v})`, border: `5px solid ${C.ink}`, fontFamily: "'Jua'", color: '#fff', fontSize: 90, WebkitTextStroke: `7px ${C.ink}`, paintOrder: 'stroke fill', background: 'radial-gradient(circle at 32% 28%, #ffffffee 0 9%, transparent 11%), radial-gradient(circle at 50% 50%, #c9f3ffcc 55%, #9be7ffdd 72%, #ffc2e2ee 88%, #ffe66d 100%)'}}>
							{t as string}
						</Bubble>
					))}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ── 2. 누가 쓰나요? ──
const Who: React.FC = () => {
	const t = usePop(4);
	const a = usePop(22),
		b = usePop(40);
	const card = (v: number, emoji: string, who: string, lines: string[], bg: string) => (
		<div
			style={{
				width: 820,
				background: '#fff',
				border: `7px solid ${C.ink}`,
				borderRadius: 48,
				boxShadow: `0 14px 0 ${C.ink}`,
				padding: '54px 60px 60px',
				transform: `scale(${v}) rotate(${(1 - v) * -6}deg)`,
				opacity: Math.min(1, v * 1.4),
			}}
		>
			<div style={{display: 'flex', alignItems: 'center', gap: 26}}>
				<div style={{width: 150, height: 150, borderRadius: '50%', background: bg, border: `5px solid ${C.ink}`, display: 'grid', placeItems: 'center', fontSize: 90}}>{emoji}</div>
				<Title size={80}>{who}</Title>
			</div>
			<div style={{marginTop: 30, display: 'flex', flexDirection: 'column', gap: 10}}>
				{lines.map((l) => (
					<Body key={l} size={44}>
						✔ {l}
					</Body>
				))}
			</div>
		</div>
	);
	return (
		<AbsoluteFill>
			<SkyBG tone="day" />
			<BubbleField count={10} seed="who" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
				<Title size={104} style={{transform: `scale(${t})`}}>
					누가 쓰나요?
				</Title>
				<div style={{display: 'flex', gap: 70, marginTop: 70}}>
					{card(a, '🧒', '1학년 어린이', ['글을 몰라도 듣고 누르며 놀아요', '그리고, 만들고, 게임하며 상상해요', '모은 별로 신나게 도전해요'], '#ffe39a')}
					{card(b, '🧑‍🏫', '선생님', ['8가지 상상 수업 활동과 활동지', '온라인 학급으로 작품을 받아요', '한마디 남기고 우리 반에 전시해요'], '#c9f3e6')}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ── 3. 무엇이 좋을까요? ──
const Good: React.FC = () => {
	const t = usePop(4);
	const items: [string, string, string, string][] = [
		['🌐', '설치 없이 바로', '주소 하나로 컴퓨터·태블릿 어디서나', '#c9ecff'],
		['🔊', '듣고 누르는 놀이', '안내 음성, 진짜 동물 소리, 별 모으기', '#ffe39a'],
		['🧩', '8가지 상상 주제', '주제마다 만들기 활동과 게임이 함께', '#ffd6e6'],
		['🏫', '우리 반이 함께', '선생님께 보내고 전시관에서 같이 봐요', '#c9f3e6'],
	];
	return (
		<AbsoluteFill>
			<SkyBG tone="soft" />
			<BubbleField count={10} seed="good" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
				<Title size={104} style={{transform: `scale(${t})`}}>
					무엇이 좋을까요?
				</Title>
				<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 64}}>
					{items.map(([e, h, d, bg], i) => (
					<Benefit key={h} delay={24 + i * 34} emoji={e} head={h} desc={d} bg={bg} />
					))}
				</div>
				<GoodLine />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
const GoodLine: React.FC = () => {
	const v = usePop(150);
	return (
		<div style={{marginTop: 54, opacity: Math.min(1, v * 1.4), transform: `translateY(${(1 - v) * 40}px) scale(${0.9 + v * 0.1})`}}>
			<Chip bg={C.sun} size={50}>
				✨ 실제 수업에서 할 수 없는 상상 활동을 이곳에서 실현해봐요
			</Chip>
		</div>
	);
};
const Benefit: React.FC<{delay: number; emoji: string; head: string; desc: string; bg: string}> = ({delay, emoji, head, desc, bg}) => {
	const v = usePop(delay);
	return (
		<div
			style={{
				width: 830,
				display: 'flex',
				alignItems: 'center',
				gap: 30,
				background: '#fff',
				border: `6px solid ${C.ink}`,
				borderRadius: 40,
				boxShadow: `0 12px 0 ${C.ink}`,
				padding: '38px 40px',
				transform: `translateY(${(1 - v) * 60}px) scale(${0.85 + v * 0.15})`,
				opacity: Math.min(1, v * 1.5),
			}}
		>
			<div style={{flex: 'none', width: 128, height: 128, borderRadius: 36, background: bg, border: `5px solid ${C.ink}`, display: 'grid', placeItems: 'center', fontSize: 74}}>{emoji}</div>
			<div>
				<Title size={62}>{head}</Title>
				<Body size={33} style={{marginTop: 6}}>
					{desc}
				</Body>
			</div>
		</div>
	);
};

// ── 4·5. 놀이터 화면 소개 ──
type Shot = {src: string; chip: string; head: string; desc: string; zoom?: number; focus?: [number, number]};
const ShowShot: React.FC<{s: Shot; dur: number; tag: string; tagBg: string; side: 'left' | 'right'}> = ({s, dur, tag, tagBg, side}) => {
	const f = useCurrentFrame();
	const v = usePop(2);
	const slide = interpolate(f, [0, 14], [side === 'left' ? -80 : 80, 0], {extrapolateRight: 'clamp'});
	const caption = (
		<div style={{width: 640, display: 'flex', flexDirection: 'column', gap: 22, transform: `translateX(${-slide}px)`, opacity: v}}>
			<div>
				<Chip bg={tagBg} size={30}>
					{tag}
				</Chip>
			</div>
			<Title size={80}>{s.chip}</Title>
			<Body size={44}>{s.desc}</Body>
			<Title size={44} color={C.violet}>
				{s.head}
			</Title>
		</div>
	);
	return (
		<Fade dur={dur} inF={6} outF={6}>
			<AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 64, padding: '0 70px'}}>
				{side === 'right' ? caption : null}
				<div style={{transform: `translateX(${slide}px)`}}>
					<Screen src={s.src} dur={dur} width={1120} zoom={s.zoom} focus={s.focus} />
				</div>
				{side === 'left' ? caption : null}
			</AbsoluteFill>
		</Fade>
	);
};

const Section: React.FC<{intro: Shot; introDur: number; shots: Shot[]; each: number; tag: string; tagBg: string; tone: 'day' | 'dusk' | 'soft'}> = ({intro, introDur, shots, each, tag, tagBg, tone}) => (
	<AbsoluteFill>
		<SkyBG tone={tone} />
		<BubbleField count={8} seed={tag} />
		<Sequence durationInFrames={introDur}>
			<SectionIntro s={intro} dur={introDur} tag={tag} tagBg={tagBg} />
		</Sequence>
		{shots.map((s, i) => (
			<Sequence key={s.src} from={introDur + i * each} durationInFrames={each}>
				<ShowShot s={s} dur={each} tag={tag} tagBg={tagBg} side={i % 2 ? 'right' : 'left'} />
			</Sequence>
		))}
	</AbsoluteFill>
);
const SectionIntro: React.FC<{s: Shot; dur: number; tag: string; tagBg: string}> = ({s, dur, tag, tagBg}) => {
	const v = usePop(2);
	const w = usePop(12);
	return (
		<Fade dur={dur} inF={6} outF={6}>
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
				<div style={{transform: `scale(${0.9 + w * 0.1})`, opacity: w}}>
					<Screen src={s.src} dur={dur} width={1400} zoom={s.zoom} focus={s.focus} style={{marginTop: 30}} />
				</div>
				<div style={{position: 'absolute', top: 36, transform: `scale(${v})`}}>
					<Chip bg={tagBg} size={64}>
						{tag}
					</Chip>
				</div>
				<div style={{position: 'absolute', bottom: 56, transform: `translateY(${(1 - w) * 40}px)`, opacity: w}}>
					<Chip bg="#fff" size={44}>
						{s.desc}
					</Chip>
				</div>
			</AbsoluteFill>
		</Fade>
	);
};

const ONE: Shot[] = [
	{src: 'p1-shapes-top', chip: '🔶 모양 공방', head: '여러 가지 모양이 살아난다면', desc: '모양 조각을 붙여 움직이는 친구를 만들어요', zoom: 1.45, focus: [50, 100]},
	{src: 'p1-toys', chip: '🧸 장난감 무대', head: '장난감이 춤을 춘다면', desc: '나만의 장난감이 노래에 맞춰 춤을 춰요', zoom: 1.4, focus: [45, 100]},
	{src: 'p1-observe-top', chip: '🔍 관찰 탐정', head: '여기저기에서 본다면', desc: '보는 자리에 따라 달라지는 모습을 찾아요', zoom: 1.45, focus: [50, 100]},
	{src: 'p1-animal', chip: '🦄 동물 연구소', head: '새로운 동물이 나타난다면', desc: '상상 동물을 조립하고 3D로 돌려 봐요', zoom: 1.4, focus: [35, 100]},
];
const TWO: Shot[] = [
	{src: 'p2-bubble-paint', chip: '🫧 비눗방울 그림', head: '비눗방울이 그림이 된다면', desc: '방울을 톡! 터뜨리고 표정을 그려요', zoom: 1.18, focus: [50, 64]},
	{src: 'p2-find', chip: '🎯 그림 찾기 게임', head: '같은 무리를 찾는 2단계까지', desc: '말해 주는 그림이 든 방울만 톡톡!', zoom: 1.18, focus: [50, 64]},
	{src: 'p2-hero-talk', chip: '🦸 나의 히어로', head: '세상을 바꿀 초능력이 생긴다면', desc: '초능력을 고르고 동물 친구와 이야기해요', zoom: 1.18, focus: [50, 64]},
	{src: 'p2-mission', chip: '🌍 세상을 바꿔요', head: '초능력 미션 게임', desc: '알맞은 초능력으로 마을을 도와요', zoom: 1.18, focus: [50, 64]},
	{src: 'p2-hide', chip: '🙈 숨바꼭질', head: '숨바꼭질을 한다면', desc: '꼭꼭 숨은 친구를 찾고, 짝꿍과 숨겨요', zoom: 1.18, focus: [50, 64]},
	{src: 'p2-wand', chip: '🪄 마법봉', head: '무엇이든 바꿀 수 있다면', desc: '색·재료·크기를 바꾸고 날개도 달아요', zoom: 1.18, focus: [50, 64]},
];

// ── 6. 우리 반 ──
const Classroom: React.FC = () => {
	const f = useCurrentFrame();
	const steps = ['🎨 만들기', '📤 선생님께 보내기', '🧑‍🏫 확인·한마디', '🖼️ 우리 반 전시'];
	const shots: [string, number, number][] = [
		['p2-send', 0, 75],
		['class-hub', 70, 145],
		['class-manage', 140, 210],
	];
	return (
		<AbsoluteFill>
			<SkyBG tone="day" />
			<BubbleField count={8} seed="cls" />
			<AbsoluteFill style={{alignItems: 'center', paddingTop: 54}}>
				<Title size={84}>우리 반과 함께해요</Title>
				<div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 26}}>
					{steps.map((s, i) => (
						<Step key={s} delay={10 + i * 16} text={s} last={i === steps.length - 1} />
					))}
				</div>
				<div style={{position: 'relative', width: 1240, height: 698, marginTop: 40}}>
					{shots.map(([src, a, b]) => {
						const zf: Record<string, [number, [number, number]]> = {'p2-send': [1.3, [50, 40]], 'class-hub': [1.12, [50, 100]], 'class-manage': [1.0, [50, 100]]};
						const o = interpolate(f, [a, a + 10, b - 10, b], [0, 1, 1, a === 140 ? 1 : 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
						return (
							<div key={src} style={{position: 'absolute', inset: 0, opacity: o}}>
								<Screen src={src} dur={b - a} width={1240} zoom={zf[src][0]} focus={zf[src][1]} />
							</div>
						);
					})}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
const Step: React.FC<{delay: number; text: string; last: boolean}> = ({delay, text, last}) => {
	const v = usePop(delay);
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${v})`}}>
			<Chip bg="#fff" size={34}>
				{text}
			</Chip>
			{last ? null : <Title size={44} color={C.coral}>→</Title>}
		</div>
	);
};

// ── 7. 마무리 ──
const Ending: React.FC = () => {
	const a = usePop(6, 9);
	const b = usePop(28);
	const c = usePop(48);
	return (
		<AbsoluteFill>
			<SkyBG />
			<BubbleField count={20} seed="end" emoji />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 34}}>
				<div style={{transform: `scale(${a})`}}>
					<Logo scale={0.9} />
				</div>
				<div style={{transform: `scale(${b})`, background: C.paper, border: `6px solid ${C.ink}`, borderRadius: 40, boxShadow: `0 10px 0 ${C.ink}`, padding: '18px 44px', textAlign: 'center'}}>
					<Title size={58} color={C.violet}>
						현실에서 이루어질 수 없는 상상을
					</Title>
					<Title size={58} color={C.coral}>
						상상 놀이터에서 실현해요
					</Title>
				</div>
				<Title size={52} color="#fff" style={{opacity: c, textShadow: `0 5px 0 ${C.ink}`, WebkitTextStroke: `9px ${C.ink}`, paintOrder: 'stroke fill'}}>
					오늘은 어떤 상상을 해 볼까요?
				</Title>
				<div style={{transform: `translateY(${(1 - c) * 40}px)`, opacity: c}}>
					<Chip bg={C.sun} size={42}>
						🔗 0221-create.github.io/imagination-playground
					</Chip>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const ALL_TEXT =
	'두근두근 상상 놀이터 초등 1학년 「상상」 수업 놀이터 누가 쓰나요? 1학년 어린이 선생님 글을 다 몰라도 듣고 누르며 놀아요 그리고, 만들고, 게임하며 상상해요 모은 별로 신나게 도전해요 8가지 상상 수업 활동과 활동지 온라인 학급으로 작품을 받아요 한마디 남기고 우리 반에 전시해요 무엇이 좋을까요? 설치 없이 바로 주소 하나로 교실 컴퓨터·태블릿 어디서나 듣고 누르는 놀이 안내 음성, 진짜 동물 소리, 별 모으기 8가지 상상 주제 주제마다 만들기 활동과 게임이 함께 우리 반이 함께 선생님께 보내고 전시관·무대에서 같이 봐요 상상 놀이터 1 2 네 가지 상상 수업 새로 나온 놀이와 게임 ' +
	[...ONE, ...TWO].map((s) => s.chip + s.head + s.desc).join(' ') +
	' 실제 수업에서 할 수 없는 상상 활동을 이곳에서 실현해봐요 ✨ 우리 반과 함께해요 만들기 선생님께 보내기 확인·한마디 우리 반 전시 현실에서 이루어질 수 없는 상상을 상상 놀이터에서 실현해요 오늘은 어떤 상상을 해 볼까요? 0221-create.github.io/imagination-playground ✔ → 「」';
waitForFonts(ALL_TEXT);

const seq = (k: keyof typeof T) => ({from: T[k][0], durationInFrames: T[k][1] - T[k][0]});

export const Trailer: React.FC = () => (
	<AbsoluteFill style={{background: C.sky}}>
		<Audio src={staticFile('music-trailer.wav')} />
		<Sequence {...seq('open')}>
			<Fade dur={135} inF={0}>
				<Opening />
			</Fade>
		</Sequence>
		<Sequence {...seq('who')}>
			<Fade dur={195}>
				<Who />
			</Fade>
		</Sequence>
		<Sequence {...seq('good')}>
			<Fade dur={240}>
				<Good />
			</Fade>
		</Sequence>
		<Sequence {...seq('one')}>
			<Section
				tone="day"
				tag="상상 놀이터 1"
				tagBg="#ffe39a"
				intro={{src: 'p1-home', chip: '', head: '', desc: '네 가지 상상 수업과 활동'}}
				introDur={92}
				shots={ONE}
				each={82}
			/>
		</Sequence>
		<Sequence {...seq('two')}>
			<Section
				tone="dusk"
				tag="상상 놀이터 2"
				tagBg="#e3dcff"
				intro={{src: 'p2-home', chip: '', head: '', desc: '새로 나온 네 가지 상상 놀이와 게임'}}
				introDur={66}
				shots={TWO}
				each={64}
			/>
		</Sequence>
		<Sequence {...seq('cls')}>
			<Fade dur={210}>
				<Classroom />
			</Fade>
		</Sequence>
		<Sequence {...seq('end')}>
			<Fade dur={150} outF={20}>
				<Ending />
			</Fade>
		</Sequence>
	</AbsoluteFill>
);
