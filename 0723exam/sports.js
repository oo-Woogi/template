
fetch('standings.json')
  .then(response => response.json()) 
  .then(data => {
    const tbody = document.querySelector('#ranking-body');
    const teams = Array.isArray(data) ? data : (data.data || data.list || []);

    let htmlRows = '';

    teams.forEach(team => {

      htmlRows += `
        <tr>
          <td>${team.rank}</td>
          <td>${team.shortName}</td>
          <td>${team.game}</td>
          <td>${team.win}</td>
          <td>${team.draw}</td>
          <td>${team.loss}</td>
          <td>${team.wpct}</td>
          <td>${team.gd}</td>
          <td>${team.streak}</td>
        </tr>
      `;
    });

    tbody.innerHTML = htmlRows;
  })
  .catch(error => {
    console.error('데이터를 가져오는 중 에러가 발생했습니다:', error);
  });