fetch('https://prof-jwchi.github.io/kopo-front2026/Json/baseball.json')
  .then(response => response.json()) 
  .then(data => {

    console.log('불러온 JSON 데이터:', data);

    const tbody = document.querySelector('#ranking-body');


    const teams = Array.isArray(data) ? data : (data.data || data.list || []);

    let htmlRows = '';

    teams.forEach(team => {

      const rank = typeof team.rank === 'object' ? (team.rank.rank || team.rank.value || team.rank.num) : team.rank;
      

      const name = team.shortName || team.teamName || team.name || '-';
      
      const game = team.gameCount || team.game || team.matchCount || team.played || 0;
      const win = team.winCount || team.win || 0;
      const draw = team.drawCount || team.draw || 0;
      const loss = team.lossCount || team.loss || 0;
      const wpct = team.winRate || team.wpct || team.hra || 0;
      const gd = team.gameDiff || team.gd || team.gb || 0;
      const streak = team.streak || team.continueResult || team.recentResult || '-';

      htmlRows += `
        <tr>
          <td>${rank}</td>
          <td>${name}</td>
          <td>${game}</td>
          <td>${win}</td>
          <td>${draw}</td>
          <td>${loss}</td>
          <td>${wpct}</td>
          <td>${gd}</td>
          <td>${streak}</td>
        </tr>
      `;
    });

    // 완성된 표 행들을 tbody에 주입
    tbody.innerHTML = htmlRows;
  })
  .catch(error => {
    console.error('데이터를 가져오는 중 에러가 발생했습니다:', error);
  });