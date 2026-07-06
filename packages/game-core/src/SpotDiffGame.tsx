import { useMemo, useState } from "react";
import changedBeachImage from "./levels/beach_01/modified.png";
import originalBeachImage from "./levels/beach_01/original.png";
import "./SpotDiffGame.css";

type Difference = {
  id: string;
  label: string;
  x: number;
  y: number;
  radius: number;
};

const level = {
  title: "해변 틀린그림",
  originalImage: originalBeachImage,
  changedImage: changedBeachImage,
  width: 1024,
  height: 1536,
  differences: [
    { id: "umbrella-mark", label: "파라솔 무늬", x: 226, y: 719, radius: 52 },
    { id: "surfboard-stripe", label: "서핑보드 줄무늬", x: 392, y: 907, radius: 50 },
    { id: "castle-flag", label: "모래성 깃발", x: 679, y: 861, radius: 34 },
    { id: "beach-ball", label: "비치볼 색상", x: 890, y: 1082, radius: 58 },
    { id: "missing-shell", label: "사라진 조개", x: 505, y: 1430, radius: 54 },
  ],
} satisfies {
  title: string;
  originalImage: string;
  changedImage: string;
  width: number;
  height: number;
  differences: Difference[];
};

const getHotspotStyle = (difference: Difference) => ({
  left: `${(difference.x / level.width) * 100}%`,
  top: `${(difference.y / level.height) * 100}%`,
  width: `${((difference.radius * 2) / level.width) * 100}%`,
  height: `${((difference.radius * 2) / level.height) * 100}%`,
});

function Scene({ variant }: { variant: "original" | "changed" }) {
  const changed = variant === "changed";
  const image = changed ? level.changedImage : level.originalImage;

  return (
    <div className="scene imageScene" role="img" aria-label={changed ? "다른 그림" : "원본 그림"}>
      <img className="levelImage" src={image} alt="" draggable={false} />
    </div>
  );
}

export function SpotDiffGame() {
  const [found, setFound] = useState<string[]>([]);
  const [showAnswers, setShowAnswers] = useState(false);
  const complete = found.length === level.differences.length;

  const foundSet = useMemo(() => new Set(found), [found]);

  const markFound = (id: string) => {
    if (foundSet.has(id)) {
      return;
    }

    setFound((current) => [...current, id]);
  };

  const toggleAnswers = () => {
    setShowAnswers((current) => !current);
  };

  return (
    <main className="app">
      <header className="status">
        <div>
          <p className="eyebrow">Spot the Difference</p>
          <h1>{level.title}</h1>
        </div>
        <div className="score" aria-label={`찾은 개수 ${found.length}개`}>
          {found.length}/{level.differences.length}
        </div>
      </header>

      <section className="board" aria-label="틀린그림찾기 게임판">
        <div className="panel">
          <Scene variant="original" />
        </div>

        <div className="panel panelChanged">
          <Scene variant="changed" />
          {level.differences.map((difference, index) => {
            const isFound = foundSet.has(difference.id);
            const isAnswerVisible = showAnswers && !isFound;

            return (
              <button
                className={`hotspot ${isFound ? "found" : ""} ${isAnswerVisible ? "answer" : ""}`}
                key={difference.id}
                style={getHotspotStyle(difference)}
                aria-label={`${difference.label} 차이점 표시`}
                onClick={() => markFound(difference.id)}
              >
                {showAnswers ? <span className="answerIndex">{index + 1}</span> : null}
              </button>
            );
          })}
        </div>
      </section>

      <footer className="actions">
        <div className="message">{complete ? "완료! 다음 레벨을 붙이면 바로 확장할 수 있어요." : "오른쪽 그림에서 다른 곳을 탭하세요."}</div>
        <div className="actionButtons">
          <button className="answerButton" type="button" aria-pressed={showAnswers} onPointerUp={toggleAnswers}>
            {showAnswers ? "숨기기" : "정답보기"}
          </button>
          <button className="resetButton" type="button" onClick={() => setFound([])}>
            다시하기
          </button>
        </div>
      </footer>
    </main>
  );
}
