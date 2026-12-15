import { useEffect, useState } from 'react';

// 画面の形で配置を切り替える
//   wide      … 横長で高さも十分（PC・タブレット横・プロジェクター）：1 画面にすべて並べる
//   wideShort … 横長だが高さが低い（スマホ横向き）：左に動画、右はタブで切り替え
//   compact   … 縦長（スマホ縦向き）：動画を上に固定し、下はタブで切り替え
export function useLayoutMode() {
    const get = () => {
        const w = window.innerWidth, h = window.innerHeight;
        const wide = (w >= 900 && h >= 500) || (w >= 640 && w > h * 1.2);
        if (!wide) return 'compact';
        return h < 600 ? 'wideShort' : 'wide';
    };
    const [mode, setMode] = useState(get);
    useEffect(() => {
        const on = () => setMode(get());
        window.addEventListener('resize', on);
        return () => window.removeEventListener('resize', on);
    }, []);
    return mode;
}
