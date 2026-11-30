/*
t초마다 붕대를 감으면서 1초마다 x만큼의 체력 회복.
t초 연속으로 붕대 감는데 성공하면 y만큼 체력 추가 회복
공격 당하면 붕대 감기 초기화
모든 공격이 끝난 후 남은 체력 return
bandage는 [시전 시간, 초당 회복량, 추가 회복량]
attacks[i]는 [공격 시간, 피해량] 
*/

function solution(bandage, health, attacks) {
    const max = attacks[attacks.length -1][0];
    
    const [castingTime, recovery, bonus] = bandage;

    let currentHealth = health;
    let successTime = 0;
    let attackIndex = 0;
    
    for (let i = 1; i <= max; i++) {
        if (attacks[attackIndex][0] === i) {
            currentHealth -= attacks[attackIndex][1];
            successTime = 0;
            attackIndex++;
            if (currentHealth <= 0) {
                return -1;
            }
        } else {
            currentHealth += recovery;
            successTime++;
            
            if (successTime === castingTime) {
                currentHealth += bonus;
                successTime = 0;
            }
            
            currentHealth = Math.min(currentHealth, health);
        }
    }
    
    return currentHealth;
}