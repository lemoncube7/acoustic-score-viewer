// Clean engraved original-key chord sheets for all 13 remaining retreat songs
// (No capo transposition — original keys with exact repeat signs, Segno, Coda, D.S., D.C., Fine, endings)
window.ENGRAVED_SONGS = [
  {
    id: 'song-hangle',
    name: '한결같은 주의 사랑이 (E)',
    title: '한결같은 주의 사랑이',
    key: 'E',
    meter: '4/4',
    bpm: '',
    form: '4 - V - V - 4 - V(1학년) - 4 - V(2학년) - 4 - V(3,4학년) - 4 - V(예비대학부) - V(다같이) - V(rit.)',
    note: '겨집 시작예배.pdf p1 기준',
    pages: [
      {
        systems: [
          {
            label: 'Intro', num: '1–4', cols: 4,
            bars: [
              { ch: 'E', sl: '/ /', cue: '4마디' },
              { ch: 'D♯m7(b5)  G♯7', sl: '/ /' },
              { ch: 'C♯m7  E/B  E', sl: '/ /' },
              { ch: 'A  E  F♯m7  B7', sl: '/ /' }
            ]
          },
          {
            label: 'V', num: '1–4', cols: 4,
            bars: [
              { ch: 'E', lyr: '한결같은' },
              { ch: 'D♯m7(b5)  G♯7', lyr: '주의 사랑' },
              { ch: 'C♯m7  E/B  E', lyr: '이 당신의 삶' },
              { ch: 'A  E  F♯m7  E  A  A/B', lyr: '속에 넘치길 원하네' }
            ]
          },
          {
            label: '', num: '5–8', cols: 4,
            bars: [
              { ch: 'E', lyr: '한량없는' },
              { ch: 'D♯m7(b5)  G♯7', lyr: '주의 은혜' },
              { ch: 'C♯m7  Cm7  E/B  E', lyr: '가 당신의 삶' },
              { ch: 'A  E  F♯m7  E  A  A/B', lyr: '속에 넘쳐흐르네' }
            ]
          },
          {
            label: '', num: '9–12', cols: 4,
            bars: [
              { ch: 'E', lyr: '한결같은' },
              { ch: 'D♯m7(b5)  G♯7', lyr: '주의 사랑' },
              { ch: 'C♯m7  E/B  E', lyr: '이 우리의 삶' },
              { ch: 'A  E  F♯m7  E  A  A/B', lyr: '속에 넘치길 원하네' }
            ]
          },
          {
            label: '', num: '13–16', cols: 4, finalR: true,
            bars: [
              { ch: 'E', lyr: '한량없는' },
              { ch: 'D♯m7(b5)  G♯7', lyr: '주의 은혜' },
              { ch: 'C♯m7  Cm7  E/B  E', lyr: '가 우리의 삶' },
              { ch: 'A  E  F♯m7  E  A  A/B', cue: '마지막 rit.', lyr: '속에 넘쳐흐르네' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-spirit',
    name: '성령이여 내 영혼을 (F)',
    title: '성령이여 내 영혼을',
    key: 'F',
    meter: '4/4',
    bpm: '106',
    form: '8 - V - P.C - C - C - 8 - V - P.C - P.C - C - C - C - 8',
    note: '겨집 시작예배.pdf p2 / 3일차 p1 기준 (이천)',
    pages: [
      {
        systems: [
          {
            label: 'Intro', num: '1–8', cols: 4, repL: true, repR: true, cue: '||: :||',
            bars: [
              { ch: 'F', sl: '/ / / /' },
              { ch: 'F', sl: '/ / / /' },
              { ch: 'C', sl: '/ / / /' },
              { ch: 'C', sl: '/ / / /', cue: '×2 (8마디)' }
            ]
          },
          {
            label: 'V', num: '9–12', cols: 4, repL: true,
            bars: [
              { ch: 'F', lyr: '성령이여' },
              { ch: 'F', lyr: '내 영혼을' },
              { ch: 'C', lyr: '충만케' },
              { ch: 'C', lyr: '하소서' }
            ]
          },
          {
            label: '', num: '13–16', cols: 4, repR: true,
            bars: [
              { ch: 'F', lyr: '내 속에' },
              { ch: 'F', lyr: '강물이' },
              { ch: 'C', lyr: '넘쳐나게' },
              { ch: 'C', cue: ':||', lyr: '—' }
            ]
          },
          {
            label: 'P.C', num: '17–20', cols: 4,
            bars: [
              { ch: 'F', lyr: '오' },
              { ch: 'F', lyr: '—' },
              { ch: 'Am', lyr: '성령 하' },
              { ch: 'Am', lyr: '나님' }
            ]
          },
          {
            label: '', num: '21–26', cols: 4,
            bars: [
              { ch: 'F', lyr: '날' },
              { ch: 'Am', lyr: '다시 새롭게' },
              { ch: 'G', cue: '// 끊어짐', lyr: '하' },
              { ch: 'C', lyr: '소서' }
            ]
          },
          {
            label: 'C', num: '27–30', cols: 4, repL: true,
            bars: [
              { ch: 'C', lyr: '채우소서' },
              { ch: 'C', lyr: '내 영혼이' },
              { ch: 'Am', lyr: '세상 유혹' },
              { ch: 'Am', lyr: '다 이기고' }
            ]
          },
          {
            label: '', num: '31–34', cols: 4, repR: true,
            bars: [
              { ch: 'G', lyr: '다시 주를 / 오직 주만' },
              { ch: 'G', lyr: '닮아가도 / 나타내도' },
              { ch: 'F', lyr: '록' },
              { ch: 'F', cue: ':||', lyr: '—' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-justice',
    name: '예수 하나님의 공의 (D)',
    title: '예수 하나님의 공의',
    key: 'D',
    meter: '4/4',
    bpm: '',
    form: '4 - V1 - C - V2 - C - C',
    note: '겨집 시작예배.pdf p3 / 2일차 p8 (Geoff Bullock)',
    pages: [
      {
        systems: [
          {
            label: 'V', num: '1–4', cols: 4,
            bars: [
              { ch: 'D', lyr: '1. 예수 / 2. 예수' },
              { ch: 'A', lyr: '하나님의 공의 / 하나님의 사랑' },
              { ch: 'Bm  D/A', lyr: '주 독생자 / 주 은혜와' },
              { ch: 'G  D', lyr: '그의 나라 / 말씀으로' }
            ]
          },
          {
            label: '', num: '5–8', cols: 4,
            bars: [
              { ch: 'Em7', lyr: '임하시네 / 나타났네' },
              { ch: 'G/A  A  Bm', lyr: '예수 / 예수' },
              { ch: 'D/A', lyr: '제물이 되신 / 거룩한' },
              { ch: 'G  D  Em', lyr: '주 / 하나님' }
            ]
          },
          {
            label: '', num: '9–12', cols: 4,
            bars: [
              { ch: 'D', lyr: '영광 중에' },
              { ch: 'G  Em7', lyr: '그의 나라' },
              { ch: 'A', lyr: '임하시네' },
              { ch: 'G/A  F♯m/A  Em/A', lyr: '—' }
            ]
          },
          {
            label: 'C', num: '13–16', cols: 4,
            bars: [
              { ch: 'D', lyr: '주의 나라' },
              { ch: 'A', lyr: '영원하며' },
              { ch: 'Bm', lyr: '그의 영광' },
              { ch: 'F♯m/A', lyr: '무궁하리' }
            ]
          },
          {
            label: '', num: '17–20', cols: 4,
            bars: [
              { ch: 'G', lyr: '왕의 위엄과' },
              { ch: 'A/G  D', lyr: '능력이' },
              { ch: 'E', lyr: '이제 임하였으니' },
              { ch: 'Asus4  A  Bm', lyr: '—' }
            ]
          },
          {
            label: '', num: '21–24', cols: 4,
            bars: [
              { ch: 'A  D', lyr: '주의 주권과' },
              { ch: 'A', lyr: '주의 통치와' },
              { ch: 'Bm', lyr: '주의 나라 힘과' },
              { ch: 'F♯m/A  G', lyr: '권세 임하네' }
            ]
          },
          {
            label: '', num: '25–28', cols: 4, finalR: true,
            bars: [
              { ch: 'D  G', lyr: '예수' },
              { ch: 'D/A  Bm', lyr: '하나' },
              { ch: 'Em7  Asus4  A', lyr: '님의' },
              { ch: 'G/D  D', lyr: '공의' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-found',
    name: '날 찾으신 주의 은혜 (D)',
    title: '날 찾으신 주의 은혜 (I Was Found)',
    key: 'D',
    meter: '4/4',
    bpm: '',
    form: '8 - V - P.C - C - 4 - V - P.C - C - P.C2 - C2 - Tag (4분 40초)',
    note: '겨집 1일차.pdf p1–2 / 마침예배 p2–3',
    pages: [
      {
        systems: [
          {
            label: 'Intro', num: '1–8', cols: 4,
            bars: [
              { ch: 'D  A', cue: 'String' },
              { ch: 'Bm7  D/A' },
              { ch: 'G  D' },
              { ch: 'Em7  A7(sus4)', cue: '×2 (E.G in)' }
            ]
          },
          {
            label: 'V', num: '9–16', cols: 4,
            bars: [
              { ch: 'D  A', lyr: '날 찾으신 주의' },
              { ch: 'Bm7  D/A', lyr: '은혜 나 감사하리' },
              { ch: 'G  D', lyr: '내 마음 드려' },
              { ch: 'Em7  A7(sus4)', lyr: '—' }
            ]
          },
          {
            label: '', num: '13–16', cols: 4,
            bars: [
              { ch: 'D  A', lyr: '큰 존귀와 능력' },
              { ch: 'Bm7  D/A', lyr: '있네 내 주는 나의' },
              { ch: 'G  D', lyr: '빛 생명 되시네' },
              { ch: 'Em7  A7(sus4)', lyr: '—' }
            ]
          },
          {
            label: 'P.C', num: '17–24', cols: 4,
            bars: [
              { ch: 'Bm7  F♯', lyr: '힘겨웠던 내 삶 / 버려졌던 내 영' },
              { ch: 'D/A  E', lyr: '내 주께 다 맡기리 (내 주는)' },
              { ch: 'Em7  D', lyr: '날 일으켜 세우사' },
              { ch: 'C  A7(sus4)', lyr: '주의 영광 드러내시네' }
            ]
          },
          {
            label: 'C', num: '25–28', cols: 4,
            bars: [
              { ch: 'D  A', lyr: '주 찬양합니다' },
              { ch: 'Bm7  D', lyr: '견딜 수 없는' },
              { ch: 'G  D', lyr: '내 맘을' },
              { ch: 'Em7  G/A', lyr: '불태우는 열정이' }
            ]
          },
          {
            label: '', num: '29–32', cols: 4,
            bars: [
              { ch: 'D  A', lyr: '내 삶을 바꾸고' },
              { ch: 'Bm7  D', lyr: '내 빛 되신' },
              { ch: 'G  D', lyr: '주님만을' },
              { ch: 'Em7  G/A', lyr: '바라보게 하시네' }
            ]
          },
          {
            label: '', num: '33–36', cols: 4,
            bars: [
              { ch: 'Bm7', lyr: '날 이끄소서' },
              { ch: 'F♯', lyr: '주의 영광으로' },
              { ch: 'D/A', lyr: '내 모든 삶' },
              { ch: 'E', lyr: '그렇게' }
            ]
          },
          {
            label: '', num: '37–38', cols: 2,
            bars: [
              { ch: 'Em7  D', lyr: '살아가게' },
              { ch: 'G  A7(sus4)', lyr: '하소서' }
            ]
          },
          {
            label: 'Inter', num: '39–42', cols: 4, ending: '1. 반복 후 2.로', repR: true,
            bars: [
              { ch: 'D  A' }, { ch: 'Bm7  D/A' }, { ch: 'G  D' }, { ch: 'Em7  A7(sus4)', cue: ':||' }
            ]
          }
        ]
      },
      {
        systems: [
          {
            label: 'P.C2', num: '43–56', cols: 4, ending: '2.',
            bars: [
              { ch: 'D  Bm7', lyr: '힘겨웠던 내 삶' },
              { ch: 'F♯', lyr: '버려졌던 내 영' },
              { ch: 'D/A', lyr: '내 주께 다 맡' },
              { ch: 'E', lyr: '기리' }
            ]
          },
          {
            label: '', num: '49–56', cols: 4,
            bars: [
              { ch: 'Bm7  F♯', lyr: '힘겨웠던 내 삶 / 버려졌던 내 영' },
              { ch: 'D/A  E', lyr: '내 주께 다 맡기리 (내 주는)' },
              { ch: 'Em7  D', lyr: '날 일으켜 세우사' },
              { ch: 'C  A7(sus4)', lyr: '주의 영광 드러내시네' }
            ]
          },
          {
            label: 'C2', num: '57–60', cols: 4,
            bars: [
              { ch: 'D  A', lyr: '주 찬양합니다' },
              { ch: 'Bm7  D', lyr: '견딜 수 없이' },
              { ch: 'G  D', lyr: '내 맘을' },
              { ch: 'Em7  A7(sus4)', lyr: '불태우는 열정이' }
            ]
          },
          {
            label: '', num: '61–64', cols: 4, repR: true,
            bars: [
              { ch: 'D  A', lyr: '내 삶을 바꾸고' },
              { ch: 'Bm7  D', lyr: '내 빛 되신' },
              { ch: 'G  D', lyr: '주님만을' },
              { ch: 'Em7  A7(sus4)', cue: ':||', lyr: '바라보게 하시네' }
            ]
          },
          {
            label: '', num: '65–68', cols: 4,
            bars: [
              { ch: 'Bm7', lyr: '날 이끄소서' },
              { ch: 'F♯', lyr: '주의 영광으로' },
              { ch: 'D/A', lyr: '내 모든 삶' },
              { ch: 'E', lyr: '그렇게' }
            ]
          },
          {
            label: 'Tag', num: '69–72', cols: 4,
            bars: [
              { ch: 'Em7  D', lyr: '살아가게' },
              { ch: 'G  A7(sus4)', lyr: '하소서' },
              { ch: 'Em7  D', lyr: '살아가게' },
              { ch: 'G  A7(sus4)', lyr: '하소서' }
            ]
          },
          {
            label: '', num: '73–75', cols: 3, finalR: true,
            bars: [
              { ch: 'Em7  D', lyr: '살아가게' },
              { ch: 'G  A7(sus4)', cue: 'rit.', lyr: '하소서' },
              { ch: 'D', lyr: '—' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-friend',
    name: '나는 주의 친구 (C)',
    title: '나는 주의 친구',
    key: 'C',
    meter: '4/4',
    bpm: '132',
    form: '8 - V - C - 2 - V - C - 8 - B - B - C - 넘쳐흐르는 (4분 40초)',
    note: '겨집 1일차.pdf p3 / 페스티벌 p4',
    pages: [
      {
        systems: [
          {
            label: 'Intro', num: '1–4', cols: 4, repL: true, repR: true, cue: '||: :||',
            bars: [
              { ch: 'C', sl: '/ / / /' }, { ch: 'Am7', sl: '/ / / /' }, { ch: 'Dm7', sl: '/ / / /' }, { ch: 'C', sl: '/ / / /', cue: '×2 (8마디)' }
            ]
          },
          {
            label: 'A (V)', num: '5–8', cols: 4, repL: true,
            bars: [
              { ch: 'C', lyr: '주님 어찌 날 생각하시는' },
              { ch: 'Am7', lyr: '지' },
              { ch: 'Dm7', lyr: '들으시는지' },
              { ch: 'C', lyr: '내 기도' }
            ]
          },
          {
            label: '', num: '9–12', cols: 4,
            bars: [
              { ch: 'C', lyr: '주님 진실로 날 생각하시' },
              { ch: 'Am7', lyr: '네' },
              { ch: 'Dm7', lyr: '날 사랑하네' },
              { ch: 'B♭add2', cue: '1. :||', lyr: '놀라워라' }
            ]
          },
          {
            label: '', num: '2.', cols: 4, ending: '2. (반복 후 여기로)',
            bars: [
              { ch: 'B♭add2', lyr: '놀라워라' },
              { ch: 'B♭add2', lyr: '놀라워라' },
              { ch: 'B♭add2', lyr: '놀라워라' },
              { ch: '—', lyr: '—' }
            ]
          },
          {
            label: 'B (C)', num: '𝄋', cols: 4, repL: true, segno: true,
            bars: [
              { ch: 'C', cue: '𝄋', lyr: '나는 주의 친구' },
              { ch: 'Am7', lyr: '나는 주의 친구' },
              { ch: 'Dm7', lyr: '주님 날 친구로' },
              { ch: 'C', cue: '1. :|| / 2. Fine', lyr: '부르셨네' }
            ]
          },
          {
            label: 'C (B)', num: '', cols: 4, repL: true, repR: true, cue: '||: :||',
            bars: [
              { ch: 'Fadd2', lyr: '전능하신 영광' },
              { ch: 'C', lyr: '의 주 주는' },
              { ch: 'Dm7(11)', lyr: '내 친구' },
              { ch: '1,2,3. Fadd2 (:||) / 4. F Gsus4', cue: 'D.S. al Fine', lyr: '내 친구' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-dancing',
    name: '춤추는 세대 (C)',
    title: '춤추는 세대 (Dancing Generation)',
    key: 'C',
    meter: '4/4',
    bpm: '',
    form: 'P.C - P.C - C - 8 - V - P.C - P.C - C - C',
    note: '겨집 1일차.pdf p4 / 3일차 p4 / 페스티벌 p5 (Matt Redman)',
    pages: [
      {
        systems: [
          {
            label: 'Intro', num: '1–4', cols: 4, repL: true, repR: true, cue: '||: :||',
            bars: [
              { ch: 'C', sl: '/ / / /', cue: 'Only B.Guitar' },
              { ch: 'C', sl: '/ / / /' },
              { ch: 'Am7', sl: '/ / / /' },
              { ch: 'Am7', sl: '/ / / /', cue: '×2 (주)' }
            ]
          },
          {
            label: 'Verse', num: '5–8', cols: 4, repL: true, segno: true,
            bars: [
              { ch: 'C', cue: '𝄋', lyr: '자비 춤추게 하네 / 영광 외치게 하네' },
              { ch: 'C', lyr: '—' },
              { ch: 'Am7', lyr: '모든 것 다 해 찬양해 / 온 땅에서 주 높이며' },
              { ch: 'Am7', lyr: '춤을 / 주의' }
            ]
          },
          {
            label: '', num: '9–12', cols: 4, repR: true,
            bars: [
              { ch: 'F', lyr: '추며 / 영광' },
              { ch: 'F', lyr: '자비 / 소리쳐' },
              { ch: 'C', lyr: '감사해 / 찬양해' },
              { ch: 'C', cue: '1. :|| / 2. 넘쳐', lyr: '—' }
            ]
          },
          {
            label: 'P.C', num: '13–16', cols: 4,
            bars: [
              { ch: 'Dm7', cue: 'Band In', lyr: '흐르는' },
              { ch: 'Dm7', lyr: '용서받은' },
              { ch: 'C', lyr: '영혼' },
              { ch: 'C', lyr: '이제 주' }
            ]
          },
          {
            label: '', num: '17–20', cols: 4,
            bars: [
              { ch: 'F', lyr: '를 보네' },
              { ch: 'F', lyr: '—' },
              { ch: 'Gsus', lyr: '우린 멈출 수 없' },
              { ch: 'Gsus', lyr: '어 (우리)' }
            ]
          },
          {
            label: 'Chorus', num: '21–24', cols: 4,
            bars: [
              { ch: 'C', cue: '𝄋𝄋 Break!', lyr: '는 춤추는' },
              { ch: 'C', lyr: '세대 되리' },
              { ch: 'Dm7', lyr: '주 크신 자비로' },
              { ch: 'Dm7', lyr: '춤추리라' }
            ]
          },
          {
            label: '', num: '25–28', cols: 4,
            bars: [
              { ch: 'F', lyr: '주' },
              { ch: 'F', lyr: '의 자비로' },
              { ch: 'C', cue: 'Band In!', lyr: '—' },
              { ch: 'C', lyr: '(주 영)' }
            ]
          },
          {
            label: '', num: '29–32', cols: 4,
            bars: [
              { ch: 'C', lyr: '광 외치는' },
              { ch: 'C', lyr: '세대 되리' },
              { ch: 'Dm7', lyr: '놀라운 주 영광' },
              { ch: 'Dm7', lyr: '외치리라' }
            ]
          },
          {
            label: '', num: '33–36', cols: 4, finalR: true,
            bars: [
              { ch: 'F', lyr: '주' },
              { ch: 'F', lyr: '의 영광을' },
              { ch: 'C', lyr: '(우리)' },
              { ch: 'C', cue: 'to Inter, Chorus / Fine', lyr: '—' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-love-me',
    name: '사랑한다 말하시네 (A)',
    title: '사랑한다 말하시네',
    key: 'A',
    meter: '4/4',
    bpm: '62',
    form: '5 - V - C - V - V - C - C - 1 - B - C - C',
    note: '겨집 1일차.pdf p5 (작사/작곡 이오늘)',
    pages: [
      {
        systems: [
          {
            label: 'Intro', num: '1–5', cols: 4,
            bars: [
              { ch: 'A  A7/G' }, { ch: 'D  Dm/F' }, { ch: 'A/E  B7' }, { ch: 'Bm7 (2/4)  |  E(sus4)  E (4/4)' }
            ]
          },
          {
            label: 'V', num: '6–13', cols: 4,
            bars: [
              { ch: 'A  A7/G', lyr: '아무런 자격도' },
              { ch: 'D  Dm/F', lyr: '없는 나를 위해' },
              { ch: 'A/E  B', lyr: '아무런 소망도' },
              { ch: 'Bm7  D/E  E/D', lyr: '없는 나를 위해' }
            ]
          },
          {
            label: '', num: '10–13', cols: 4,
            bars: [
              { ch: 'A  C♯7', lyr: '사랑한다 사랑한다' },
              { ch: 'F♯m7  B7', lyr: '사랑한다 말하시네' },
              { ch: 'Bm7  D/E', lyr: '이 낮은 날 위해' },
              { ch: 'A', lyr: '이제' }
            ]
          },
          {
            label: 'C', num: '𝄋', cols: 4, segno: true,
            bars: [
              { ch: 'A  E', cue: '𝄋', lyr: '나는 옛 사람 아니요' },
              { ch: 'D  A/E  A', lyr: '사망에서 건지신' },
              { ch: 'D  A', lyr: '주의 자녀이니' },
              { ch: 'B7  D/E  E7', lyr: '—' }
            ]
          },
          {
            label: '', num: '18–21', cols: 4,
            bars: [
              { ch: 'A  E', lyr: '그 한 없는' },
              { ch: 'Em/G  F♯7(sus4)  F♯7', lyr: '주의 사랑 안에' },
              { ch: 'Bm7  A  D  E7(sus4)', lyr: '기쁨으로 걸어가겠네' },
              { ch: 'A', cue: 'Fine', lyr: '—' }
            ]
          },
          {
            label: 'B', num: '22–25', cols: 4,
            bars: [
              { ch: 'A  A7/G', lyr: '나의 사랑 나의' },
              { ch: 'D  Dm/F', lyr: '어여쁜 자야' },
              { ch: 'A/E  B', lyr: '일어나 손을 잡고' },
              { ch: 'Bm7  D/E  E/D', lyr: '함께 가자' }
            ]
          },
          {
            label: '', num: '26–29', cols: 4, finalR: true,
            bars: [
              { ch: 'A  C♯7', lyr: '사랑한다 사랑한다' },
              { ch: 'F♯m7  B7', lyr: '사랑한다 말하시네' },
              { ch: 'Bm7  D/E', lyr: '세상 끝날까지' },
              { ch: 'A  D/E  E7', cue: 'D.S. al Fine', lyr: '(이제)' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-in-christ',
    name: '그리스도 안에서 (A)',
    title: '그리스도 안에서 (In Christ)',
    key: 'A',
    meter: '4/4',
    bpm: '66',
    form: 'C - 5 - V - C - C - 1 - B - C - C  (1일차(1): C-B-C-C)',
    note: '겨집 1일차.pdf p6 (장호연)',
    pages: [
      {
        systems: [
          {
            label: 'V', num: '1–4', cols: 4,
            bars: [
              { ch: 'A', lyr: '창세 전에' },
              { ch: 'E', lyr: '그리스도 안에서' },
              { ch: 'D', lyr: '사랑으로 우리를 택하시고' },
              { ch: 'A/E', lyr: '—' }
            ]
          },
          {
            label: '', num: '5–8', cols: 4,
            bars: [
              { ch: 'DM7', lyr: '주님의' },
              { ch: 'A', lyr: '그 사랑 안에서' },
              { ch: 'Bm7', lyr: '거룩하고 흠이 없게 하셨네' },
              { ch: 'Esus4  E', lyr: '—' }
            ]
          },
          {
            label: '', num: '9–12', cols: 4,
            bars: [
              { ch: 'A', lyr: '주님의' },
              { ch: 'E', lyr: '값없는 은혜의' },
              { ch: 'D', lyr: '영광을 찬송케 하시려' },
              { ch: 'A/E', lyr: '(하나)' }
            ]
          },
          {
            label: '', num: '13–17', cols: 4,
            bars: [
              { ch: 'DM7', lyr: '님이' },
              { ch: 'A', lyr: '사랑하시는 자 안에서' },
              { ch: 'Bm7', lyr: '그 생명을 거저 주셨네' },
              { ch: 'Esus4  D/E  E', lyr: '(우리는)' }
            ]
          },
          {
            label: 'C', num: '18–21', cols: 4, segno: true,
            bars: [
              { ch: 'A', cue: '𝄋', lyr: '그리스도 안에서' },
              { ch: 'E', lyr: '은혜의 풍성함 따라' },
              { ch: 'F♯m7', lyr: '그의 피로 말미암아' },
              { ch: 'D', lyr: '죄 사함 받았네' }
            ]
          },
          {
            label: '', num: '22–25', cols: 4,
            bars: [
              { ch: 'A', lyr: '그 기쁘신 뜻대로' },
              { ch: 'E', lyr: '우리를 예정하사' },
              { ch: 'C♯  F♯m7  /E', lyr: '주 예수로 말미암아' },
              { ch: 'D', lyr: '자녀가 되었네' }
            ]
          },
          {
            label: '1./2.', num: '26–30', cols: 4, repR: true,
            bars: [
              { ch: '1. A', lyr: '—' },
              { ch: 'E', lyr: '—' },
              { ch: 'F♯m7  E', cue: ':||', lyr: '—' },
              { ch: '2. D', cue: 'Fine', lyr: '—' }
            ]
          },
          {
            label: 'B', num: '31–34', cols: 4,
            bars: [
              { ch: 'C♯m7', lyr: '주님의 뜻을' },
              { ch: 'F♯m7', lyr: '우리게 보여주셨네' },
              { ch: 'Bm7  C♯7', lyr: '그의 사랑으로 날 건지셨네' },
              { ch: 'F♯m7', lyr: '(모든)' }
            ]
          },
          {
            label: '', num: '35–38', cols: 4, finalR: true,
            bars: [
              { ch: 'Em7', lyr: '만물이' },
              { ch: 'DM7', lyr: '주 예수 안에서' },
              { ch: 'Bm7', lyr: '연합되네' },
              { ch: 'D/E', cue: 'D.S. al Fine', lyr: '(우리는)' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-love-more',
    name: '우리가 주를 더욱 사랑하고 (E)',
    title: '우리가 주를 더욱 사랑하고 (애가)',
    key: 'E',
    meter: '4/4',
    bpm: '140',
    form: 'ITR - V - P - C - ITL1 - ITL2 - B - B - C* - C - bis.',
    note: '겨집 2일차.pdf p4–5 / 3일차 p2–3 / 페스티벌 p6–7',
    pages: [
      {
        systems: [
          {
            label: 'ITR', num: '1–12', cols: 4,
            bars: [
              { ch: 'D D A D A | D D A D A D', cue: '리프' },
              { ch: 'D A D A | D D A D A', cue: '섹션' },
              { ch: 'E  |  E (섹션)  |  A (섹션)' },
              { ch: 'F♯m7  E  Cmaj7  A/B', cue: '섹션 (한)' }
            ]
          },
          {
            label: 'V', num: '13–28', cols: 4, repL: true,
            bars: [
              { ch: 'E  D  C♯m7  C6', cue: '1st 무난 / 2nd BREAK', lyr: '사랑 우리게 찾아왔네' },
              { ch: 'E  D  C♯m7  C6', cue: '2nd: in→', lyr: '자기 몸 희생하며 확증해내신 사랑' },
              { ch: 'E  D', cue: '2nd: 드럼 4비트', lyr: '먼저 본이 되신 이가 우리게 명하시네' },
              { ch: 'C♯m7  Cmaj7  A/B', lyr: '네 맘과 뜻 힘 다해 주를 사랑하라' }
            ]
          },
          {
            label: 'P', num: '29–44', cols: 4,
            bars: [
              { ch: 'F♯m7  E  A', cue: '하프타임', lyr: '무엇보다 뜨겁게 서로 사랑할지니' },
              { ch: 'F♯m7  E  A', lyr: '사랑이 모든 것을 덮어주네' },
              { ch: 'F♯m7  E  A', lyr: '사랑 가운데 우리 온전히 살아갈 때' },
              { ch: 'F♯m7  E  Cmaj7  A/B', cue: '섹션', lyr: '우리 삶이 그의 기쁨 되네 (우리가 주를 더욱)' }
            ]
          },
          {
            label: 'C', num: '45–60', cols: 4,
            bars: [
              { ch: 'E  A', lyr: '사랑하고 그 사랑 우리 삶에 녹여내어' },
              { ch: 'F♯m7  C  A/B', cue: '섹션', lyr: '서로를 더욱 섬기고 사랑할 때 하나님 나라 임하겠네' },
              { ch: 'E  A', lyr: '노래하고 이곳에 함께 모여 찬양하니' },
              { ch: 'F♯m7  E  Cmaj7  A/B', cue: '4마디섹션→', lyr: '모든 두렴과 걱정은 떠나가네 주 사랑만 이곳에 가득' }
            ]
          },
          {
            label: 'ITL1', num: '61–64', cols: 4, ending: '1. (:|| 13마디로)', repR: true,
            bars: [
              { ch: 'E', lyr: '해' }, { ch: 'D', cue: '섹션' }, { ch: 'C♯m7' }, { ch: 'C6', cue: '13마디로 :||', lyr: '(한)' }
            ]
          }
        ]
      },
      {
        systems: [
          {
            label: 'ITL2', num: '65–72', cols: 4, ending: '2. (반복 후 여기로)',
            bars: [
              { ch: 'E', lyr: '해' }, { ch: 'E' }, { ch: 'E' }, { ch: 'E E E E E', lyr: '가득' }
            ]
          },
          {
            label: 'B', num: '73–80', cols: 4,
            bars: [
              { ch: 'E', cue: '드럼, 일렉 only', lyr: '해' }, { ch: 'D', lyr: '가득 해' }, { ch: 'C♯m7', lyr: '가득 해' }, { ch: 'C', lyr: '가득' }
            ]
          },
          {
            label: 'B', num: '81–88', cols: 4,
            bars: [
              { ch: 'E', cue: 'ALL in→', lyr: '해' }, { ch: 'D', lyr: '가득 해' }, { ch: 'C♯m7', lyr: '가득 해' }, { ch: 'C  A/B', lyr: '가득 해 (우리가 주를 더욱)' }
            ]
          },
          {
            label: 'C*', num: '89–104', cols: 4,
            bars: [
              { ch: 'E  A', cue: '피아노 only', lyr: '사랑하고 그 사랑 우리 삶에 녹여내어' },
              { ch: 'F♯m7  C  A/B', cue: 'ALL in→', lyr: '서로를 더욱 섬기고 사랑할 때 하나님 나라 임하겠네' },
              { ch: 'E  A', cue: '서서히 빌드업', lyr: '노래하고 이곳에 함께 모여 찬양하니' },
              { ch: 'F♯m7  E  BAGDCBCB', cue: '유니즌 섹션', lyr: '주 사랑만 이곳에 (우리가 주를 더욱)' }
            ]
          },
          {
            label: 'C', num: '105–120', cols: 4,
            bars: [
              { ch: 'E  A', lyr: '사랑하고 그 사랑 우리 삶에 녹여내어' },
              { ch: 'F♯m7  C  A/B', cue: '섹션', lyr: '서로를 더욱 섬기고 사랑할 때 하나님 나라 임하겠네' },
              { ch: 'E  A', lyr: '노래하고 이곳에 함께 모여 찬양하니' },
              { ch: 'F♯m7  E  Cmaj7  A/B', cue: '4마디섹션→', lyr: '주 사랑만 이곳에 (주 사랑)' }
            ]
          },
          {
            label: 'bis.', num: '121–127', cols: 4, finalR: true,
            bars: [
              { ch: 'F♯m7  E', cue: '섹션', lyr: '만 이곳에' },
              { ch: 'Cmaj7  A/B', cue: '섹션', lyr: '주 사랑만 이곳에' },
              { ch: '—', cue: '느려지기', lyr: '가득 해' },
              { ch: 'E 𝄐', lyr: '끝' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-sing-in-lord',
    name: '우리 주 안에서 노래하며 (A)',
    title: '우리 주 안에서 노래하며',
    key: 'A',
    meter: '4/4',
    bpm: '',
    form: '1 - C - 10 - V - C - 4 - V - C - B - C - C - 4 - C2 - C2 (도돌이 X)',
    note: '겨집 2일차.pdf p6 / 페스티벌 p8 (Russell Fragar)',
    pages: [
      {
        systems: [
          {
            label: 'V', num: '1–4', cols: 4,
            bars: [
              { ch: 'A', lyr: '우리 주 안에서 노래하며' },
              { ch: 'E  F♯m', lyr: '주의 이름 찬양해' },
              { ch: 'A  Bm7', lyr: '감사로' },
              { ch: 'D', lyr: '그 문에 들어가' }
            ]
          },
          {
            label: '', num: '5–8', cols: 4,
            bars: [
              { ch: 'E7sus4  E7', lyr: '주 이름 송축하네' },
              { ch: 'A', lyr: '진실한 찬양 안에' },
              { ch: 'E  F♯m', lyr: '권능 임하니' },
              { ch: 'F♯m  A', lyr: '외치세' }
            ]
          },
          {
            label: '', num: '9–12', cols: 4,
            bars: [
              { ch: 'Bm7', lyr: '할렐루야' },
              { ch: 'D', lyr: '손뼉 치며' },
              { ch: 'E7sus4', lyr: '전능하신 주께' },
              { ch: 'E7sus4', lyr: '—' }
            ]
          },
          {
            label: 'C', num: '𝄋', cols: 4, segno: true,
            bars: [
              { ch: 'A  Bm7', cue: '𝄋', lyr: '높이 계신' },
              { ch: 'A  D', lyr: '주님께' },
              { ch: 'A/E  C♯7', lyr: '우리 여기' },
              { ch: 'F♯m  B7', lyr: '모인 이유' }
            ]
          },
          {
            label: '', num: '22–27', cols: 4,
            bars: [
              { ch: 'Bm7', cue: '𝄌 Coda', lyr: '우리 마음 모아' },
              { ch: 'D/E', lyr: '주님을 높이는 것' },
              { ch: 'A/G', lyr: '—' },
              { ch: '1,3,5. D Dm/F | 2. D Dm/F', cue: 'D.C.' }
            ]
          },
          {
            label: 'B', num: '28–34', cols: 4,
            bars: [
              { ch: '4. D  Dm/F', lyr: '—' },
              { ch: 'D', lyr: '내 안에 모든 것' },
              { ch: 'A  D', lyr: '주를 바랄 때' },
              { ch: 'F♯m  C♯/E♯', lyr: '주의 능력 또 영광' }
            ]
          },
          {
            label: '', num: '35–41', cols: 4,
            bars: [
              { ch: 'F♯m', lyr: '은혜와 자비도' },
              { ch: 'Em7', lyr: '찬양하며' },
              { ch: 'D', lyr: '춤추세' },
              { ch: 'A  D', lyr: '마음 문 열어' }
            ]
          },
          {
            label: '', num: '42–47', cols: 4, repR: true,
            bars: [
              { ch: 'F♯m', lyr: '주가 자유케' },
              { ch: 'Bm7', lyr: '하리 주의 이름' },
              { ch: 'D', lyr: '찬양해' },
              { ch: '1. E7sus4 (:||) / 2. E7sus4', cue: 'D.S. al Coda' }
            ]
          },
          {
            label: '𝄌 Coda', num: '48–50', cols: 3,
            bars: [
              { ch: 'Bm7', lyr: '주님을 높이는 것' },
              { ch: 'A/G' },
              { ch: 'D/E♯  Dm7/F' }
            ]
          },
          {
            label: 'C2', num: '51–56', cols: 4, finalR: true,
            bars: [
              { ch: 'A/G  D', lyr: '높이 계신 주님께' },
              { ch: 'Dm7/F', lyr: '—' },
              { ch: 'A/G  D', lyr: '높이 계신 주님께' },
              { ch: 'Dm7/F  |  A', lyr: '—' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-built',
    name: '함께 지어져 가네 (F→G · 원곡)',
    title: '함께 지어져 가네 (Being Built Together)',
    key: 'F → G',
    meter: '4/4',
    bpm: '',
    form: '4 - V - C - 4 - V - C - C - C(키업 G) - C - 예수 하나님의 공의 C',
    note: '겨집 2일차.pdf p7 (이찬행) · 원곡 노카포',
    pages: [
      {
        systems: [
          {
            label: 'V', num: '1–4', cols: 4, repL: true,
            bars: [
              { ch: 'F  Gm7', lyr: '1. 우리는 하나님의 자\n2. 우리는 주의 몸된 교' },
              { ch: 'Am7  Gm7', lyr: '녀 — (주)\n회 — (모)' },
              { ch: 'F  Gm7', lyr: '사랑 안에 우리 거할\n든 지체가 하나 될' },
              { ch: 'F', lyr: '때 — (주님)\n때 — (예수)' }
            ]
          },
          {
            label: '', num: '5–8', cols: 4, repR: true,
            bars: [
              { ch: 'Gm7  B♭/C  C/B♭', lyr: '나를 사랑하신 것 같\n님의 마음을 닮아 가' },
              { ch: 'Am7  D7', lyr: '이 —\n며 —' },
              { ch: 'Gm7  /F', lyr: '우리도 서로 사랑할 수 있\n고통과 즐거움 함께 나누' },
              { ch: 'C', cue: ':||', lyr: '네 —\n네 —' }
            ]
          },
          {
            label: 'C (F)', num: '9–12', cols: 4, repL: true,
            bars: [
              { ch: 'F  FM7', lyr: '하나님 안에서 (우리)' },
              { ch: 'B♭M7  F', lyr: '서로 이어져 (주가)' },
              { ch: 'Gm7  C', lyr: '거하실 성전이 되' },
              { ch: 'FM7', lyr: '네 — (모퉁)' }
            ]
          },
          {
            label: '', num: '13–16', cols: 4, repR: true,
            bars: [
              { ch: 'B♭M7  B♭6', lyr: '잇돌 되신 예수와 (하나)' },
              { ch: 'F  Dm7', lyr: '되게 하신 성령 안에 (함께)' },
              { ch: 'Gm7  C', lyr: '지어져 가' },
              { ch: 'F', cue: ':||', lyr: '네 —' }
            ]
          },
          {
            label: 'C (G)', num: '17–20', cols: 4,
            bars: [
              { ch: 'G  GM7', cue: 'G키 업', lyr: '하나님 안에서 (우리)' },
              { ch: 'CM7  G', lyr: '서로 이어져 (주가)' },
              { ch: 'Am7  D7', lyr: '거하실 성전이 되' },
              { ch: 'GM7', lyr: '네 — (모퉁)' }
            ]
          },
          {
            label: '', num: '21–24', cols: 4, finalR: true,
            bars: [
              { ch: 'CM7  C6', lyr: '잇돌 되신 예수와 (하나)' },
              { ch: 'G  Em7', lyr: '되게 하신 성령 안에 (함께)' },
              { ch: 'Am7  D7', lyr: '지어져 가' },
              { ch: 'G', lyr: '네 —' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-built-capo5',
    name: '🎸 함께 지어져 가네 (Capo 5 · C→D폼)',
    title: '함께 지어져 가네 — Capo 5 (C폼 → D폼)',
    key: 'C→D폼 (원곡 F→G)',
    meter: '4/4',
    bpm: '',
    form: '4 - V - C - 4 - V - C - C - C(키업 D폼) - C - 예수 하나님의 공의 D',
    note: '겨집 2일차.pdf p7 기준 · Capo 5 (5반음 내림, 끝나고 카포 빼기)',
    pages: [
      {
        systems: [
          {
            label: 'V', num: '1–4', cols: 4, repL: true,
            bars: [
              { ch: 'C  Dm7', lyr: '1. 우리는 하나님의 자\n2. 우리는 주의 몸된 교' },
              { ch: 'Em7  Dm7', lyr: '녀 — (주)\n회 — (모)' },
              { ch: 'C  Dm7', lyr: '사랑 안에 우리 거할\n든 지체가 하나 될' },
              { ch: 'C', lyr: '때 — (주님)\n때 — (예수)' }
            ]
          },
          {
            label: '', num: '5–8', cols: 4, repR: true,
            bars: [
              { ch: 'Dm7  F/G  G/F', lyr: '나를 사랑하신 것 같\n님의 마음을 닮아 가' },
              { ch: 'Em7  A7', lyr: '이 —\n며 —' },
              { ch: 'Dm7  /C', lyr: '우리도 서로 사랑할 수 있\n고통과 즐거움 함께 나누' },
              { ch: 'G', cue: ':||', lyr: '네 —\n네 —' }
            ]
          },
          {
            label: 'C (C폼)', num: '9–12', cols: 4, repL: true,
            bars: [
              { ch: 'C  CM7', lyr: '하나님 안에서 (우리)' },
              { ch: 'FM7  C', lyr: '서로 이어져 (주가)' },
              { ch: 'Dm7  G', lyr: '거하실 성전이 되' },
              { ch: 'CM7', lyr: '네 — (모퉁)' }
            ]
          },
          {
            label: '', num: '13–16', cols: 4, repR: true,
            bars: [
              { ch: 'FM7  F6', lyr: '잇돌 되신 예수와 (하나)' },
              { ch: 'C  Am7', lyr: '되게 하신 성령 안에 (함께)' },
              { ch: 'Dm7  G', lyr: '지어져 가' },
              { ch: 'C', cue: ':||', lyr: '네 —' }
            ]
          },
          {
            label: 'C (D폼)', num: '17–20', cols: 4,
            bars: [
              { ch: 'D  DM7', cue: 'D폼 키업', lyr: '하나님 안에서 (우리)' },
              { ch: 'GM7  D', lyr: '서로 이어져 (주가)' },
              { ch: 'Em7  A7', lyr: '거하실 성전이 되' },
              { ch: 'DM7', lyr: '네 — (모퉁)' }
            ]
          },
          {
            label: '', num: '21–24', cols: 4, finalR: true,
            bars: [
              { ch: 'GM7  G6', lyr: '잇돌 되신 예수와 (하나)' },
              { ch: 'D  Bm7', lyr: '되게 하신 성령 안에 (함께)' },
              { ch: 'Em7  A7', lyr: '지어져 가' },
              { ch: 'D', cue: '카포 빼기', lyr: '네 —' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-church',
    name: '우리는 주의 움직이는 교회 (E)',
    title: '우리는 주의 움직이는 교회',
    key: 'E',
    meter: '6/8',
    bpm: '',
    form: '9 - V - 4 - V - C - 2 - V - C1 - C2 - 선한 능력으로 I',
    note: '겨집 3일차.pdf p5 / 마침예배 p4 (Intro D2 → E 전조)',
    pages: [
      {
        systems: [
          {
            label: 'Intro', num: '1–9', cols: 4,
            bars: [
              { ch: 'D2', cue: 'm.1–2' },
              { ch: 'D2', cue: 'm.3–4' },
              { b: [{ beat: 1, ch: 'A2' }, { beat: 4, ch: 'E' }], cue: 'm.5' },
              { b: [{ beat: 1, ch: 'D' }, { beat: 4, ch: 'A/E' }], cue: 'm.6' }
            ]
          },
          {
            label: '', num: '7–9', cols: 3,
            bars: [
              { b: [{ beat: 1, ch: 'C' }, { beat: 4, ch: 'G2' }], cue: 'm.7' },
              { ch: 'Bsus4', cue: 'm.8 (3연음)' },
              { ch: 'Badd2', cue: 'm.9 → E키' }
            ]
          },
          {
            label: 'V', num: '10–13', cols: 4,
            bars: [
              { b: [{ beat: 1, ch: 'E', lyr: '우리는 주의' }, { beat: 4, ch: 'B', lyr: '움' }] },
              { b: [{ beat: 1, ch: 'A', lyr: '직이는 교' }, { beat: 4, ch: 'E', lyr: '회' }] },
              { b: [{ beat: 1, ch: 'A', lyr: '이곳은' }, { beat: 4, ch: 'F♯m7', lyr: '주님을' }] },
              { b: [{ beat: 1, ch: 'Bsus4', lyr: '위한' }, { beat: 4, ch: 'B', lyr: '자리' }] }
            ]
          },
          {
            label: '', num: '14–17', cols: 4,
            bars: [
              { b: [{ beat: 1, ch: 'E', lyr: '내가 기도하' }, { beat: 4, ch: 'B', lyr: '는' }] },
              { b: [{ beat: 1, ch: 'A', lyr: '모든 땅' }, { beat: 4, ch: 'E', lyr: '위에서' }] },
              { b: [{ beat: 1, ch: 'A', lyr: '하나님' }, { beat: 4, ch: 'F♯m7', lyr: '예배' }] },
              { ch: 'Bsus4', lyr: '받을' }
            ]
          },
          {
            label: '', num: '18–20', cols: 3,
            bars: [
              { b: [{ beat: 1, ch: 'B', lyr: '그 날' }, { beat: 4, ch: 'B7', lyr: '을' }] },
              { b: [{ beat: 1, ch: 'E', lyr: '고대하네' }, { beat: 4, ch: 'A/E', lyr: '—' }] },
              { b: [{ beat: 1, ch: 'Bsus4', lyr: '—' }, { beat: 4, ch: 'B', lyr: '(나의)' }] }
            ]
          },
          {
            label: 'C', num: '21–24', cols: 4, repL: true,
            bars: [
              { ch: 'E', lyr: '1. 노래로 주의 성\n2. 하나님 우리가' },
              { ch: 'B', lyr: '전을 지으리\n이곳에 섰으니' },
              { ch: 'A', lyr: '높임을 받으소\n이 땅을 치유하소' },
              { b: [{ beat: 1, ch: 'E/B', lyr: '서\n서' }, { beat: 4, ch: 'E', lyr: '(이스)\n(하나님)' }] }
            ]
          },
          {
            label: '', num: '25–28', cols: 4,
            bars: [
              { ch: 'A', lyr: '라엘의 찬송 중\n우리가 어디에' },
              { b: [{ beat: 1, ch: 'E', lyr: '거하신\n있든지' }, { beat: 4, ch: 'C♯m7', lyr: '주님은\n주를' }] },
              { ch: 'F♯m7', lyr: '거룩하십\n높이리다' },
              { b: [{ beat: 1, ch: 'Bsus4', lyr: '니다\n—' }, { beat: 4, ch: 'B', lyr: '(두)\n(열)' }] }
            ]
          },
          {
            label: '', num: '29–32', cols: 4,
            bars: [
              { ch: 'E', lyr: '손 들어 주의\n방 들아 주님을' },
              { b: [{ beat: 1, ch: 'B', lyr: '보좌를\n송축할' }, { beat: 4, ch: 'G♯7', lyr: '만들고\n지어다' }] },
              { ch: 'C♯m7', lyr: '온 맘 다해 경배\n그 발 아래 입 맞' },
              { ch: 'E', lyr: '하리 (그)\n추라 (영)' }
            ]
          },
          {
            label: '', num: '33–34', cols: 2,
            bars: [
              { b: [{ beat: 1, ch: 'A', lyr: '룹 날개\n원한 통치' }, { beat: 4, ch: 'B/A', lyr: '사이에\n자' }] },
              { b: [{ beat: 1, ch: 'E', lyr: '임하신\n주 예수' }, { beat: 4, ch: 'C♯m7', lyr: '것처럼\n그리스도' }] }
            ]
          },
          {
            label: '1./2.', num: '35–40', cols: 4, ending: '1. (:|| 반복) / 2. 엔딩', repR: true, finalR: true,
            bars: [
              { ch: '1. F♯m7', lyr: '내 위에 임하\n주 예수 그리스도' },
              { b: [{ beat: 1, ch: 'B', lyr: '소서' }, { beat: 4, ch: 'A6/B', lyr: '(나의)' }], cue: ':||' },
              { ch: '2. D', lyr: '그는 위대하신' },
              { b: [{ beat: 1, ch: 'Bsus4', lyr: '왕' }, { beat: 4, ch: 'B', lyr: '—' }], cue: '→ E ‖' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'song-good-power',
    name: '선한 능력으로 (E)',
    title: '선한 능력으로',
    key: 'E',
    meter: '6/8',
    bpm: '',
    form: '8 - V1 - V2 - C - V3 - V3 - C - V4(키업) - C - C',
    note: '겨집 3일차.pdf p6 / 마침예배 p5',
    pages: [
      {
        systems: [
          {
            label: 'Intro', num: '1–4', cols: 4,
            bars: [
              { ch: 'E', lyr: '—' },
              { ch: 'B', lyr: '—' },
              { ch: 'C♯m7', lyr: '—' },
              { ch: 'E/B', lyr: '—' }
            ]
          },
          {
            label: '', num: '5–7', cols: 3,
            bars: [
              { ch: 'A', lyr: '—' },
              { ch: 'A/B', lyr: '—' },
              { ch: 'E  A/E', lyr: '—' }
            ]
          },
          {
            label: 'V', num: '8–11', cols: 4,
            bars: [
              { ch: 'E', lyr: '1. 그 선한 힘에' },
              { ch: 'B', lyr: '고요히 감싸여' },
              { ch: 'C♯m7', lyr: '그 놀라운' },
              { ch: 'E/B', lyr: '평화를' }
            ]
          },
          {
            label: '', num: '12–15', cols: 4,
            bars: [
              { ch: 'A', lyr: '누리며' },
              { ch: 'E', lyr: '나 그대들과' },
              { ch: 'F♯m7', lyr: '함께 걸어가네' },
              { ch: 'A/B', lyr: '—' }
            ]
          },
          {
            label: '', num: '16–19', cols: 4,
            bars: [
              { ch: 'E', lyr: '나 그대들과' },
              { ch: 'B', lyr: '한 해를 여네' },
              { ch: 'C♯m7', lyr: '—' },
              { ch: 'E/B', lyr: '—' }
            ]
          },
          {
            label: '', num: '20–23', cols: 4,
            bars: [
              { ch: 'A', lyr: '—' },
              { ch: 'A/B', lyr: '—' },
              { ch: 'B7', lyr: '—' },
              { ch: 'E  A/E', lyr: '—' }
            ]
          },
          {
            label: 'C', num: '40–43', cols: 4,
            bars: [
              { ch: 'E', lyr: '그 선한 힘이' },
              { ch: 'B', lyr: '우릴 감싸시니' },
              { ch: 'C♯m7', lyr: '믿음으로' },
              { ch: 'E/B', lyr: '일어날 일' }
            ]
          },
          {
            label: '', num: '44–47', cols: 4,
            bars: [
              { ch: 'A', lyr: '기대하네' },
              { ch: 'A/G♯', lyr: '주 언제나' },
              { ch: 'F♯m7', lyr: '우리와 함께 계셔' },
              { ch: 'A/B  B7', lyr: '—' }
            ]
          },
          {
            label: '', num: '48–55', cols: 4, finalR: true,
            bars: [
              { ch: 'E  B', lyr: '하루 또 하루가' },
              { ch: 'C♯m7  E/B', lyr: '늘 새로워' },
              { ch: 'A  A/B', lyr: '—' },
              { ch: 'E  A/E  E', lyr: '—' }
            ]
          }
        ]
      }
    ]
  }
];

// Shared helper: 4-beat (1-2-3-4) or 6/8 visual ruler + exact beat-aligned chord/lyric placement
window._renderAlignedBar = function (b, esc, meter) {
  const is68 = String(meter || '').includes('6/8');
  const rulerHtml = is68
    ? '<div class="beat-ruler b6"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span></div>'
    : '<div class="beat-ruler"><span>1</span><span>2</span><span>3</span><span>4</span></div>';
  const chRaw = String(b.ch || '').trim();
  const chParts = chRaw ? chRaw.split(/\s{2,}/).filter(Boolean) : [];
  const cueHtml = b.cue
    ? `<span class="eng-cue${/𝄋|𝄌|Fine|D\.S|D\.C|키|ALL|in/.test(b.cue) ? ' gold' : ''}">${esc(b.cue)}</span>`
    : '';

  const formatLyrLine = line => {
    const s = String(line || '').trim();
    if (!s || s === '—') return `<span class="beat-rest">&nbsp;</span>`;
    const pm = s.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
    if (pm) {
      const main = pm[1].trim();
      const pick = pm[2].trim();
      const mainHtml = (!main || main === '—') ? `<span class="beat-rest">—</span>` : esc(main);
      return `${mainHtml}<span class="beat-pickup">(${esc(pick)})</span>`;
    }
    return esc(s);
  };

  // Explicit 4-beat placement via b.b = [{beat:1, ch:'G', lyr:'...'}, ...]
  if (Array.isArray(b.b) && b.b.length) {
    const totalBeats = is68 ? 6 : 4;
    const colsHtml = b.b.map((item, idx) => {
      const start = Math.max(1, Math.min(totalBeats, item.beat || 1));
      const next = b.b[idx + 1];
      const end = next ? Math.max(start + 1, Math.min(totalBeats + 1, next.beat || totalBeats + 1)) : totalBeats + 1;
      const lyrHtml = item.lyr ? String(item.lyr).split('\n').map(formatLyrLine).join('<br>') : '&nbsp;';
      return `
        <div class="beat-col" style="grid-column:${start} / ${end};">
          <div class="beat-ch">${esc(item.ch || '')}</div>
          <div class="beat-lyr">${lyrHtml}</div>
        </div>
      `;
    }).join('');
    return `
      <div class="eng-bar">
        ${rulerHtml}
        <div style="display:flex;align-items:flex-start;gap:4px;">
          <div class="beat-grid" style="grid-template-columns: repeat(${totalBeats}, 1fr); flex:1;">${colsHtml}</div>
          ${cueHtml}
        </div>
      </div>
    `;
  }

  // Single chord or no chord
  if (chParts.length <= 1) {
    const chHtml = chParts.length
      ? `<span class="ch-list single"><span class="ch-tok">${esc(chParts[0])}</span></span>`
      : '';
    const lyrLines = String(b.lyr || '').split('\n').map(formatLyrLine).join('<br>');
    return `
      <div class="eng-bar">
        ${rulerHtml}
        <div class="eng-ch">${chHtml}${cueHtml}</div>
        ${b.sl ? `<div class="eng-sl">${esc(b.sl)}</div>` : ''}
        <div class="eng-lyr">${b.lyr ? lyrLines : '&nbsp;'}</div>
      </div>
    `;
  }

  // Multi-chord measure snapped to natural musical beats (2 chords -> 1 & 3, 3 chords -> 1, 3, 4)
  const totalBeats = is68 ? 6 : 4;
  const defaultStarts = is68
    ? (chParts.length === 2 ? [1, 4] : chParts.length === 3 ? [1, 3, 5] : chParts.map((_, i) => i + 1))
    : (chParts.length === 2 ? [1, 3] : chParts.length === 3 ? [1, 3, 4] : [1, 2, 3, 4]);

  const lyrLinesRaw = String(b.lyr || '').split('\n');
  const colWords = chParts.map(() => []);
  const splitLineIntoCols = line => {
    const clean = String(line || '').trim();
    if (!clean || clean === '—') return chParts.map((_, i) => (i === 0 ? '—' : ''));
    let pickup = '';
    let body = clean;
    const pm = clean.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
    if (pm) { body = pm[1].trim(); pickup = ` (${pm[2].trim()})`; }
    if (body.includes('||')) {
      const segs = body.split('||').map(x => x.trim());
      return chParts.map((_, i) => (segs[i] || '') + (i === chParts.length - 1 ? pickup : ''));
    }
    const tokens = body ? body.split(/\s+/).filter(Boolean) : [];
    const n = chParts.length;
    const buckets = Array.from({ length: n }, () => []);
    if (tokens.length === 1) buckets[0].push(tokens[0]);
    else {
      tokens.forEach((tok, idx) => {
        const bi = Math.min(n - 1, Math.floor((idx * n) / Math.max(1, tokens.length)));
        buckets[bi].push(tok);
      });
    }
    return buckets.map((arr, i) => arr.join(' ') + (i === n - 1 ? pickup : ''));
  };
  lyrLinesRaw.forEach(line => splitLineIntoCols(line).forEach((t, i) => colWords[i].push(t)));

  const colsHtml = chParts.map((ch, i) => {
    const start = defaultStarts[i] || Math.min(totalBeats, i + 1);
    const end = i < chParts.length - 1 ? (defaultStarts[i + 1] || totalBeats + 1) : totalBeats + 1;
    const lyrHtml = colWords[i].map(formatLyrLine).join('<br>');
    return `
      <div class="beat-col" style="grid-column:${start} / ${Math.max(start + 1, end)};">
        <div class="beat-ch">${esc(ch)}</div>
        <div class="beat-lyr">${lyrHtml || '&nbsp;'}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="eng-bar">
      ${rulerHtml}
      <div style="display:flex;align-items:flex-start;gap:4px;">
        <div class="beat-grid" style="grid-template-columns: repeat(${totalBeats}, 1fr); flex:1;">${colsHtml}</div>
        ${cueHtml}
      </div>
    </div>
  `;
};

window.renderEngravedSongFull = function (song, overrideForm, overrideNote) {
  const formText = overrideForm !== undefined ? overrideForm : song.form;
  const noteText = overrideNote !== undefined ? overrideNote : song.note;
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]);
  const renderSys = sys => {
    const cls = ['eng-bars'];
    if (sys.repL) cls.push('rep-l');
    if (sys.repR) cls.push('rep-r');
    if (sys.finalR) cls.push('fin-r');
    const colsStyle = `grid-template-columns: repeat(${sys.cols || 4}, 1fr);`;
    const barsHtml = sys.bars.map(b => window._renderAlignedBar(b, esc, song.meter)).join('');
    const wrapCls = sys.ending ? 'eng-sys eng-end' : 'eng-sys';
    const wrapAttr = sys.ending ? ` data-end="${esc(sys.ending)}"` : '';
    return `
      <div class="${wrapCls}"${wrapAttr}>
        <div class="eng-lbl">
          ${sys.label ? `<span class="eng-mark">${esc(sys.label)}</span>` : ''}
          ${sys.num ? `<span class="eng-num">${esc(sys.num)}</span>` : ''}
        </div>
        <div class="${cls.join(' ')}" style="${colsStyle}">${barsHtml}</div>
      </div>
    `;
  };

  if (song.pages.length >= 2) {
    const leftHtml = song.pages[0].systems.map(renderSys).join('');
    const rightHtml = song.pages.slice(1).flatMap(p => p.systems).map(renderSys).join('');
    return `
      <div class="chord-page spread-2col">
        <div class="eng-head">
          <h3>${esc(song.title)}</h3>
          <span class="eng-badge">Key ${esc(song.key)} · ${esc(song.meter || '4/4')}${song.bpm ? ` · ♩=${esc(song.bpm)}` : ''}</span>
        </div>
        ${formText ? `<div class="eng-flow"><strong>송폼:</strong> ${esc(formText)}</div>` : ''}
        <div class="spread-grid">
          <div class="spread-col">${leftHtml}</div>
          <div class="spread-col">${rightHtml}</div>
        </div>
        <div class="eng-foot"><span>${esc(noteText || '')}</span><span>한 화면 전체</span></div>
      </div>
    `;
  }
  return window.renderEngravedSongPage(song, 0, overrideForm, overrideNote);
};

window.renderEngravedSongPage = function (song, pageIndex, overrideForm, overrideNote) {
  const pg = song.pages[pageIndex];
  if (!pg) return '';
  const total = song.pages.length;
  const formText = overrideForm !== undefined ? overrideForm : song.form;
  const noteText = overrideNote !== undefined ? overrideNote : song.note;
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]);

  const sysHtml = pg.systems.map(sys => {
    const cls = ['eng-bars'];
    if (sys.repL) cls.push('rep-l');
    if (sys.repR) cls.push('rep-r');
    if (sys.finalR) cls.push('fin-r');
    const colsStyle = `grid-template-columns: repeat(${sys.cols || 4}, 1fr);`;
    const barsHtml = sys.bars.map(b => window._renderAlignedBar(b, esc)).join('');

    const wrapCls = sys.ending ? 'eng-sys eng-end' : 'eng-sys';
    const wrapAttr = sys.ending ? ` data-end="${esc(sys.ending)}"` : '';
    return `
      <div class="${wrapCls}"${wrapAttr}>
        <div class="eng-lbl">
          ${sys.label ? `<span class="eng-mark">${esc(sys.label)}</span>` : ''}
          ${sys.num ? `<span class="eng-num">${esc(sys.num)}</span>` : ''}
        </div>
        <div class="${cls.join(' ')}" style="${colsStyle}">${barsHtml}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="chord-page">
      <div class="eng-head">
        <h3>${esc(song.title)}${total > 1 ? ` (${pageIndex + 1}/${total})` : ''}</h3>
        <span class="eng-badge">Key ${esc(song.key)} · ${esc(song.meter || '4/4')}${song.bpm ? ` · ♩=${esc(song.bpm)}` : ''}</span>
      </div>
      ${pageIndex === 0 && formText ? `<div class="eng-flow"><strong>송폼:</strong> ${esc(formText)}</div>` : ''}
      ${sysHtml}
      <div class="eng-foot">
        <span>${esc(noteText || '')}</span>
        <span>${pageIndex + 1} / ${total}</span>
      </div>
    </div>
  `;
};

// Bundled engraved setlists matching each PDF file's exact order and handwritten song form
window.ENGRAVED_SETLISTS = [
  {
    id: 'bundle-start',
    name: '겨집 시작예배 (코드보)',
    items: [
      { songId: 'song-hangle',  form: '4 - V - V - 4 - V(1학년) - 4 - V(2학년) - 4 - V(3,4학년) - 4 - V(예비대학부) - V(다같이) - V(rit.)', note: '겨집 시작예배.pdf 기준' },
      { songId: 'song-spirit',  form: '8 - V - P.C - C - C - 8 - V - P.C - P.C - C - C - C - 8', note: '겨집 시작예배.pdf 기준' },
      { songId: 'song-justice', form: '4 - V1 - C - V2 - C - C', note: '겨집 시작예배.pdf 기준 (V1-C-V2-C-C)' }
    ]
  },
  {
    id: 'bundle-day1',
    name: '겨집 1일차 (코드보)',
    items: [
      { songId: 'song-found',     form: '8 - V - P.C - C - 4 - V - P.C - C - P.C2 - C2 - Tag (4분 40초)', note: '겨집 1일차.pdf 기준' },
      { songId: 'song-friend',    form: '8 - V - C - 2 - V - C - 8 - B - B - C - 넘쳐흐르는 (4분 40초)', note: '겨집 1일차.pdf 기준' },
      { songId: 'song-dancing',   form: 'P.C - P.C - C - 8 - V - P.C - P.C - C - C', note: '겨집 1일차.pdf 기준' },
      { songId: 'song-love-me',   form: '5 - V - C - V - V - C - C - 1 - B - C - C', note: '겨집 1일차.pdf 기준 (V 두 번)' },
      { songId: 'song-in-christ', form: 'C - 5 - V - C - C - 1 - B - C - C', note: '겨집 1일차.pdf 기준 (C-5-V-C-C-1-B-C-C)' }
    ]
  },
  {
    id: 'bundle-day1-1',
    name: '겨집 1일차 (1) (코드보)',
    items: [
      { songId: 'song-found',     form: '8 - V - P.C - C - 4 - V - P.C - C - P.C2 - C2 - Tag (4분 40초)', note: '겨집 1일차 (1).pdf 기준' },
      { songId: 'song-friend',    form: '8 - V - C - 2 - V\' - C - 8 - B - B - C - 넘쳐흐르는 2 (4분 40초)', note: '겨집 1일차 (1).pdf 기준 (V\', 넘쳐흐르는 2)' },
      { songId: 'song-dancing',   form: 'P.C - P.C - C - 8 - V - P.C - P.C - C - C', note: '겨집 1일차 (1).pdf 기준' },
      { songId: 'song-love-me',   form: '5 - V - C - V - C - C - 1 - B - C - C', note: '겨집 1일차 (1).pdf 기준 (V 한 번)' },
      { songId: 'song-in-christ', form: 'C - B - C - C', note: '겨집 1일차 (1).pdf 기준 (C-B-C-C)' }
    ]
  },
  {
    id: 'bundle-day2',
    name: '겨집 2일차 (코드보)',
    items: [
      { songId: 'hwh-capo3',         form: 'Intro - ||: V(9) - Inter1 - P - C1 - C2 - 1. Inter2 :|| (9마디로) - 2. Inter3 - B1 - B2 - C1\' - C2\' - C2\'\' - C2\'\'\' - Outro', note: '겨집 2일차.pdf 기준 · Capo 3 (G폼)' },
      { songId: 'song-love-more',    form: 'ITR - V - P - C - 1. ITL1 :|| - 2. ITL2 - B - B - C* - C - bis.', note: '겨집 2일차.pdf 기준' },
      { songId: 'song-sing-in-lord', form: '1 - C - 10 - V - C - 4 - V - C - B - C - C - 4 - C2 - C2 (도돌이 X)', note: '겨집 2일차.pdf 기준 (B 뒤 C 두 번)' },
      { songId: 'song-built-capo5',  form: '4 - V - C - 4 - V - C - C - C(키업 D폼) - C - 예수 하나님의 공의 D', note: '겨집 2일차.pdf 기준 · Capo 5 (C폼→D폼, 끝나고 카포 빼기)' },
      { songId: 'song-justice',      form: '4 - V1 - V2 - C - C', note: '겨집 2일차.pdf 기준 (V1-V2-C-C)' }
    ]
  },
  {
    id: 'bundle-day3',
    name: '겨집 3일차 (코드보)',
    items: [
      { songId: 'song-spirit',     form: '8 - V - P.C - C - C - 8 - V - P.C - P.C - C - C - C - 8', note: '겨집 3일차.pdf 기준' },
      { songId: 'song-love-more',  form: 'ITR - V - P - C - 1. ITL1 :|| - 2. ITL2 - B - B - C* - C - bis.', note: '겨집 3일차.pdf 기준' },
      { songId: 'song-dancing',    form: '8 - V - P.C - C - C - 8 - V - P.C - P.C - C - C - C', note: '겨집 3일차.pdf 기준 (8-V-P.C 시작)' },
      { songId: 'song-church',     form: '9 - V - 4 - V - C - 2 - V - C1 - C2 - 선한 능력으로 I', note: '겨집 3일차.pdf 기준' },
      { songId: 'song-good-power', form: '8 - V1 - V2 - C - V3 - V3 - C - V4 - C - C', note: '겨집 3일차.pdf 기준' }
    ]
  },
  {
    id: 'bundle-festival',
    name: '페스티벌 (코드보)',
    items: [
      { songId: 'hwh-capo3',         form: 'Intro - ||: V(9) - Inter1 - P - C1 - C2 - 1. Inter2 :|| (9마디로) - 2. Inter3 - B1 - B2 - C1\' - C2\'', note: '페스티벌.pdf 기준 · C2\'에서 마무리 · Capo 3 (G폼)' },
      { songId: 'song-friend',       form: '8 - V - C - 2 - V\' - C - 8 - B - B - C - 넘쳐흐르는 2 (4분 40초)', note: '페스티벌.pdf 기준' },
      { songId: 'song-dancing',      form: 'P.C - P.C - C - 8 - V - P.C - P.C - C - C', note: '페스티벌.pdf 기준' },
      { songId: 'song-love-more',    form: 'ITR - V - P - C - 1. ITL1 :|| - 2. ITL2 - B - B - C* - C - bis.', note: '페스티벌.pdf 기준' },
      { songId: 'song-sing-in-lord', form: '1 - C - 10 - V - C - 4 - V - C - B - C - 4 - C2 - C2 (2 도돌이 X)', note: '페스티벌.pdf 기준 (B 뒤 C 한 번)' }
    ]
  },
  {
    id: 'bundle-closing',
    name: '겨집 마침예배 (코드보)',
    items: [
      { songId: 'song-found',      form: '8 - V - P.C - C - 4 - V - P.C - C - P.C2 - C2 - Tag (4분 40초)', note: '겨집 마침예배.pdf 기준' },
      { songId: 'song-church',     form: '9 - V - 4 - V - C - 2 - V - C1 - C2 - 선한 능력으로 I', note: '겨집 마침예배.pdf 기준' },
      { songId: 'song-good-power', form: '8 - V1 - V2 - C - V3 - V3 - C - V4(키업) - C - C', note: '겨집 마침예배.pdf 기준 (V4 키업 메모)' }
    ]
  }
];
