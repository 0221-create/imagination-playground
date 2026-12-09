import '@fontsource/jua/index.css';
import '@fontsource/gowun-dodum/index.css';
import {continueRender, delayRender} from 'remotion';

export const FUN = "'Jua', 'Noto Sans CJK KR', sans-serif";
export const BODY = "'Gowun Dodum', 'Noto Sans CJK KR', sans-serif";

// 한글 글꼴은 글자 묶음별로 나뉘어 있어서, 화면에 쓰는 글자를 미리 불러와요.
export const waitForFonts = (text: string) => {
	const handle = delayRender('fonts');
	Promise.all([
		document.fonts.load(`40px Jua`, text),
		document.fonts.load(`40px "Gowun Dodum"`, text),
	])
		.then(() => document.fonts.ready)
		.then(() => continueRender(handle))
		.catch(() => continueRender(handle));
};
