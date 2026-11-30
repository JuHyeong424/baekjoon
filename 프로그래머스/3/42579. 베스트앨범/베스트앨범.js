/*
노래>장르>재생
재생이 같으면 고유 번호가 낮은 노래 먼저 수록 
장르 genres, 재생 횟수 plays
베스트에 들어갈 노래 고유 번호 return
*/

function solution(genres, plays) {
    const map = new Map();
    for (let i = 0; i < genres.length; i++) {
        if (!map.get(genres[i])) map.set(genres[i], []);
        map.get(genres[i]).push({ play: plays[i], id: i });
    }
    
    const best = [];
    for (const [genre, songs] of map) {
        best.push([genre, songs.reduce((acc, cur) => acc + cur.play, 0)])
    };
    
    best.sort((a, b) => b[1] - a[1]);
    // console.log(best)
    // console.log(map);
    const result = [];
    for (let [genre, play] of best) {
        map.get(genre).sort((a, b) => b.play - a.play);
        result.push(...map.get(genre).slice(0, 2).map(song => song.id));
    }
    
    return result;
}